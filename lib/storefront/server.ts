import "server-only"

import { slugPattern, type Offer, type Product, type Store } from "./types"

function origin() {
  try {
    const url = new URL(process.env.COFFEESHOP_ORIGIN ?? process.env.COFFEESHOP_COMMERCE_ORIGIN ?? process.env.ANJIN_COMMERCE_ORIGIN ?? "")
    const local = ["localhost", "127.0.0.1"].includes(url.hostname)
    if (!url.username && !url.password && (url.protocol === "https:" || (local && url.protocol === "http:"))) return url
  } catch {
    return null
  }
  return null
}

const readKey = () => process.env.COFFEESHOP_READ_KEY ?? process.env.COFFEESHOP_COMMERCE_READ_KEY ?? process.env.ANJIN_COMMERCE_READ_KEY
const checkoutKey = () => process.env.COFFEESHOP_CHECKOUT_KEY
export const checkoutEnabled = () => process.env.COFFEESHOP_TEST_CHECKOUT_ENABLED === "true" &&
  /^commerce_test_[0-9a-f]{64}$/.test(checkoutKey() ?? "") && !!origin()

async function request(path: string, key: string, body?: string) {
  const base = origin()
  if (!base) return null
  try {
    return await fetch(new URL(path, base), {
      method: body ? "POST" : "GET",
      body,
      headers: { Authorization: "Bearer " + key, ...(body ? { "Content-Type": "application/json" } : {}) },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(body ? 25000 : 5000),
    })
  } catch {
    return null
  }
}

type ProductFeed = { storefront: Store; product?: Product; products?: Product[]; pagination?: { hasMore: boolean } }
export async function catalog(expected: { brand: string; slug: string }, page = 1, slug?: string) {
  const key = readKey()
  if (!key || !/^commerce_read_[0-9a-f]{64}$/.test(key) || (slug && !slugPattern.test(slug))) return null
  const response = await request("/api/commerce/v1/products" + (slug ? "/" + slug : "?page=" + page), key)
  if (!response?.ok) return null
  try {
    const feed: ProductFeed = await response.json()
    if (feed.storefront?.slug !== expected.slug || feed.storefront.brand !== expected.brand || feed.storefront.currency !== "USD") return null
    const products = slug ? (feed.product ? [feed.product] : []) : feed.products
    if (!Array.isArray(products)) return null
    return {
      products: products.filter(product => product && slugPattern.test(product.slug) && (!slug || product.slug === slug) &&
        Array.isArray(product.variants) && product.variants.length > 0),
      hasMore: feed.pagination?.hasMore === true,
    }
  } catch {
    return null
  }
}

export async function perks() {
  const key = readKey()
  if (!key || !/^commerce_read_[0-9a-f]{64}$/.test(key)) return null
  const response = await request("/api/commerce/v1/perks", key)
  if (!response?.ok) return null
  try {
    const data: { merchant?: string; offers?: Offer[] } = await response.json()
    const base = origin()
    if (!base || !data.merchant || !slugPattern.test(data.merchant) || !Array.isArray(data.offers)) return null
    const url = new URL("/perks", base)
    url.searchParams.set("merchant", data.merchant)
    return { url: url.href, offers: data.offers }
  } catch {
    return null
  }
}

export async function checkoutProxy(req: Request) {
  const headers = { "Cache-Control": "private, no-store" }
  const failure = (status: number) => Response.json({ status: "unavailable" }, { status, headers })
  const key = checkoutKey()
  if (!checkoutEnabled() || !key) return failure(503)
  if (req.headers.get("origin") !== new URL(req.url).origin ||
    req.headers.get("content-type")?.split(";")[0] !== "application/json") return failure(400)
  const reader = req.body?.getReader()
  if (!reader) return failure(400)
  const decoder = new TextDecoder("utf-8", { fatal: true })
  let body = ""
  let size = 0
  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    void reader.cancel().catch(() => {})
  }, 3000)
  try {
    for (;;) {
      const { value, done } = await reader.read()
      if (timedOut) return failure(408)
      if (done) break
      size += value.length
      if (size > 4096) {
        void reader.cancel().catch(() => {})
        return failure(413)
      }
      body += decoder.decode(value, { stream: true })
    }
    body += decoder.decode()
    if (!body) return failure(400)
  } catch {
    return failure(400)
  } finally {
    clearTimeout(timer)
    reader.releaseLock()
  }
  const upstream = await request("/api/commerce/v1/checkout", key, body)
  if (!upstream) return failure(503)
  try {
    return Response.json(await upstream.json(), { status: upstream.status, headers })
  } catch {
    return failure(503)
  }
}
