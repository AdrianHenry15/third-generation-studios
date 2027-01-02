export type DocsLink = {
    href: string;
    label: string;
};

export type DocsSection = {
    id: string;
    title: string;
    paragraphs?: string[];
    steps?: string[];
    links?: DocsLink[];
};

export type DocsArticle = {
    slug: string;
    title: string;
    description: string;
    notice?: string;
    sections: DocsSection[];
};

type DocsGroup = {
    slug: string;
    title: string;
    articles: DocsArticle[];
};

export const introduction: DocsArticle = {
    slug: "",
    title: "Introduction",
    description: "Learn how to manage your business in Coffeeshop, publish products to connected websites, and use TGS Website Manager.",
    sections: [
        {
            id: "coffeeshop-crm",
            title: "Coffeeshop CRM",
            paragraphs: ["Coffeeshop brings customer relationships, business operations, product catalogs and commerce into one organization-specific workspace."],
            links: [
                { href: "/docs/coffeeshop-crm/getting-started", label: "Get started with Coffeeshop CRM" },
                { href: "/docs/coffeeshop-crm/commerce", label: "Manage products and variants" },
                { href: "/docs/coffeeshop-crm/plans-and-billing", label: "Plans and billing" },
                { href: "/docs/coffeeshop-crm/whats-new", label: "Latest release" },
            ],
        },
        {
            id: "website-manager",
            title: "Website Manager",
            paragraphs: ["If Third Generation Studios has set up Website Manager for your site, use it to ask for changes, report an issue, and follow the work."],
            links: [{ href: "/docs/website-manager/getting-started", label: "Get started with Website Manager" }],
        },
        {
            id: "support",
            title: "Support and managed services",
            paragraphs: ["Find out where to send product questions and how to ask about ongoing website support."],
            links: [{ href: "/docs/support/managed-services", label: "Get support" }],
        },
    ],
};

const crmAccess = "The options you see in Coffeeshop depend on your plan and workspace access.";

