import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { docsEntries, docsSearchEntries } from "../features/docs/content.ts";
import { searchDocs } from "../features/docs/search.ts";

const expectedPaths = [
    "/docs",
    "/docs/coffeeshop-crm/getting-started",
    "/docs/coffeeshop-crm/workspaces",
    "/docs/coffeeshop-crm/leads",
    "/docs/coffeeshop-crm/customers",
    "/docs/coffeeshop-crm/catalog",
    "/docs/coffeeshop-crm/working-drafts",
    "/docs/coffeeshop-crm/commerce",
    "/docs/coffeeshop-crm/website-connections",
    "/docs/coffeeshop-crm/plans-and-billing",
    "/docs/coffeeshop-crm/whats-new",
    "/docs/website-manager/getting-started",
    "/docs/website-manager/maintenance-requests",
    "/docs/support/managed-services",
];

const origin = "https://www.thirdgenerationstudios.com";
const buildDir = new URL("../.next/", import.meta.url);
const readBuildFile = (path) => readFile(new URL(path, buildDir), "utf8");

test("all documented routes are prerendered with canonical URLs and no dynamic fallback", async () => {
    assert.deepEqual(docsEntries.map(({ href }) => href), expectedPaths);
    const manifest = JSON.parse(await readBuildFile("prerender-manifest.json"));
    assert.equal(manifest.dynamicRoutes["/docs/[product]/[slug]"].fallback, false);
    for (const href of expectedPaths) {
        assert.ok(manifest.routes[href], `${href} is prerendered`);
        const html = await readBuildFile(`server/app${href}.html`);
        assert.ok(html.includes(`rel="canonical" href="${origin}${href}"`), `${href} declares its canonical URL`);
        assert.doesNotMatch(html, /<div hidden id="S:/, `${href} is visible without a streaming script`);
    }
});

test("article HTML links to its headings, current guide, and neighbors", async () => {
    for (const [index, { href, article }] of docsEntries.entries()) {
        const html = await readBuildFile(`server/app${href}.html`);
        assert.match(html, /<h1[^>]*id="docs-title"/);
        assert.ok(html.includes(`>${article.title}</h1>`));
        assert.ok(html.includes('aria-label="Breadcrumb"'));
        assert.ok(html.includes('aria-label="Documentation guides"'));
        assert.match(html, new RegExp(`<a[^>]*(?:aria-current="page"[^>]*href="${href}"|href="${href}"[^>]*aria-current="page")`));
        const ids = article.sections.map(({ id }) => id);
        assert.equal(new Set(ids).size, ids.length, `${href} has unique heading anchors`);
        for (const id of ids) {
            assert.ok(html.includes(`href="#${id}"`), `${href} has a TOC link for ${id}`);
            assert.ok(html.includes(`<h2 id="${id}"`), `${href} has the TOC target ${id}`);
        }
        const neighbors = html.match(/<nav aria-label="Previous and next guides"[^>]*>(.*?)<\/nav>/)?.[1];
        assert.ok(neighbors);
        assert.deepEqual(
            Array.from(neighbors.matchAll(/href="([^"]+)"/g), ([, path]) => path),
            [expectedPaths[index - 1], expectedPaths[index + 1]].filter(Boolean),
        );
    }
});

test("the marketing navigation and sitemaps expose docs paths", async () => {
    const sitemap = await readBuildFile("server/app/sitemap.xml.body");
    const htmlSitemap = await readBuildFile("server/app/sitemap.html");
    const home = await readBuildFile("server/app/index.html");
    assert.match(home, /href="\/docs">Docs<\/a>/);
    for (const href of expectedPaths) {
        assert.ok(sitemap.includes(`<loc>${origin}${href}</loc>`), `${href} is in the XML sitemap`);
        assert.ok(htmlSitemap.includes(`href="${href}"`), `${href} is in the HTML sitemap`);
    }
    assert.ok(sitemap.includes(`<loc>${origin}/contact-us</loc>`));
});

test("local search ranks titles, matches article text, and separates product guides", () => {
    const firstResult = (query) => searchDocs(docsSearchEntries, query)[0]?.href;
    assert.equal(firstResult("WORKING-drafts"), "/docs/coffeeshop-crm/working-drafts");
    assert.equal(firstResult("employee record"), "/docs/coffeeshop-crm/workspaces");
    assert.equal(firstResult("Website Manager getting started"), "/docs/website-manager/getting-started");
    assert.equal(firstResult("CoffeeShop CRM getting started"), "/docs/coffeeshop-crm/getting-started");
});

test("empty queries and queries with an unmatched term return no results", () => {
    for (const query of ["", "  -  ", "catalog xyzzy"]) {
        assert.deepEqual(searchDocs(docsSearchEntries, query), []);
    }
});
