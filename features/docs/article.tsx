import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import { docsEntries, docsGroups, docsHome, type DocsArticle, type DocsEntry } from "./content";

const focusRing = "rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600";
const textLink = `${focusRing} font-semibold text-green-800 underline decoration-green-600/50 underline-offset-4 hover:decoration-current dark:text-green-300`;

function ProductNavigation({ currentHref }: { currentHref: string }) {
    function guideLink(entry: DocsEntry) {
        const isCurrent = entry.href === currentHref;
        return (
            <Link
                href={entry.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`${focusRing} flex min-h-10 items-center px-3 py-2 text-sm leading-snug ${isCurrent
                    ? "bg-green-100 font-bold text-green-900 dark:bg-green-950 dark:text-green-200"
                    : "text-foreground hover:bg-muted"
                }`}
            >
                {entry.article.title}
            </Link>
        );
    }

    return (
        <nav aria-label="Documentation guides">
            {guideLink(docsEntries[0])}
            {docsGroups.map((group) => (
                <div key={group.slug} className="mt-4">
                    <p className="px-3 pb-1 text-sm font-extrabold">{group.title}</p>
                    <ul>
                        {docsEntries.filter((entry) => entry.group?.slug === group.slug).map((entry) => (
                            <li key={entry.href}>{guideLink(entry)}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </nav>
    );
}

function TableOfContents({ sections }: { sections: DocsArticle["sections"] }) {
    return (
        <nav aria-label="On this page">
            <p className="mb-3 text-sm font-extrabold">On this page</p>
            <ul className="space-y-2 border-l pl-3">
                {sections.map((section) => (
                    <li key={section.id}>
                        <a href={`#${section.id}`} className={`${focusRing} block py-1 text-sm text-foreground hover:underline`}>
                            {section.title}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

function ArticleNavigation({ entry }: { entry: DocsEntry }) {
    const index = docsEntries.findIndex(({ href }) => href === entry.href);
    const previous = docsEntries[index - 1];
    const next = docsEntries[index + 1];
    const card = `${focusRing} block border p-4 hover:bg-muted`;

    return (
        <nav aria-label="Previous and next guides" className="mt-10 grid gap-3 border-t pt-6 sm:grid-cols-2">
            {previous && (
                <Link href={previous.href} className={card}>
                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                        <ArrowLeft aria-hidden="true" className="size-4" /> Previous
                    </span>
                    <span className="mt-1 block font-bold">{previous.article.title}</span>
                    {previous.group && <span className="block text-sm text-muted-foreground">{previous.group.title}</span>}
                </Link>
            )}
            {next && (
                <Link href={next.href} className={`${card} sm:col-start-2 sm:text-right`}>
                    <span className="flex items-center gap-2 text-sm text-muted-foreground sm:justify-end">
                        Next <ArrowRight aria-hidden="true" className="size-4" />
                    </span>
                    <span className="mt-1 block font-bold">{next.article.title}</span>
                    {next.group && <span className="block text-sm text-muted-foreground">{next.group.title}</span>}
                </Link>
            )}
        </nav>
    );
}

export default function Article({ entry }: { entry: DocsEntry }) {
    const { article, group, href } = entry;

    return (
        <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-16 pt-6 sm:px-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10 lg:pt-10 xl:grid-cols-[13rem_minmax(0,1fr)_12rem]">
            <aside>
                <details className="rounded-xl border lg:hidden">
                    <summary className={`${focusRing} flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-4 py-2 font-bold [&::-webkit-details-marker]:hidden`}>
                        Browse guides <ChevronDown aria-hidden="true" className="size-4" />
                    </summary>
                    <div className="border-t p-2"><ProductNavigation currentHref={href} /></div>
                </details>
                <div className="hidden max-h-[calc(100dvh-8rem)] overflow-y-auto py-1 pl-1 pr-3 lg:sticky lg:top-24 lg:block">
                    <ProductNavigation currentHref={href} />
                </div>
            </aside>
            <main id="docs-content" tabIndex={-1} className="min-w-0 scroll-mt-24">
                <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
                    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        {group ? (
                            <>
                                <li><Link href={docsHome} className={textLink}>Docs</Link></li>
                                <li className="flex items-center gap-2"><ChevronRight aria-hidden="true" className="size-3" />{group.title}</li>
                            </>
                        ) : (
                            <li>Docs</li>
                        )}
                        <li className="flex items-center gap-2 font-semibold text-foreground" aria-current="page">
                            <ChevronRight aria-hidden="true" className="size-3" />{article.title}
                        </li>
                    </ol>
                </nav>
                <article aria-labelledby="docs-title">
                    <header className="border-b pb-6">
                        <h1 id="docs-title" className="text-4xl font-extrabold tracking-tight sm:text-5xl">{article.title}</h1>
                        <p className="mt-3 max-w-prose text-lg leading-relaxed text-muted-foreground">{article.description}</p>
                    </header>
                    {article.notice && (
                        <p className="mt-6 rounded-lg border border-green-600/30 bg-green-50 px-4 py-3 text-sm font-semibold leading-relaxed dark:bg-green-950/40">
                            {article.notice}
                        </p>
                    )}
                    <div className="mt-6 rounded-xl border bg-muted/50 p-4 xl:hidden">
                        <TableOfContents sections={article.sections} />
                    </div>
                    {article.sections.map((section) => (
                        <section key={section.id} className="mt-8 max-w-prose space-y-3 leading-relaxed sm:mt-10">
                            <h2 id={section.id} tabIndex={-1} className="scroll-mt-24 text-2xl font-extrabold">{section.title}</h2>
                            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                            {section.steps && (
                                <ol className="list-decimal space-y-2 pl-6 marker:font-bold">
                                    {section.steps.map((step) => <li key={step} className="pl-1">{step}</li>)}
                                </ol>
                            )}
                            {section.links && (
                                <ul className="space-y-2">
                                    {section.links.map(({ href, label }) => (
                                        <li key={href}>
                                            {href.startsWith("/") ? <Link href={href} className={textLink}>{label}</Link> : <a href={href} className={textLink}>{label}</a>}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    ))}
                </article>
                <ArticleNavigation entry={entry} />
            </main>
            <aside className="hidden xl:block">
                <div className="sticky top-24"><TableOfContents sections={article.sections} /></div>
            </aside>
        </div>
    );
}
