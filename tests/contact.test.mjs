import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { beforeEach, test } from "node:test";

// Resolve the website's TypeScript aliases when running the route outside Next.
registerHooks({
    resolve(specifier, context, nextResolve) {
        if (specifier.startsWith("@/")) {
            specifier = new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href;
        }
        if (specifier === "next/server") specifier = "next/server.js";
        return nextResolve(specifier, context);
    },
});

const origin = "https://crm.example.test";
const crmKey = `crm_lead_${"a".repeat(64)}`;
const submissionId = "a51fafec-0d4a-4928-8a1b-2dbd0f996a38";
const inquiry = {
    submissionId,
    name: "Synthetic Tester",
    email: "tester@example.test",
    service: "Web Design & Development",
    company: "Example Studio",
    budget: "$1,000–$3,000",
    message: "A synthetic inquiry.\nPlease keep the second line.",
    privacyAccepted: true,
    turnstileToken: "synthetic-captcha",
};

Object.assign(process.env, {
    TURNSTILE_SECRET_KEY: "synthetic-turnstile",
    TURNSTILE_EXPECTED_HOSTNAME: "tgs.example.test",
    RESEND_API_KEY: "re_synthetic",
    RESEND_BASE_URL: "https://mail.example.test",
    TGS_CONTACT_FROM: "from@example.test",
    TGS_CONTACT_TO: "team@example.test",
});

const { POST } = await import("../app/api/contact/route.ts");

beforeEach(() => {
    Object.assign(process.env, {
        TGS_CRM_LEADS_ENABLED: "true",
        TGS_CRM_LEADS_ORIGIN: origin,
        TGS_CRM_LEADS_KEY: crmKey,
    });
});

function submit(changes = {}) {
    return POST(new Request("https://tgs.example.test/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...inquiry, ...changes }),
    }));
}

function mockServices(t, {
    captcha = { success: true, hostname: "tgs.example.test", action: "contact" },
    crm = () => Response.json({ success: true }),
    email = () => Response.json({ data: [{ id: "team" }, { id: "sender" }] }),
} = {}) {
    const calls = { captcha: [], crm: [], email: [] };
    const errors = t.mock.method(console, "error", () => {});
    t.mock.method(console, "warn", () => {});
    const unexpected = [];
    t.after(() => assert.deepEqual(unexpected, []));

    t.mock.method(globalThis, "fetch", async (url, init) => {
        switch (String(url)) {
            case "https://challenges.cloudflare.com/turnstile/v0/siteverify":
                calls.captcha.push(init);
                return Response.json(captcha);
            case `${origin}/api/integrations/leads`:
                calls.crm.push(init);
                return crm(init);
            case "https://mail.example.test/emails/batch":
                calls.email.push(init);
                return email(init);
            default:
                unexpected.push(String(url));
                throw new Error("Unexpected network request in synthetic test");
        }
    });
    return { calls, errors };
}

test("sends the validated inquiry to CRM and the existing email batch", async (t) => {
    const { calls } = mockServices(t);
    const response = await submit();
    assert.equal(response.status, 200);
    assert.equal((await response.json()).delivered, true);
    assert.equal(calls.captcha.length, 1);
    assert.equal(calls.crm.length, 1);
    assert.equal(calls.email.length, 1);
    assert.equal(calls.crm[0].method, "POST");
    assert.equal(calls.crm[0].redirect, "manual");
    assert.equal(calls.crm[0].headers.Authorization, `Bearer ${crmKey}`);
    assert.deepEqual(JSON.parse(calls.crm[0].body), {
        submissionId,
        name: inquiry.name,
        email: inquiry.email,
        phone: "",
        message: `Inquiry reference: ${submissionId}\nService: ${inquiry.service}\nCompany: ${inquiry.company}\nBudget: ${inquiry.budget}\n\nProject details:\n${inquiry.message}`,
    });
    const batch = JSON.parse(calls.email[0].body);
    assert.deepEqual(batch.map(({ to }) => to), ["team@example.test", inquiry.email]);
    assert.ok(batch[0].html.includes(submissionId));
    assert.ok(!batch[1].html.includes(submissionId));
    assert.equal(calls.email[0].headers.get("Idempotency-Key"), `contact/tgs/${submissionId}`);
});

for (const [label, change] of Object.entries({
    "missing credential": () => delete process.env.TGS_CRM_LEADS_KEY,
    "malformed credential": () => { process.env.TGS_CRM_LEADS_KEY = "invalid"; },
    "missing CRM origin": () => delete process.env.TGS_CRM_LEADS_ORIGIN,
    "insecure CRM origin": () => { process.env.TGS_CRM_LEADS_ORIGIN = "http://crm.example.test"; },
    "CRM origin with credentials or a path": () => { process.env.TGS_CRM_LEADS_ORIGIN = "https://embedded@crm.example.test/path"; },
})) {
    test(`${label} falls back to email without a CRM request`, async (t) => {
        const { calls, errors } = mockServices(t);
        change();
        assert.equal((await submit()).status, 200);
        assert.equal(calls.crm.length, 0);
        assert.equal(calls.email.length, 1);
        assert.deepEqual(errors.mock.calls[0].arguments[1], { submissionId, crm: "configuration", emailAccepted: true });
    });
}

