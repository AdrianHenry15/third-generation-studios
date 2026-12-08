import type { ContactSubmission } from "./email-service";

const REQUEST_TIMEOUT_MS = 2_500;

type LeadDelivery =
    | { saved: true }
    | { saved: false; reason: number | "configuration" | "transport" | "unexpected_response" };

function getConnection() {
    const origin = process.env.TGS_CRM_LEADS_ORIGIN;
    const key = process.env.TGS_CRM_LEADS_KEY;

    if (!origin || !key || !/^crm_lead_[0-9a-f]{64}$/.test(key)) return null;

    const url = URL.parse(origin);
    if (!url || url.protocol !== "https:" || url.origin !== origin.replace(/\/$/, "")) return null;

    return { url: new URL("/api/integrations/leads", url), key };
}

export async function saveCoffeeShopLead(submissionId: string, submission: ContactSubmission): Promise<LeadDelivery> {
    const connection = getConnection();
    if (!connection) return { saved: false, reason: "configuration" };

    const notes = [
        `Inquiry reference: ${submissionId}`,
        `Service: ${submission.service}`,
        ...(submission.company ? [`Company: ${submission.company}`] : []),
        ...(submission.budget ? [`Budget: ${submission.budget}`] : []),
    ];
    const body = JSON.stringify({
        submissionId,
        name: submission.name,
        email: submission.email,
        phone: "",
        message: `${notes.join("\n")}\n\nProject details:\n${submission.message}`,
    });

    const send = async (): Promise<LeadDelivery> => {
        try {
            const response = await fetch(connection.url, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${connection.key}`,
                    "Content-Type": "application/json",
                },
                body,
                cache: "no-store",
                redirect: "manual",
                signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
            });

            if (response.status !== 200) {
                await response.body?.cancel();
                return { saved: false, reason: response.status };
            }

            const result = await response.json().catch(() => null);
            return result?.success === true ? { saved: true } : { saved: false, reason: "unexpected_response" };
        } catch {
            return { saved: false, reason: "transport" };
        }
    };

    const first = await send();
    if (first.saved) return first;

    const reason = first.reason;
    if (reason === "transport" || reason === "unexpected_response" || reason === 408 || (typeof reason === "number" && reason >= 500)) {
        // CRM records the submission ID and lead in the same transaction.
        return send();
    }

    return first;
}