export const docsGroups: DocsGroup[] = [
    {
        slug: "coffeeshop-crm",
        title: "Coffeeshop CRM",
        articles: [
            {
                slug: "getting-started",
                title: "Getting started",
                description: "Create an account, open your workspace, and start tracking leads and customers.",
                notice: crmAccess,
                sections: [
                    {
                        id: "get-access",
                        title: "Get access",
                        paragraphs: ["Create a Coffeeshop account if you’re new. If your team has invited you, sign in with the email address the invitation was sent to and accept the workspace invitation."],
                        links: [
                            { href: "/products/coffeeshop-crm", label: "Explore Coffeeshop" },
                            { href: "https://coffeeshopcrm.thirdgenerationstudios.com/signup", label: "Create an account" },
                        ],
                    },
                    {
                        id: "first-steps",
                        title: "Take your first steps",
                        steps: [
                            "Open the workspace you want to work in. If you’re setting up a new workspace, check its business details and timezone in Settings.",
                            "Open Leads to record a new opportunity and the details you’ll need to follow up.",
                            "Open Customers to find existing records or add a customer you already work with.",
                            "Use Catalog to manage product and service information. Open Commerce to review storefront products, variants, retail prices and supplier details when configured.",
                        ],
                    },
                ],
            },
            {
                slug: "workspaces",
                title: "Workspaces",
                description: "Choose the right workspace and understand how its settings and team access work.",
                notice: crmAccess,
                sections: [
                    {
                        id: "choose-a-workspace",
                        title: "Choose a workspace",
                        paragraphs: ["A workspace is where your business keeps its leads, customers, and other records. If you have access to more than one, use the workspace switcher and check the active workspace before adding or editing records."],
                    },
                    {
                        id: "business-settings",
                        title: "Review your business settings",
                        paragraphs: ["If you manage the workspace, open Settings and choose Organization to review the business details and timezone. The workspace timezone determines how job times are entered and displayed."],
                    },
                    {
                        id: "team-access",
                        title: "Give teammates access",
                        paragraphs: ["Use Team members in Settings to invite teammates who need to sign in. An employee record can be used for job scheduling without giving that person a login."],
                    },
                ],
            },
            {
                slug: "leads",
                title: "Leads",
                description: "Capture an opportunity, track a follow-up, and convert a lead to a customer.",
                notice: crmAccess,
                sections: [
                    {
                        id: "add-a-lead",
                        title: "Add a lead",
                        steps: [
                            "Open Leads in the workspace where you want to track the opportunity.",
                            "Enter the person or business name. Add their email, phone, or a note about the inquiry if you have those details.",
                            "Select Create lead. Open the saved lead when you’re ready to follow up.",
                        ],
                    },
                    {
                        id: "website-inquiries",
                        title: "Find website inquiries",
                        paragraphs: ["If your workspace has enabled a public lead form, accepted inquiries appear in Leads with a Website form badge. Check the Leads list for new inquiries. Form submissions do not send a team email notification on their own."],
                    },
                    {
                        id: "convert-a-lead",
                        title: "Convert a lead",
                        paragraphs: ["When an opportunity becomes a customer, choose Convert on the lead. Coffeeshop CRM creates a linked customer record that you can find under Customers."],
                        links: [{ href: "/docs/coffeeshop-crm/customers", label: "Read the Customers guide" }],
                    },
                ],
            },
            {
                slug: "customers",
                title: "Customers",
                description: "Add a customer directly or find someone you converted from a lead.",
                notice: crmAccess,
                sections: [
                    {
                        id: "create-a-customer",
                        title: "Create a customer",
                        steps: [
                            "Open Customers in the correct workspace.",
                            "Enter the customer’s name and add the contact details and notes you have.",
                            "Select Create customer. If the person is already recorded as a lead, you can use that lead’s Convert action to create a linked customer record instead.",
                        ],
                    },
                    {
                        id: "review-a-customer",
                        title: "Review a customer record",
                        paragraphs: ["Open a saved or converted customer from the Customers list to review their details and activity. Add notes that help your team follow up."],
                    },
                ],
            },
            {
                slug: "catalog",
                title: "Catalog",
                description: "Organize products and services with templates, catalog items, publication controls, and the product browsing tools.",
                notice: crmAccess,
                sections: [
                    {
                        id: "start-with-a-template",
                        title: "Start with a template",
                        paragraphs: ["Catalog templates define the fields you need for a type of product or service. For example, a service template can include fields such as service area or duration. Open Catalog and select Templates to see what’s available in your workspace."],
                    },
                    {
                        id: "create-an-item",
                        title: "Create an item",
                        steps: [
                            "If you manage the catalog, open Catalog and select New item.",
                            "Choose a template, enter the item’s details, and save the draft.",
                            "Open the item and review the required fields before using Publish item.",
                        ],
                    },
                    {
                        id: "draft-and-published-items",
                        title: "Draft and published items",
                        paragraphs: ["A new draft item stays out of connected website catalog results until you publish it. The Catalog list shows each item’s status."],
                        links: [
                            { href: "/docs/coffeeshop-crm/working-drafts", label: "Prepare changes to an already-published item" },
                            { href: "/docs/coffeeshop-crm/website-connections", label: "Connect a website to your published catalog" },
                        ],
                    },
                    {
                        id: "browse-products",
                        title: "Browse products",
                        paragraphs: ["Use the product browsing controls to switch between a sliding carousel and a grid, search by product name, filter by status, or sort by name. These controls change how you view records, not their publication status."],
                    },
                ],
            },
            {
                slug: "working-drafts",
                title: "Working drafts",
                description: "Prepare changes to a published catalog item while its current version stays live.",
                notice: "Follow these steps if your workspace shows Edit product on a published catalog item. Editing and publishing require the appropriate permissions.",
                sections: [
                    {
                        id: "open-a-working-draft",
                        title: "Open a working draft",
                        steps: [
                            "Open a published item in Catalog. If you manage the catalog and Edit product is available, select it to open the working draft editor.",
                            "Update the product details, content sections, or image gallery as needed.",
                            "Select Save draft to keep your edits. The connected website can continue to show the currently published version while you work.",
                        ],
                    },
                    {
                        id: "publish-or-discard",
                        title: "Publish or discard your changes",
                        paragraphs: [
                            "When the edits are ready, select Publish changes to update the published item.",
                            "Use Discard draft to remove the working draft and keep the currently published version.",
                        ],
                    },
                ],
            },
            {
                slug: "commerce",
                title: "Commerce",
                description: "Review storefront merchandise, supplier availability, variants, prices and estimated product margins.",
                notice: "The test integration supports Stripe test checkout for approved storefronts. Live payments and supplier submission remain disabled.",
                sections: [
                    {
                        id: "open-commerce",
                        title: "Open Commerce",
                        steps: [
                            "Select the organization whose products you want to manage.",
                            "In the Products & Commerce navigation area, open Commerce.",
                            "Review the visible product, variant, supplier and order counts. Select Open catalog to return to product and service records.",
                        ],
                    },
                    {
                        id: "browse-merchandise",
                        title: "Browse merchandise",
                        paragraphs: ["Product cards show the brand, product name, retail price or price range, status and available variants. Switch between the carousel and grid, use the search field, filter by status, or sort by name. The product list is limited to your workspace."],
                    },
                    {
                        id: "manage-variants",
                        title: "Manage variants and draft pricing",
                        steps: [
                            "Select Manage variants on a merchandise card.",
                            "Review the variant name, supplier cost, retail price, estimated margin and supplier availability.",
                            "For a draft product and draft variant, edit the retail price in dollars and select Save. Active variants are not editable through this draft pricing control.",
                            "Review all variants and their customer-facing prices before requesting publication.",
                        ],
                        paragraphs: ["The displayed margin is retail price minus the recorded supplier cost, divided by retail price. It is not final profit: shipping, taxes, fees and other expenses are excluded. Supplier availability reflects the last imported data, not a live stock guarantee."],
                    },
                    {
                        id: "publication-and-orders",
                        title: "Publication and order readiness",
                        paragraphs: ["A product can appear on an authorized website feed only when the associated Catalog item is published, its Commerce product is active and eligible variants are active and available. A draft or supplier import is not permission to publish. Review the public name, summary, images, price and variants before publication.", "Contact TGS to complete storefront setup and publication where these controls are not available in your workspace. Products displayed on a website do not by themselves enable purchasing."],
                        links: [{ href: "/docs/coffeeshop-crm/website-connections", label: "Connect a website to Commerce" }],
                    },
                ],
            },
            {
                slug: "website-connections",
                title: "Website connections",
                description: "Connect external websites to published catalog items and configure a scoped Commerce merchandise feed.",
                notice: "Catalog, the storefront feed, and Stripe test checkout use separate credentials. Workspace managers can issue Commerce keys after configuring the storefront scope.",
                sections: [
                    {
                        id: "catalog-connection",
                        title: "Create a Catalog connection",
                        steps: [
                            "Open Catalog in the correct organization, then select Website connections.",
                            "Create a named connection for each website or environment. New connections begin disabled.",
                            "Store the connection key securely on the website server. Enable the connection only when you are ready to expose published items.",
                        ],
                        paragraphs: ["Existing Catalog connections continue to use their original Catalog endpoints. Never expose the read key to browser code or commit it to source control. Disable the connection to revoke access and rotate a compromised key."],
                    },
                    {
                        id: "commerce-feed",
                        title: "Set up a scoped Commerce website feed",
                        paragraphs: ["Under Website connections, choose a storefront and its exact published brand. Save the scope, copy its feed key once, and enable the website connection. Test checkout also requires an operator-approved Stripe account and return URLs before a manager can issue the checkout key.", "A website developer configures COFFEESHOP_ORIGIN and COFFEESHOP_READ_KEY on the server only. Do not use NEXT_PUBLIC_ variables or share Catalog credentials as Commerce keys."],
                        links: [{ href: "/contact-us?service=crm-beta", label: "Request Commerce website setup" }],
                    },
                    {
                        id: "product-read-api",
                        title: "Read published products",
                        paragraphs: ["Use GET /api/commerce/v1/products with a Bearer Commerce read key to retrieve up to 20 products per page. Use ?page=2 and pagination.hasMore to read additional pages. GET /api/commerce/v1/products/[slug] retrieves a single visible product.", "The feed includes storefront name, brand, currency, public product name, slug, Catalog summary, primary image and eligible variant IDs, fulfillment types, names and retail prices in cents. Signed Catalog image URLs expire after ten minutes; refresh product data rather than persisting those URLs.", "A 401 means credentials or the connection are unavailable; 404 means a requested product is not visible; 429 indicates a connection limit. Hide merchandise when the feed is unavailable or the returned brand does not match the intended storefront. Keep this API server-side and do not cache responses across websites."],
                    },
                    {
                        id: "publish-and-verify",
                        title: "Publish and verify the website",
                        steps: [
                            "Review the intended product images, public descriptions, price and variant availability in Coffeeshop.",
                            "Confirm the product and its Catalog item meet the publication requirements.",
                            "Verify the connected website shows only the intended brand, products and prices. Confirm drafts and hidden items are not shown.",
                            "Revoke the feed key to withdraw products and perks. Revoke the checkout key to stop new test checkout requests. Disable the website connection to suspend both.",
                        ],
                        links: [{ href: "/docs/coffeeshop-crm/commerce", label: "Commerce product management" }],
                    },
                ],
            },
            {
                slug: "plans-and-billing",
                title: "Plans and billing",
                description: "Understand the Free, Starter and Pro plans, workspace limits and subscription management.",
                notice: "Your actual allowance depends on your subscription and any existing managed Partner agreement or legacy benefits.",
                sections: [
                    {
                        id: "monthly-plans",
                        title: "Monthly plans",
                        paragraphs: ["Free is $0 per month, Starter is $24 per month, and Pro is $59 per month. The plans provide different resource allowances for your workspace. Check Billing for your organization's current plan and effective access."],
                        links: [{ href: "/products/coffeeshop-crm", label: "Explore Coffeeshop plans" }],
                    },
                    {
                        id: "manage-billing",
                        title: "Manage your subscription",
                        steps: [
                            "Choose your organization and open Billing.",
                            "Only an organization owner can manage its subscription.",
                            "Review the displayed current plan, subscription status and available upgrade or billing management actions.",
                            "Follow the displayed billing flow to confirm any changes.",
                        ],
                    },
                    {
                        id: "limits-and-existing-agreements",
                        title: "Understand workspace limits",
                        paragraphs: ["Plan allowances cover resources such as team members, customers, leads, estimates, jobs, catalog items and storage. Allowances apply to the organization rather than every individual user.", "Existing paid subscriptions may retain earlier allowances while continuously subscribed. Managed Partner benefits are governed by the applicable agreement. A voluntary plan change or a new subscription may use current limits. A downgrade does not erase existing records; new resources are subject to the resulting allowance.", "Contact TGS if your displayed access differs from your agreement. Commerce order and supplier payments are separate from your Coffeeshop software subscription."],
                    },
                ],
            },
            {
                slug: "whats-new",
                title: "Release notes",
                description: "Coffeeshop release notes for the December 2026 commercial plans update and January 2027 Commerce release.",
                sections: [
                    {
                        id: "january-2027",
                        title: "January 2027: Commerce and product management",
                        paragraphs: ["The Commerce release introduces the Products & Commerce navigation group, a dedicated Commerce overview, storefront and product data, variant pricing, supplier mappings, draft price editing, and scoped product feeds for connected websites.", "The refreshed interface adds spacious product cards, carousel and grid browsing, search, status filters and name sorting. Product feeds expose eligible published product information without granting access to private catalog drafts or other organizations."],
                        links: [
                            { href: "/docs/coffeeshop-crm/commerce", label: "Commerce guide" },
                            { href: "/docs/coffeeshop-crm/website-connections", label: "Website connection guide" },
                        ],
                    },
                    {
                        id: "december-2026",
                        title: "December 2026: Commercial plans",
                        paragraphs: ["The commercial plans update establishes the Free, Starter and Pro plan structure, organization resource allowances, catalog and storage safeguards, and protections for applicable managed Partner and legacy subscription benefits."],
                        links: [{ href: "/docs/coffeeshop-crm/plans-and-billing", label: "Plans and billing guide" }],
                    },
                    {
                        id: "availability",
                        title: "Feature availability",
                        paragraphs: ["Approved storefronts can test payments, digital delivery and configured US physical orders. Eligible verified test purchases appear in My Perks and can earn test points. Financials separates test payments, refunds and fees from actual operating totals. Live checkout and supplier submission remain disabled."],
                    },
                ],
            },
        ],
    },
    {
        slug: "website-manager",
        title: "Website Manager",
        articles: [
            {
                slug: "getting-started",
                title: "Getting started",
                description: "Sign in to see the websites assigned to your account and find the tools for ongoing website care.",
                sections: [
                    {
                        id: "sign-in",
                        title: "Sign in and find your website",
                        paragraphs: [
                            "Open Website Manager and sign in with the email address associated with your account. If you’ve forgotten your password, use the reset option on the sign-in screen.",
                            "If you manage multiple sites, select the website you want to review. If a website you expect to see is missing, contact Third Generation Studios to check your access.",
                        ],
                        links: [{ href: "https://website-manager.thirdgenerationstudios.com", label: "Open Website Manager" }],
                    },
                    {
                        id: "find-recent-work",
                        title: "Find requests and recent work",
                        paragraphs: [
                            "Use the overview to find requests that need your input. In Requests, you can open an existing request or start a new one.",
                            "Use Maintenance to review activity for a month and Website updates to see improvements published to your site, when available.",
                        ],
                    },
                ],
            },
            {
                slug: "maintenance-requests",
                title: "Maintenance requests",
                description: "Ask for a website change, report a problem, or reply to a request that needs your input.",
                sections: [
                    {
                        id: "submit-a-request",
                        title: "Submit a request",
                        steps: [
                            "Open Requests. In New request, select the website the request is about.",
                            "Choose Request a change or Something is broken.",
                            "Enter a short title and describe what you’d like changed or what you observed. Add the affected page URL if it helps.",
                            "Select Submit request and look for the request in the list.",
                        ],
                    },
                    {
                        id: "track-and-reply",
                        title: "Track progress and reply",
                        paragraphs: [
                            "Use the request’s status to see what’s happening. Waiting on client means your input is needed. Open Messages and updates to read the question and reply in the same request.",
                            "If the Screenshot panel offers uploads, attach an image that shows the relevant part of the page. Remove any passwords, customer information, or other sensitive details first.",
                        ],
                    },
                ],
            },
        ],
    },
    {
        slug: "support",
        title: "Support",
        articles: [
            {
                slug: "managed-services",
                title: "Support and managed services",
                description: "Find the right place for product questions, website issues, and requests for ongoing help.",
                sections: [
                    {
                        id: "get-product-help",
                        title: "Get help with a product",
                        paragraphs: ["If you can’t sign in or find a workspace or website you expect to have access to, use the contact page. Include the product name, the screen or step where you got stuck, and the error message if one appeared. Keep passwords and private records out of your message."],
                        links: [{ href: "/contact-us", label: "Contact Third Generation Studios" }],
                    },
                    {
                        id: "ongoing-website-care",
                        title: "Ask about ongoing website care",
                        paragraphs: ["Third Generation Studios offers ongoing website support, including content updates, routine maintenance, and help with site issues. If your site is already set up in Website Manager, use Requests to ask for a change or follow up on existing work."],
                        links: [
                            { href: "/docs/website-manager/maintenance-requests", label: "Read the Maintenance requests guide" },
                            { href: "/website-care", label: "Explore Website Care" },
                        ],
                    },
                ],
            },
        ],
    },
];

export const docsHome = "/docs";

export const docsEntries = [
    { href: docsHome, group: null, article: introduction },
    ...docsGroups.flatMap((group) => group.articles.map((article) => ({
        href: `${docsHome}/${group.slug}/${article.slug}`,
        group,
        article,
    }))),
];

export type DocsEntry = (typeof docsEntries)[number];

export const docsSearchEntries = docsEntries.map(({ article, group, href }) => ({
    href,
    title: article.title,
    group: group?.title ?? "Documentation",
    description: article.description,
    text: [
        article.notice,
        ...article.sections.flatMap(({ title, paragraphs = [], steps = [], links = [] }) => [
            title, ...paragraphs, ...steps, ...links.map(({ label }) => label),
        ]),
    ].join(" "),
}));
