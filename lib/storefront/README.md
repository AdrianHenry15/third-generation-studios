# Coffeeshop storefront adapter

The same adapter is vendored in each participating website so independent deployments can use their existing lockfiles. Keep the shared files identical across websites. The browser calls the same-origin checkout handler. Only server code reads tokens.

Configure `COFFEESHOP_ORIGIN`, `COFFEESHOP_READ_KEY` (the scoped `commerce_read_…` token), and optionally `COFFEESHOP_CHECKOUT_KEY` (the distinct scoped `commerce_test_…` token). Set `COFFEESHOP_TEST_CHECKOUT_ENABLED=true` only for an authorized test environment. The prior merchandise feeds’ COFFEESHOP_COMMERCE_ORIGIN and COFFEESHOP_COMMERCE_READ_KEY remain valid aliases. Anjin’s existing `ANJIN_COMMERCE_ORIGIN` and `ANJIN_COMMERCE_READ_KEY` remain valid aliases.

The server accepts products only from the site's configured storefront slug and brand. Stripe returns to `/storefront-checkout/success` and `/storefront-checkout/cancel`. Register these URLs with Coffeeshop when provisioning the checkout credential. The success page does not verify payment. Use Coffeeshop order reconciliation for confirmation.

Keep tokens out of browser bundles, repository history and logs. A missing credential leaves test checkout unavailable. See the Coffeeshop commercial platform runbook for server credentials, Stripe webhooks, shipping and tax setup.
