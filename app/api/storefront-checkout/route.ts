import { checkoutProxy } from "@/lib/storefront/server"

export async function POST(request: Request) {
  return checkoutProxy(request)
}