for (const status of [302, 400, 401, 429, 503]) {
    test(`CRM status ${status} falls back to email with bounded retries and redacted logs`, async (t) => {
        const { calls, errors } = mockServices(t, {
            crm: () => Response.json({ email: inquiry.email, key: crmKey }, {
                status,
                headers: { Location: "https://redirect.example.test" },
            }),
        });
        assert.equal((await submit()).status, 200);
        assert.equal(calls.crm.length, status === 503 ? 2 : 1);
        assert.equal(calls.email.length, 1);
        assert.deepEqual(errors.mock.calls[0].arguments, ["Contact inquiry delivery incomplete.", {
            submissionId, crm: status, emailAccepted: true,
        }]);
    });
}

test("a timeout after CRM commits retries with the same ID and a resubmit uses the same batch key", async (t) => {
    const receipts = new Map();
    const timeout = t.mock.method(AbortSignal, "timeout", () => AbortSignal.abort(new DOMException("Timed out", "TimeoutError")));
    const { calls } = mockServices(t, {
        crm: ({ body, signal }) => {
            const { submissionId } = JSON.parse(body);
            if (!receipts.has(submissionId)) {
                receipts.set(submissionId, body);
                signal.throwIfAborted();
            }
            return Response.json({ success: receipts.get(submissionId) === body });
        },
    });
    assert.equal((await submit()).status, 200);
    assert.equal((await submit({ turnstileToken: "fresh-captcha" })).status, 200);
    assert.equal(calls.captcha[1].body.get("response"), "fresh-captcha");
    assert.equal(calls.crm.length, 3);
    assert.equal(receipts.size, 1);
    assert.equal(new Set(calls.crm.map(({ body }) => body)).size, 1);
    assert.equal(timeout.mock.calls.filter(({ arguments: [ms] }) => ms === 2500).length, 3);
    assert.equal(calls.email[0].headers.get("Idempotency-Key"), calls.email[1].headers.get("Idempotency-Key"));
});

test("CRM-only receipt shows a confirmation email warning", async (t) => {
    const { errors } = mockServices(t, {
        email: () => Response.json({ message: `Rejected ${inquiry.email}` }, { status: 422 }),
    });
    const response = await submit();
    assert.equal(response.status, 200);
    assert.match((await response.json()).message, /confirmation email may not arrive/);
    assert.deepEqual(errors.mock.calls[0].arguments[1], { submissionId, crm: "saved", emailAccepted: false });
});

test("unconfirmed CRM and email delivery returns a retryable error", async (t) => {
    const { calls } = mockServices(t, {
        crm: () => new Response("unexpected HTML"),
        email: () => Response.json({ data: [] }),
    });
    const response = await submit();
    assert.equal(response.status, 503);
    assert.equal((await response.json()).success, false);
    assert.equal(calls.crm.length, 2);
});

test("the honeypot returns decoy success and consent is required before verification or delivery", async (t) => {
    const { calls } = mockServices(t);
    const trap = await submit({ website: "filled-by-bot", privacyAccepted: false, turnstileToken: "" });
    assert.equal(trap.status, 200);
    assert.equal((await trap.json()).delivered, undefined);
    assert.equal((await submit({ privacyAccepted: "true" })).status, 400);
    assert.equal((await submit({ turnstileToken: "" })).status, 400);
    assert.deepEqual(calls, { captcha: [], crm: [], email: [] });
});

for (const captcha of [
    { success: false },
    { success: true, hostname: "other.example.test", action: "contact" },
    { success: true, hostname: "tgs.example.test", action: "other" },
]) {
    test(`CAPTCHA rejects ${JSON.stringify(captcha)}`, async (t) => {
        const { calls } = mockServices(t, { captcha });
        assert.equal((await submit()).status, 400);
        assert.equal(calls.captcha.length, 1);
        assert.equal(calls.crm.length, 0);
        assert.equal(calls.email.length, 0);
    });
}

test("unset or non-opt-in flags and legacy form payloads use email only", async (t) => {
    const { calls } = mockServices(t);
    delete process.env.TGS_CRM_LEADS_ENABLED;
    assert.equal((await submit()).status, 200);
    process.env.TGS_CRM_LEADS_ENABLED = "1";
    assert.equal((await submit()).status, 200);
    process.env.TGS_CRM_LEADS_ENABLED = "true";
    assert.equal((await submit({ submissionId: undefined })).status, 200);
    assert.equal(calls.crm.length, 0);
    assert.equal(calls.email.length, 3);
    assert.ok(calls.email.every(({ headers }) => !headers.has("Idempotency-Key")));
});

test("email-only failure keeps the existing error status", async (t) => {
    const { calls } = mockServices(t, { email: () => new Response(null, { status: 503 }) });
    process.env.TGS_CRM_LEADS_ENABLED = "false";
    assert.equal((await submit()).status, 500);
    assert.equal(calls.crm.length, 0);
});
