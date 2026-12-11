export type DocsSearchEntry = {
    href: string;
    title: string;
    group: string;
    description: string;
    text: string;
};

function normalize(value: string) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function searchDocs(entries: DocsSearchEntry[], query: string) {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return [];

    const terms = [...new Set(normalizedQuery.split(" "))];
    return entries
        .map((entry) => {
            const title = normalize(entry.title);
            const summary = normalize(`${entry.group} ${entry.description}`);
            const text = normalize(entry.text);
            const matchWeights = terms.map((term) => {
                if (title.includes(term)) return 4;
                if (summary.includes(term)) return 2;
                return text.includes(term) ? 1 : 0;
            });
            const score = matchWeights.includes(0)
                ? 0
                : matchWeights.reduce<number>((total, weight) => total + weight, title.includes(normalizedQuery) ? 4 : 0);
            return { entry, score };
        })
        .filter(({ score }) => score > 0)
        .sort((first, second) => second.score - first.score)
        .map(({ entry }) => entry);
}
