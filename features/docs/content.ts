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
    description: "Find out how to get started with Coffeeshop CRM, request changes in Website Manager, or get help with your website.",
    sections: [
        {
            id: "coffeeshop-crm",
            title: "Coffeeshop CRM",
            paragraphs: ["Use a shared workspace to keep track of leads and customers. Coffeeshop brings customer records, operations, and product catalogs into one workspace. The getting started guide explains how to create an account."],
            links: [{ href: "/docs/coffeeshop-crm/getting-started", label: "Get started with Coffeeshop CRM" }],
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
                description: "Organize products and services with templates, catalog items, and publication controls.",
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
                        links: [{ href: "/docs/coffeeshop-crm/working-drafts", label: "Prepare changes to an already-published item" }],
                    },
                ],
            },
            {
                slug: "working-drafts",
                title: "Working drafts",
                description: "Prepare changes to a published catalog item while its current version stays live.",
                notice: "Working drafts are a beta workflow and availability may vary. Follow these steps if your workspace shows Edit product on a published catalog item.",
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
