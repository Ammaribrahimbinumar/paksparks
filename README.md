# PakSpark
**Ideas into Circuits. Circuits into Reality.**

PakSpark is a South Asia-focused electronics project library, component catalogue and custom engineering enquiry service.

## What is in the repository
- Responsive storefront with project categories, component search, sorting and a browser-local build list.
- Project briefs and development support spanning electronics, embedded systems, IoT, automation, robotics, renewable energy, audio, PCB design and multidisciplinary final-year university prototypes.
- Engineering calculators: Ohm's law, LED resistor and voltage divider.
- Custom project enquiry form.
- Cyberpunk-inspired graphite / electric cyan / ultraviolet visual system.
- Currency selector for PKR, USD, GBP, EUR, AED, INR, BDT, LKR and NPR, with indicative live conversion from PKR.
- Product imagery for development boards, sensors, modules, prototyping materials and engineering components.
- Separate administrator workspace at `/admin.html`.
- Supabase starter schema, authenticated admin dashboard and server-side enquiry intake function.
- GitHub Actions deployment to GitHub Pages.

## Admin workspace setup (required before real use)
The admin page uses Supabase Auth and does not contain a shared demo password.

1. Create a Supabase project.
2. In the Supabase SQL Editor, run these files in order: `supabase/schema.sql`, `supabase/catalogue-seed.sql`, `supabase/projects-seed.sql`, then `supabase/checkout.sql`. Also run `supabase/storage-setup.sql` to create the public catalogue image bucket and admin-only upload policies.
3. Create your administrator user in Supabase Authentication.
4. Copy the user's Auth UID and run `supabase/admin-bootstrap.sql` after replacing its placeholder UUID.
5. For GitHub Pages, open repository Settings → Secrets and variables → Actions → Variables. Add `SUPABASE_URL` and `SUPABASE_ANON_KEY`. The deployment workflow injects these public client settings at build time. For local testing, set the same values in `supabase-config.js`.
6. Install the Supabase CLI, log in and link this project. Deploy both Edge Functions:
   ```sh
   supabase functions deploy submit-request --no-verify-jwt
   supabase functions deploy create-order --no-verify-jwt
   ```
   The functions use the server-side `SUPABASE_SERVICE_ROLE_KEY`. Never put that key in frontend code or GitHub Pages.
7. Open `/admin.html`, sign in and verify the dashboard.

### Admin capabilities
- Supabase email/password authentication and admin-membership checks.
- Enquiry queue, status updates and overview metrics.
- Product/project creation with image uploads to Supabase Storage, listing visibility controls and stock visibility.
- Customer order list and fulfilment-status updates.
- Server-side guest checkout with stock validation and atomic stock decrement.

Existing catalogue record editing, quotation/PDF generation, customer accounts, online card payments, payment webhooks, courier integrations and shipment tracking are not implemented. Checkout creates manual-payment orders only; no payment is collected online.

## Enquiry intake
When `supabase-config.js` is configured, the storefront posts enquiries to the `submit-request` Edge Function. The function validates required fields and inserts a request server-side. Without configuration, the form remains in clearly labelled local demo mode and records are not visible in the admin dashboard.

Before public launch, add durable rate limiting (for example a CAPTCHA plus an IP-based rate limiter), abuse monitoring, email notifications, privacy/retention rules and a tested support process. The sample function includes basic validation and a honeypot but is not a complete anti-abuse system.

## GitHub Pages
Repository Settings → Pages → Build and deployment → Source: **GitHub Actions**. Push to `main`; the workflow publishes the static site.

Public URL: https://ammaribrahimbinumar.github.io/paksparks/

## Important production limitations
This is not yet a complete e-commerce platform:
- Checkout creates an order only after the database migrations and `create-order` Edge Function are deployed. It is manual-payment only: no online payment is collected.
- Catalogue seed data and displayed prices are illustrative; verify stock, supplier prices, taxes and delivery before accepting payment. Currency conversion is indicative and depends on an external exchange-rate feed; final quotations should always be issued in the agreed transaction currency. Product photos are sourced from external supplier/listing pages and should be replaced with owned or licensed images before commercial launch.
- File attachments are not enabled.
- Quote generation, customer portal, stock reservation, shipment tracking and payment webhooks need implementation and testing.
- University names on the storefront are prospective programme targets, not confirmed partners.
- Apply and test all SQL policies in a staging project before using real customer data. Never commit service-role keys, passwords or private customer records.
