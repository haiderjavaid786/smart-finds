# Smart Finds — professional website source

This project includes a responsive product-discovery website, Supabase email/password signup and login, public published-product catalogue, search/category filtering, saved finds for signed-in users, and starter legal pages.

## Important: not deployed yet
This source code is not a live public website until configured and deployed using accounts controlled by the site owner. No traffic, affiliate approval, or income is guaranteed.

## Setup in Supabase
1. Open the `Smart Finds` project.
2. Open SQL Editor → New query.
3. Paste the complete contents of `supabase/schema.sql` and click Run.
4. In Authentication → URL Configuration, configure the site URL after deployment and add its redirect URL.
5. In Project Settings → API, copy the Project URL and publishable/anon key. Never use the service-role key in browser code.

## Run locally
1. Install Node.js 20 or later.
2. Extract this ZIP.
3. Copy `.env.example` to `.env.local`.
4. Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Run `npm install`, then `npm run dev`.
6. Open `http://localhost:3000`.

## Product publishing
The database has a `products` table. Public visitors only see records with `published=true`. Add products from Supabase Table Editor after verifying product details, image rights, and affiliate terms. Add an affiliate URL only after the affiliate account is approved and the link is valid. The starter includes sample editorial placeholders, not actual products.

## Before public launch
- Replace the placeholder contact email and review Privacy/Terms for actual operations and local legal requirements.
- Configure Supabase email confirmation, SMTP, rate limits and CAPTCHA/anti-abuse protections.
- Add a real support contact, cookie/analytics disclosure if applicable, and account deletion process.
- Test signup, email confirmation, login, logout, saving finds, and mobile layouts.
- Add your own products, accurate images, rights-cleared media, prices/availability disclaimers, and required affiliate disclosures.
- Deploy to a hosting provider using an account controlled by the site owner; configure the same environment variables there.

## Security
- Passwords are handled by Supabase Auth.
- Row Level Security limits profile and saved-product records to the signed-in owner.
- The browser uses only the public publishable/anon key. Do not expose the service-role key.
- Admin product management is done through the trusted Supabase dashboard in this starter; there is no public admin panel.


## Cloudflare deployment

The Cloudflare migration uses:
- Cloudflare Workers with the OpenNext adapter for the Next.js application.
- Cloudflare D1 for the product catalogue, Better Auth users/sessions, and saved products.
- Cloudflare Workers AI for the multilingual Smart Finds shopping assistant.
- English, Urdu, Spanish, Russian, Arabic, Hindi, and French interface/chat support.

The migration branch is tested with an isolated preview Worker and preview D1 database. Keep the original Supabase project available as a rollback source until the Cloudflare production cutover is fully verified. The isolated preview Worker is named `smart-finds-preview`. Cloudflare build validation is running against the D1 preview dataset.
