# 🎧💻 Third Generation Studios — Official Platform

Welcome to **Third Generation Studios** — a next-generation creative technology platform combining **web development**, **music production**, and **creator tools**.  
We build digital experiences, develop modern web applications, and produce music content for artists, creators, and brands.

---

## 🌐 Live Platforms

> **Website:** https://thirdgenerationstudios.com  
> _(Currently evolving — full relaunch in progress)_

---

## 🚀 What We Do

Third Generation Studios provides a hybrid ecosystem of creative and technical services:

### **🎶 Music Production & Streaming**

- Music production for artists across genres
- Remixes, original tracks & sound design
- Curated streaming, mixes, and future releases
- AI-assisted music tools (coming soon)

### **💻 Web & App Development**

- Full-stack app development (Next.js, Supabase, React Native, Node.js)
- AI-powered tools and interactive user experiences
- UX/UI design systems for startups & creators
- Custom dashboards, media platforms, and digital products

### **🧠 AI-Driven Creative Tech (In Development)**

- AI text-to-image generation for music & media
- Smart e-reader with highlight-to-image generation
- AI-powered music analytics & social discovery platform

---

## 🏗️ Tech Stack (Current + In-Progress)

| Area     | Tools                                        |
| -------- | -------------------------------------------- |
| Frontend | Next.js, React, Tailwind CSS                 |
| Backend  | Supabase, Node.js, PostgreSQL                |
| Mobile   | React Native                                 |
| AI/ML    | OpenAI, custom prompt & generation pipelines |
| Design   | Figma, Framer, Adobe Suite, FL Studio        |

---

## 📍 Roadmap (2027)

- ✅ Core platform + Dev environment setup
- 🚧 Music streaming mini-platform
- 🚧 AI reader app with text-to-image generation
- 🔥 Creator dashboards & fan engagement tools
- 🎤 Digital releases + Artist collaboration portal

---

## 👤 Creator

Built by **Adrian Henry** & **Sahil Khan**  
Full-stack developers • Music producers • Founder & Co-founder of Third Generation Studios

---

## 🤝 Contact & Social

| Platform  | Link                                    |
| --------- | --------------------------------------- |
| Website   | https://thirdgenerationstudios.com      |
| Email     | *adrianhenry2115@gmail.com*             |
| Instagram | *https://www.instagram.com/adrhenners/* |
| GitHub    | *https://github.com/AdrianHenry15*      |

---

### 📄 License

© 2027 Third Generation Studios. All rights reserved.

## Promo site setup

Use Node 22. Run `npm ci` to install the locked dependencies and `npm run build` to verify the production build.

| Variable                        | Purpose                                                                                             |
| ------------------------------- | --------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`                | Server-only Resend key for the existing contact form.                                               |
| `TGS_CONTACT_FROM`              | Verified sender for contact notifications and confirmations.                                        |
| `TGS_CONTACT_TO`                | TGS inbox for new inquiries.                                                                        |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional GA4 measurement ID. Mark `generate_lead` as a key event after testing a delivered inquiry. |
| `GOOGLE_SITE_VERIFICATION`      | Optional meta verification for a Search Console URL-prefix property.                                |
| `STUDIO_SESSIONS_SPOTIFY_URL`   | Public Spotify playlist URL for Studio Sessions Tryouts.                                            |

Verify the Search Console Domain property through DNS, then submit `https://www.thirdgenerationstudios.com/sitemap.xml` and inspect the homepage, Services, and Eckert Golf case study. The canonical hostname is `www.thirdgenerationstudios.com`.

The contact form uses `POST /api/contact` and Resend. Website Manager is introduced on the Website Care page as coming soon.

### CoffeeShopCRM inquiry integration

Contact inquiries go through the existing validation, privacy consent and Turnstile checks before either delivery channel runs. CoffeeShopCRM receives the name and email, an empty phone field, and notes containing the reference, selected service, optional company and budget, and full project description. The website sends the existing team notification and transactional sender confirmation through Resend.

Keep `TGS_CRM_LEADS_ENABLED` unset or `false` until the founder approves activation. The founder should confirm that the privacy disclosure covers CRM handling, select the intended workspace and enabled lead form, and enable its website connection. Configure these variables in the website's server environment before enabling the flag and carrying out founder-led validation.

| Variable | Purpose |
| --- | --- |
| `TGS_CRM_LEADS_ENABLED` | Only the literal value `true` enables the connector. |
| `TGS_CRM_LEADS_ORIGIN` | Canonical HTTPS origin of the approved CoffeeShopCRM instance, such as `https://crm.example.test`. The route appends `/api/integrations/leads`. |
| `TGS_CRM_LEADS_KEY` | Dedicated server-only website connection bearer key from the selected CRM workspace. |

The browser assigns a random UUID and reuses it on an unchanged retry in the same open form, with fresh Turnstile verification. A changed inquiry, successful submission, or new form session gets a new UUID. CRM deduplicates the same UUID and contents within the destination form. Keep that destination stable across retries. The connector retries once on transport failures, a timeout, an unconfirmed HTTP 200 response, HTTP 408, or a 5xx. Each attempt has a 2.5-second timeout. It skips redirects and leaves 429 responses for operator follow-up. Older form pages without a valid UUID can still submit via email.

| Confirmed outcome | Visitor and operator behavior |
| --- | --- |
| CRM and Resend accept | The site acknowledges the inquiry. Resend acceptance confirms the batch request, with inbox delivery handled separately. |
| Resend accepts, CRM unconfirmed | The site acknowledges the inquiry. Recover from the team inbox after checking CRM for the reference in case the original request committed. |
| CRM accepts, Resend unconfirmed | The site acknowledges the inquiry with a confirmation email warning. Follow up from CRM. |
| Neither channel confirms | The site asks the visitor to retry and keeps the form filled. Both providers can accept a request before a response is lost. |

Monitor `Contact inquiry delivery incomplete.` in website logs while enabled. Use the UUID to match the team email and the CRM notes. For missing configuration or 401 responses, verify the origin, connection and form status, and rotate the website key if needed. For 429 or repeated timeouts, check CRM limits and availability. If a completed email-only inquiry is absent in CRM after checking for its reference, recover it manually from the team inbox. There is no queue or unattended replay. Resend uses a per-inquiry batch idempotency key while the connector is enabled. Provider retention, changes to provider settings, and new browser sessions limit deduplication. The site cannot guarantee exactly-once email delivery.

To roll back, set `TGS_CRM_LEADS_ENABLED=false` in the website server environment and apply it through the normal founder-controlled release process. Disable the CRM website connection if immediate cutoff is needed. Existing records stay available for reconciliation. Submissions on the email-only path use the original batch behavior, so switching the flag during a retry can result in duplicate email.

Run `npm run test:contact` on Node 22.18+ for synthetic route checks. The test suite replaces all Turnstile, CRM, and Resend requests.
