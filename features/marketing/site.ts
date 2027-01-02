import type { Metadata } from "next";
import { docsEntries } from "@/features/docs/content";

export const siteOrigin = "https://www.thirdgenerationstudios.com";
export const crmUrl = "https://coffeeshopcrm.thirdgenerationstudios.com";
export const publicPages = [
    ["/", "Home"],
    ["/services", "Web Design & Digital Marketing"],
    ["/websites/eckert-golf", "Eckert Golf Case Study"],
    ["/products", "Products"],
    ["/products/coffeeshop-crm", "Coffeeshop"],
    ["/merchandise", "TGSSC Supply Co."],
    ["/website-care", "Website Care & Website Manager"],
    ...docsEntries.map(({ href, article, group }) =>
        [href, group ? `${group.title} · ${article.title}` : "Documentation"] as const
    ),
    ["/studio-sessions", "Studio Sessions"],
    ["/about", "About"],
    ["/contact-us", "Request a Website Review"],
    ["/privacy-policy", "Privacy Policy"],
    ["/accessibility", "Accessibility"],
    ["/sitemap", "Sitemap"],
] as const;

export function pageMetadata(path: string, title: string, description: string): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title,
            description,
            url: path,
            siteName: "Third Generation Studios",
            type: "website",
            images: ["/logos/tgs-logo.png"],
        },
    };
}
