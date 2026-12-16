# PakSpark
**Ideas into Circuits. Circuits into Reality.**

PakSpark is a South Asia-focused electronics project library, component catalogue and custom engineering enquiry service.

## What is in the repository
- Responsive storefront with project categories, component search, sorting and a browser-local build list.
- Student-scale project briefs: RC cars, solar-powered models, beginner circuits, Arduino games and compact audio builds. Complex robot arms and autonomous robot projects are intentionally excluded from the student library.
- Engineering calculators: Ohm's law, LED resistor and voltage divider.
- Custom project enquiry form.
- Cyberpunk-inspired graphite / electric cyan / ultraviolet visual system.
- Currency selector for PKR, USD, GBP, EUR, AED, INR, BDT, LKR and NPR, with indicative live conversion from PKR.
- Product-specific photographs for common hobby components and RC car parts.
- Separate administrator workspace at `/admin.html`.
- Supabase starter schema, authenticated admin dashboard and server-side enquiry intake function.
- GitHub Actions deployment to GitHub Pages.

## Admin workspace setup (required before real use)
The admin page is a real Supabase Auth client, not a hard-coded demo password. It will not accept a login until the backend is configured.

1. Create a Supabase project.
2. Open the SQL Editor and run these files in order: `supabase/schema.sql`, `supabase/catalogue-seed.sql`, `supabase/projects-seed.sql`, then `supabase/checkout.sql`.
3. Create your own user in Supabase Authentication (invite or sign up using your verified business email).
4. Copy that user's Auth UID. Run `supabase/admin-bootstrap.sql` after replacing the placeholder UUID. This grants the first admin role. Keep this step private and never expose service credentials.
5. Set the project URL and anon/publishable key in `supabase-config.js` for local testing. For GitHub Pages, open repository Settings → Secrets and variables → Actions → Variables and add `SUPABASE_URL` and `SUPABASE_ANON_KEY`; the deployment workflow writes the public client config at build time. The anon key is public by design; RLS protects database access.
6. Deploy the enquiry Edge Function:
   ```sh
   supabase functions deploy submit-request --no-verify-jwt
   ```
   The function uses the project's server-side `SUPABASE_SERVICE_ROLE_KEY` environment variable; do not place it in any frontend file.
7. Deploy both Edge Functions: `supabase functions deploy submit-request --no-verify-jwt` and `supabase functions deploy create-order --no-verify-jwt`.\n8. Open `/admin.html`, sign in and confirm the dashboard loads.

### Admin capabilities currently implemented
- Supabase email/password sign-in and admin-membership check.
- Overview metrics and recent enquiry queue.
- Update enquiry workflow status.\n- View customer orders and update fulfilment status.\n- Create transactional guest orders through a server-side function; stock is validated and decremented atomically.
- View project and component catalogue records.
- Publish/unpublish projects and activate/deactivate components.
- Refresh live data from Supabase.

Editing existing catalogue records, quote builder/PDF generation and customer accounts are not yet implemented. Admin can add records and change listing visibility. Customer accounts, online card payments, payment webhooks, courier integrations and shipment tracking are not implemented. Checkout currently creates a manual-payment order request only.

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
