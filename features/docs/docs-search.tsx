"use client";

import { Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { searchDocs, type DocsSearchEntry } from "./search";

export default function DocsSearch({ entries }: { entries: DocsSearchEntry[] }) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [query, setQuery] = useState("");
    const results = searchDocs(entries, query);
    const router = useRouter();
    const status = query.trim()
        ? results.length ? `${results.length} ${results.length === 1 ? "result" : "results"}` : "No matching guides"
        : "Search by product, feature, or task.";

    function openSearch() {
        setQuery("");
        dialogRef.current?.showModal();
        inputRef.current?.focus();
    }

    function closeSearch() {
        dialogRef.current?.close();
    }

    return (
        <>
            <button
                ref={triggerRef}
                type="button"
                onClick={openSearch}
                aria-haspopup="dialog"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border bg-background px-3 text-sm font-semibold text-foreground hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 sm:px-4"
            >
                <Search aria-hidden="true" className="size-4" />
                Search docs
            </button>
            <dialog
                ref={dialogRef}
                onClose={() => triggerRef.current?.focus()}
                onKeyDown={(event) => {
                    if (event.key === "Escape") {
                        event.preventDefault();
                        closeSearch();
                    }
                }}
                aria-labelledby="docs-search-title"
                className="fixed inset-x-0 top-[8vh] m-0 mx-auto max-h-[84vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl border border-border bg-background p-4 text-foreground shadow-2xl backdrop:bg-gray-950/70 sm:p-6"
            >
                <div className="flex items-center justify-between gap-4">
                    <h2 id="docs-search-title" className="text-xl font-bold">Search documentation</h2>
                    <button
                        type="button"
                        onClick={closeSearch}
                        aria-label="Close search"
                        className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-600"
                    >
                        <X aria-hidden="true" className="size-5" />
                    </button>
                </div>
                <form
                    role="search"
                    className="mt-3"
                    onSubmit={(event) => {
                        event.preventDefault();
                        if (results[0]) {
                            closeSearch();
                            router.push(results[0].href);
                        }
                    }}
                >
                    <label htmlFor="docs-query" className="sr-only">Search docs</label>
                    <input
                        ref={inputRef}
                        id="docs-query"
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Search guides"
                        className="w-full rounded-xl border border-input bg-background px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-600"
                    />
                </form>
                <p role="status" className="mt-3 text-sm text-muted-foreground">{status}</p>
                {results.length > 0 && (
                    <ul aria-label="Search results" className="mt-3 space-y-2">
                        {results.map((result) => (
                            <li key={result.href}>
                                <Link
                                    href={result.href}
                                    onNavigate={closeSearch}
                                    className="block rounded-xl border px-4 py-3 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-600"
                                >
                                    <span className="block text-xs font-semibold text-muted-foreground">{result.group}</span>
                                    <span className="block font-bold">{result.title}</span>
                                    <span className="block text-sm text-muted-foreground">{result.description}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </dialog>
        </>
    );
}
