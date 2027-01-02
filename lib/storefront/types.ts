export type Variant = {
  id?: string
  name: string
  priceCents: number
  available?: boolean
  fulfillmentType?: "digital" | "manual" | "print_on_demand"
  image?: string | null
}
export type Product = { slug: string; name: string; summary: string | null; image: string | null; variants: Variant[] }
export type Store = { brand: string; slug: string; currency: string }
export type Offer = { title: string; points: number; until: string; purchaseRequired: boolean }
export type Quote = { subtotalCents: number; shippingCents: number; taxCents: number; totalCents: number }
export const usd = (cents: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100)
export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
export const variantIdPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i
