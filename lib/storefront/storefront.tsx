import Link from "next/link"
import { catalog, checkoutEnabled, perks } from "./server"
import { CheckoutForm } from "./checkout-form"
import { usd } from "./types"

export async function StorePerks() {
  const result = await perks()
  if (!result) return null
  return <section className="storefront-perks">
    <h2>Rewards &amp; perks</h2>
    {result.offers.length > 0 && <ul>{result.offers.map((offer, index) => <li key={index}>
      <strong>{offer.title}</strong> · {offer.points ? offer.points + " points" : "Free"}
      {offer.purchaseRequired ? " · Eligible purchase required" : ""} · Through {offer.until}
    </li>)}</ul>}
    <a href={result.url}>Explore Coffeeshop My Perks</a>
  </section>
}

export async function Storefront({ expected, page = 1, path }: {
  expected: { brand: string; slug: string }; page?: number; path: string
}) {
  const feed = await catalog(expected, page)
  const checkout = checkoutEnabled()
  return <div className="storefront">
    {feed?.products.length ? <div className="storefront-grid">
      {feed.products.map(product => <article key={product.slug}>
        {/* eslint-disable-next-line @next/next/no-img-element -- scoped catalog image with an expiring URL */}
        {product.image?.startsWith("https://") && <img src={product.image} alt={product.name} width={560} height={560} loading="lazy" />}
        <h2>{product.name}</h2>
        {product.summary && <p>{product.summary}</p>}
        {!checkout && <p>{product.variants.map(variant => variant.name + " · " + usd(variant.priceCents)).join(" / ")}</p>}
        {checkout && <details><summary>View options and test checkout</summary><CheckoutForm variants={product.variants} /></details>}
      </article>)}
    </div> : <p>{feed ? "No products are currently available." : "Merchandise is temporarily unavailable."}</p>}
    {!checkout && feed?.products.length ? <p>Test checkout is currently unavailable.</p> : null}
    {(page > 1 || feed?.hasMore) && <nav aria-label="Merchandise pages">
      {page > 1 && <Link href={path + "?page=" + (page - 1)}>Previous page</Link>}
      {feed?.hasMore && page < 1000 && <Link href={path + "?page=" + (page + 1)}>Next page</Link>}
    </nav>}
    {feed && <StorePerks />}
  </div>
}

export function CheckoutReturn({ success, back }: { success: boolean; back: string }) {
  return <>
    <h1>{success ? "Returned from Stripe test checkout" : "Stripe test checkout cancelled"}</h1>
    <p>{success ? "Coffeeshop verifies payment separately. This page does not confirm an order." :
      "You can return to merchandise and start a new test checkout."}</p>
    <Link href={back}>Back to the shop</Link>
  </>
}
