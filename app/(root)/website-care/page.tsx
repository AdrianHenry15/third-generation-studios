import Link from "next/link";
import DetailPage from "@/features/marketing/detail-page";
import { pageMetadata } from "@/features/marketing/site";

const description =
    "Ongoing website maintenance, content updates, and support from Third Generation Studios. Clients can request updates and track progress through TGS Website Manager.";

export const metadata = pageMetadata("/website-care", "Website Care", description);

export default function WebsiteCarePage() {
    return (
        <DetailPage title="Website Care" intro={description}>
            <p>We help keep your website current, resolve site issues, and scope larger improvements as your business changes.</p>

            <section id="website-manager" className="scroll-mt-28 rounded-2xl border border-white/10 bg-white/5 p-7">
                <h2 className="mb-3 text-2xl font-bold">TGS Website Manager</h2>
                <p>Sign in to submit website update requests, track their status, and review completed maintenance.</p>
                <a
                    href="https://website-manager.thirdgenerationstudios.com"
                    className="mt-4 inline-block font-semibold text-purple-300 underline underline-offset-4 hover:text-purple-200"
                >
                    Open Website Manager
                </a>
            </section>

            <p>
                <Link href="/contact-us?service=website-care">Ask about website care</Link>
            </p>
        </DetailPage>
    );
}
