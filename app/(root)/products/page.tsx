import Link from "next/link";
import DetailPage from "@/features/marketing/detail-page";
import ProductCards from "@/features/marketing/product-cards";
import { pageMetadata } from "@/features/marketing/site";

const title = "Products from Third Generation Studios";
const description = "Explore Coffeeshop, our CRM and commerce platform, and TGS Website Manager for ongoing website care.";
export const metadata = pageMetadata("/products", title, description);

export default function ProductsPage() {
    return (
        <DetailPage title={title} intro={description}>
            <section aria-label="TGS products"><ProductCards /></section>
            <section className="my-8 rounded-2xl border border-emerald-400/30 p-6">
                <h2 className="text-2xl font-semibold">TGSSC Supply Co.</h2>
                <p className="my-3">Explore published studio merchandise and Coffeeshop perks.</p>
                <Link className="font-semibold text-emerald-300 underline" href="/merchandise">Browse merchandise</Link>
            </section>
        </DetailPage>
    );
}
