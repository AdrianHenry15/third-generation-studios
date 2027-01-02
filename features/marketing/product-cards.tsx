import Link from "next/link";
import { ArrowUpRight, Coffee, Globe } from "lucide-react";

export default function ProductCards() {
    return (
        <div className="grid gap-6 md:grid-cols-2">
            <article className="flex flex-col rounded-3xl border border-emerald-400/25 bg-gradient-to-br from-emerald-950/70 to-slate-950 p-7 sm:p-9">
                <Coffee aria-hidden="true" className="mb-5 size-10 text-emerald-300" />
                <h3 className="mb-2 text-3xl font-bold text-white">Coffeeshop</h3>
                <p className="mb-5 text-lg text-emerald-200">Run your business in one place.</p>
                <p className="mb-5 text-gray-300">Manage customers, leads, estimates, jobs, schedules and your product catalog in a shared workspace.</p>
                <ul className="mb-6 space-y-2 text-sm text-gray-200">
                    <li>CRM and customer relationships</li>
                    <li>Team scheduling and job management</li>
                    <li>Publish merchandise and manage checkout, rewards, and financial activity</li>
                </ul>
                <p className="mb-4 mt-auto font-semibold text-white">Start free · Paid plans from $24/month</p>
                <div className="flex flex-wrap items-center gap-4">
                    <a className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-300 px-5 py-3 font-bold !text-emerald-950 hover:bg-emerald-200" href="https://coffeeshopcrm.thirdgenerationstudios.com/signup">
                        Get started <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                    <Link className="font-semibold text-emerald-200 hover:underline" href="/products/coffeeshop-crm">Explore Coffeeshop</Link>
                </div>
            </article>
            <article className="flex flex-col rounded-3xl border border-violet-400/25 bg-gradient-to-br from-violet-950/60 to-slate-950 p-7 sm:p-9">
                <Globe aria-hidden="true" className="mb-5 size-10 text-violet-300" />
                <h3 className="mb-2 text-3xl font-bold text-white">TGS Website Manager</h3>
                <p className="mb-5 text-lg text-violet-200">Your website, taken care of.</p>
                <p className="mb-5 text-gray-300">Request website updates and track maintenance, completed work, and billing from one client portal.</p>
                <ul className="mb-6 space-y-2 text-sm text-gray-200">
                    <li>Submit updates and report issues</li>
                    <li>Track maintenance request progress</li>
                    <li>Review completed website work</li>
                </ul>
                <p className="mb-4 mt-auto font-semibold text-white">Available for enrolled website care clients</p>
                <div className="flex flex-wrap items-center gap-4">
                    <Link className="inline-flex min-h-11 items-center rounded-xl bg-violet-300 px-5 py-3 font-bold !text-violet-950 hover:bg-violet-200" href="/website-care">Explore website care</Link>
                    <a className="font-semibold text-violet-200 hover:underline" href="https://website-manager.thirdgenerationstudios.com">Client sign in</a>
                </div>
            </article>
        </div>
    );
}
