import Link from "next/link";
import DetailPage from "@/features/marketing/detail-page";
import { crmUrl, pageMetadata } from "@/features/marketing/site";

const description = "Manage customers, leads, estimates, jobs, schedules, and product catalogs in one business workspace.";
export const metadata = pageMetadata("/products/coffeeshop-crm", "Coffeeshop | CRM & Commerce", description);

const features = [
    ["Customer relationships", "Capture leads, track follow-ups, and organize customer records."],
    ["Operations", "Create estimates, manage jobs, schedule work, and coordinate your team."],
    ["Catalog & Commerce", "Manage products, variants, pricing, and storefronts. Live checkout and fulfillment are rolling out in stages."],
    ["Shared workspace", "Keep business information organized with team access and organization-specific settings."],
];

export default function CoffeeShopPage() {
    return (
        <DetailPage title="Coffeeshop" intro={description}>
            <div className="flex flex-wrap gap-4">
                <a href={`${crmUrl}/signup`} className="inline-flex min-h-11 items-center rounded-xl bg-emerald-300 px-6 py-3 font-bold !text-emerald-950 hover:bg-emerald-200">Start free</a>
                <a href={`${crmUrl}/login`} className="inline-flex min-h-11 items-center rounded-xl border border-white/20 px-6 py-3 font-semibold">Sign in</a>
            </div>
            <section aria-label="Coffeeshop features" className="grid gap-4 sm:grid-cols-2">
                {features.map(([title, detail]) => (
                    <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                        <h2 className="mb-2 text-xl font-bold text-white">{title}</h2>
                        <p className="text-gray-300">{detail}</p>
                    </article>
                ))}
            </section>
            <section aria-labelledby="plans" className="space-y-4">
                <h2 id="plans" className="text-2xl font-bold">Choose a plan</h2>
                <div className="grid gap-4 sm:grid-cols-3">
                    {[["Free", "$0"], ["Starter", "$24"], ["Pro", "$59"]].map(([name, price]) => (
                        <article key={name} className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5">
                            <h3 className="font-bold">{name}</h3>
                            <p className="mt-2 text-3xl font-bold text-white">{price}<span className="text-sm font-normal text-gray-300">/month</span></p>
                        </article>
                    ))}
                </div>
                <p className="text-gray-300">Choose the workspace capacity that fits your business. See current plan details in Coffeeshop.</p>
            </section>
            <div className="flex flex-wrap gap-5">
                <Link href="/docs/coffeeshop-crm/getting-started">Getting started guide</Link>
                <Link href="/contact-us?service=crm-beta">Ask about Coffeeshop</Link>
            </div>
        </DetailPage>
    );
}
