# PakSpark
**Ideas into Circuits. Circuits into Reality.**

PakSpark is a South Asia-focused electronics projects, components and custom engineering storefront.

## Current build
- Responsive project catalogue with category filters and project detail briefs.
- Component catalogue with search, category filters, sorting and browser-local cart.
- Custom project enquiry form with locally generated reference IDs.
- Ohm's Law, LED resistor and voltage divider calculators.
- Student/university programme messaging and FAQ.
- Automatic GitHub Pages deployment workflow.

## Demo limitations — read before launch
This is a **static storefront demonstration**, not a production e-commerce backend. Cart and enquiry records are stored only in the visitor's browser localStorage. They are not shared with an administrator and can be cleared by the visitor. Checkout is simulated; no payment is collected. The demo admin view is informational only and is not secured authentication.

Visible component prices and images are illustrative, not verified live stock or supplier offers. Project listings do not claim unpublished circuit diagrams, firmware, CAD files or demonstration videos exist. University names are prospective targets, not confirmed partners.

## GitHub Pages
1. Open repository Settings → Pages.
2. Set Build and deployment → Source: GitHub Actions.
3. Push to main; the workflow in .github/workflows/deploy.yml publishes the static site.
4. Expected URL: https://Ammaribrahimbinumar.github.io/paksparks/ after Pages is enabled and the workflow succeeds.

## Production backend architecture
Recommended: GitHub Pages for the public static frontend + Supabase for Postgres, Auth, private Storage and Row Level Security. Sensitive actions must run in Supabase Edge Functions or another trusted server-side service.

1. Create a Supabase project and apply supabase/schema.sql.
2. Configure Auth email verification and create the first administrator using a trusted bootstrap process.
3. Create private Storage buckets for request attachments and private order/quotation documents.
4. Add only the Supabase project URL and anon/publishable key to the public frontend; never expose a service-role key.
5. Implement Edge Functions for request intake, uploads, quotation generation and acceptance, order conversion, stock reservation, email notifications and payment webhooks.
6. Configure email delivery and a payment provider only after merchant onboarding and testing.

The schema is a starter foundation, not a complete audited backend. Test all RLS policies and add rate limiting, CAPTCHA, validation and private Storage policies before accepting customer information. No secrets are committed here.

## Admin account
There is no production admin login in the static demo. Create the first admin only after Supabase Auth and the trusted admin bootstrap function are deployed. Never commit a default password or service key.

## Pricing and international delivery
The current demo displays PKR sample prices only. Currency conversion, country-specific price lists, taxes, shipping and inventory need verified suppliers, carrier data and server-managed settings.