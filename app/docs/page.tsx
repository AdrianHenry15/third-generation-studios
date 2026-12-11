import Article from "@/features/docs/article";
import { docsEntries, docsHome, introduction } from "@/features/docs/content";
import { pageMetadata } from "@/features/marketing/site";

export const metadata = pageMetadata(docsHome, "Documentation", introduction.description);

export default function DocsPage() {
    return <Article entry={docsEntries[0]} />;
}
