import { CheckoutReturn } from "@/lib/storefront/storefront"

export const metadata = { robots: { index: false, follow: false } }

export default function Page() {
  return <section className="mx-auto max-w-5xl px-6 py-20">
    <CheckoutReturn success={false} back="/merchandise" />
  </section>
}
