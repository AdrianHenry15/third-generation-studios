import { Storefront } from "@/lib/storefront/storefront"

export const dynamic = "force-dynamic"
export const metadata = { title: "TGSSC Supply Co. Merchandise", alternates: { canonical: "/merchandise" } }

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const value = (await searchParams).page
  const page = value && /^[1-9][0-9]{0,3}$/.test(value) && Number(value) <= 1000 ? Number(value) : 1
  return <main className="bg-neutral-950 text-white min-h-screen">
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="mb-3 text-4xl font-bold">TGSSC Supply Co.</h1>
      <p>Browse studio merchandise from Third Generation Studios.</p>
      <Storefront expected={{ brand: "TGSSC Supply Co.", slug: "tgssc-supply-co" }} page={page} path="/merchandise" />
    </div>
  </main>
}
