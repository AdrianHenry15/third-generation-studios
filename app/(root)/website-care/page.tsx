import Link from "next/link";
import DetailPage from "@/features/marketing/detail-page";
import { pageMetadata } from "@/features/marketing/site";

const description =
    "Keep your website running smoothly with ongoing support from Third Generation Studios and a dedicated client portal for website updates and maintenance.";

export const metadata = pageMetadata("/website-care", "Website Care & Website Manager", description);

export default function WebsiteCarePage() {
    return (
        <DetailPage title="Website Care & Website Manager" intro={description}>
            <div className="flex flex-wrap gap-4">
                <Link href="/contact-us?service=website-care" className="inline-flex min-h-11 items-center rounded-xl bg-emerald-300 px-6 py-3 font-bold !text-emerald-950 hover:bg-emerald-200">Request website care</Link>
                <a href="https://website-manager.thirdgenerationstudios.com" className="inline-flex min-h-11 items-center rounded-xl border border-white/20 px-6 py-3 font-semibold">Client sign in</a>
            </div>
            <section id="website-manager" className="scroll-mt-28 rounded-3xl border border-violet-400/25 bg-gradient-to-br from-violet-950/60 to-slate-950 p-7">
                <h2 className="mb-3 text-2xl font-bold">TGS Website Manager</h2>
                <p>Available to enrolled TGS website care clients. Sign in to manage your website maintenance in one place.</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-200">
                    <li>Submit content updates and report website issues.</li>
                    <li>Follow the status of your maintenance requests.</li>
                    <li>Review completed maintenance work.</li>
                </ul>
                <Link href="/docs/website-manager/getting-started" className="mt-5 inline-block font-semibold">View the client guide</Link>
            </section>
            <section aria-labelledby="care-services">
                <h2 id="care-services" className="mb-4 text-2xl font-bold">Support after launch</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                    {[
                        ["Content updates", "Keep business information, pages, and website content current."],
                        ["Website maintenance", "Get help resolving site issues and keeping your site working."],
                        ["Ongoing improvements", "Scope larger changes with TGS as your business evolves."],
                        ["Clear communication", "Use your client portal to keep track of requests and completed work."],
                    ].map(([title, detail]) => (
                        <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                            <h3 className="mb-2 text-lg font-bold">{title}</h3>
                            <p className="text-gray-300">{detail}</p>
                        </article>
                    ))}
                </div>
            </section>
            <p>New to TGS? <Link href="/contact-us?service=website-care">Talk to us about website care</Link> and we can help you get set up.</p>
        </DetailPage>
    );
}
