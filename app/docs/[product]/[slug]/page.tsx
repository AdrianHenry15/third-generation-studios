import { notFound } from "next/navigation";
import Article from "@/features/docs/article";
import { docsEntries } from "@/features/docs/content";
import { pageMetadata } from "@/features/marketing/site";

type RouteParams = { product: string; slug: string };
type PageProps = { params: Promise<RouteParams> };

export const dynamicParams = false;

export function generateStaticParams() {
    return docsEntries.flatMap(({ group, article }) =>
        group ? [{ product: group.slug, slug: article.slug }] : [],
    );
}

async function getArticle(params: PageProps["params"]) {
    const { product, slug } = await params;
    const entry = docsEntries.find(({ group, article }) => group?.slug === product && article.slug === slug);
    if (!entry?.group) notFound();
    return { ...entry, group: entry.group };
}

export async function generateMetadata({ params }: PageProps) {
    const entry = await getArticle(params);
    return pageMetadata(entry.href, `${entry.article.title} · ${entry.group.title}`, entry.article.description);
}

export default async function DocsArticlePage({ params }: PageProps) {
    const entry = await getArticle(params);
    return <Article entry={entry} />;
}
