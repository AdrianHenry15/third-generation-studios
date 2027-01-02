"use client"

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react"
import { usd, variantIdPattern, type Variant, type Quote } from "./types"

const subscribe = () => () => {}

export function CheckoutForm({ variants }: { variants: Variant[] }) {
  const eligible = variants.filter(v => v.available !== false && v.id && variantIdPattern.test(v.id) &&
    (v.fulfillmentType === "digital" || v.fulfillmentType === "manual" || v.fulfillmentType === "print_on_demand"))
  const [variantId, setVariant] = useState(eligible[0]?.id ?? "")
  const variant = eligible.find(v => v.id === variantId)
  const physical = variant && variant.fulfillmentType !== "digital"
  const [quote, setQuote] = useState<Quote>()
  const interactive = useSyncExternalStore(subscribe, () => true, () => false)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState("")
  const attempt = useRef("")
  const inFlight = useRef(false)

  function reset() {
    setQuote(undefined)
    setStatus("")
    attempt.current = ""
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!variant || inFlight.current) return
    const fields = new FormData(event.currentTarget)
    const value = (key: string) => String(fields.get(key) ?? "")
    const address = physical ? {
      name: value("recipient"), line1: value("line1"), line2: value("line2"), city: value("city"),
      region: value("region"), postalCode: value("postalCode"), country: "US",
    } : undefined
    attempt.current ||= crypto.randomUUID()
    inFlight.current = true
    setBusy(true)
    setStatus("")
    try {
      const response = await fetch("/api/storefront-checkout", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          variantId, quantity: Number(value("quantity")), customerEmail: value("email"),
          idempotencyKey: attempt.current,
          ...(physical ? { address, ...(quote ? { quote } : { quoteOnly: true }) } : {}),
        }),
      })
      const result = await response.json()
      if (result.status === "quoted" || result.status === "quote_changed") {
        setQuote(result.quote)
        if (result.status === "quote_changed") setStatus("Prices changed. Review the updated quote before continuing.")
        return
      }
      if ((result.status === "created" || result.status === "existing") && result.checkoutUrl) {
        const url = new URL(result.checkoutUrl)
        if (url.origin === "https://checkout.stripe.com" && !url.username && !url.password) {
          window.location.assign(url.href)
          return
        }
      }
      if (result.status === "rejected") {
        reset()
        setStatus("This checkout expired. Start another request.")
      } else if (result.status === "destination_unavailable") {
        setStatus("Shipping and tax are unavailable for this destination.")
      } else if (result.status === "test_checkout_unconfigured" || result.status === "physical_checkout_disabled") {
        setStatus("This storefront’s test checkout is not ready. Contact the storefront operator.")
      } else if (result.status === "rate_limited") {
        setStatus("Too many checkout requests. Try again later.")
      } else if (result.status === "existing") {
        setStatus("This checkout was already processed or is closed.")
      } else if (result.status === "uncertain") {
        setStatus("Checkout is being reconciled. Retry without changing the details.")
      } else {
        setStatus("Test checkout is temporarily unavailable.")
      }
    } catch {
      setStatus("Unable to reach test checkout. Retry without changing the details.")
    } finally {
      inFlight.current = false
      setBusy(false)
    }
  }

  if (!eligible.length) return <p>Test checkout is unavailable for this product.</p>
  return <form className="storefront-form" method="post" onSubmit={submit} onChange={reset}>
    <p>Stripe test checkout. Use synthetic contact details and a Stripe test card.</p>
    <noscript>Enable JavaScript to use test checkout.</noscript>
    <fieldset disabled={!interactive || busy}>
      <label>Variant<select value={variantId} onChange={event => setVariant(event.target.value)}>
        {eligible.map(v => <option key={v.id} value={v.id}>{v.name} · {usd(v.priceCents)}</option>)}
      </select></label>
      <label>Quantity<input name="quantity" type="number" defaultValue={1} min={1} max={100} required /></label>
      <label>Email<input name="email" type="email" maxLength={320} required /></label>
      {physical && <>
        <p>Shipping address · United States</p>
        <label>Recipient<input name="recipient" maxLength={160} required /></label>
        <label>Address line 1<input name="line1" maxLength={160} required /></label>
        <label>Address line 2<input name="line2" maxLength={160} /></label>
        <label>City<input name="city" maxLength={160} required /></label>
        <label>State<input name="region" pattern="[A-Za-z]{2}" maxLength={2} required /></label>
        <label>ZIP code<input name="postalCode" pattern="[0-9]{5}(-[0-9]{4})?" required /></label>
      </>}
    </fieldset>
    {quote && physical && <dl aria-live="polite">
      <div><dt>Merchandise</dt><dd>{usd(quote.subtotalCents)}</dd></div>
      <div><dt>Shipping</dt><dd>{usd(quote.shippingCents)}</dd></div>
      <div><dt>Tax</dt><dd>{usd(quote.taxCents)}</dd></div>
      <div><dt>Total</dt><dd>{usd(quote.totalCents)}</dd></div>
    </dl>}
    <button type="submit" disabled={!interactive || busy}>{busy ? "Please wait…" : physical && !quote ? "Review shipping and tax" : "Continue to Stripe test checkout"}</button>
    <p role="status">{status}</p>
  </form>
}
