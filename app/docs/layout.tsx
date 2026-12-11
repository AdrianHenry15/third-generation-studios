import { BookOpen } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navigation/navigation-bar";
import { docsHome, docsSearchEntries } from "@/features/docs/content";
import DocsSearch from "@/features/docs/docs-search";

export default function DocsLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-background pt-24 text-foreground sm:pt-28">
            <Navbar />
            <a
                href="#docs-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-24 focus:z-50 focus:rounded-lg focus:bg-background focus:p-3 focus:outline sm:focus:top-28"
            >
                Skip to article
            </a>
            <div className="border-y bg-muted/50">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
                    <Link href={docsHome} className="inline-flex items-center gap-2 rounded text-lg font-bold outline-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                        <BookOpen aria-hidden="true" className="size-5 text-green-700 dark:text-green-400" />
                        Documentation
                    </Link>
                    <DocsSearch entries={docsSearchEntries} />
                </div>
            </div>
            {children}
            <Footer />
        </div>
    );
}
