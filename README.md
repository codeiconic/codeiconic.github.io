# code:iconic

Website for the code:iconic women's social club in Chennai. Next.js (App Router) on Vercel.
Events come from a Google Sheet; sign-ups go to two Google Forms. No database.

## Run
```bash
npm install
```
```bash
npm run dev
```
`npm test` checks the sheet parser and form validation.

## Edit content
| What | Where |
|---|---|
| Events | Google Sheet "Events" tab (live in about 5 minutes) |
| Text, links, photos, FAQ, Jaisu's story | `lib/config.js` |
| Event posters | add to `public/images/events/`, put the filename in the sheet, push |

Sheet columns: `title, date, time, venue, price, description, image, link, published, photos` (`published` = `TRUE` to show).

## Deploy (Vercel)
1. vercel.com → Add New → Project → import this repository (Next.js is detected; no settings needed).
2. Project → Settings → Domains → add `codeiconic.co.in`, then enter the DNS records Vercel shows into GoDaddy → DNS.
3. Optional: set `NEXT_PUBLIC_SITE_URL` to the public address if it differs from Vercel's production domain.

Every push to the production branch redeploys.

## Security
Form input is validated on the server, there is a honeypot field, and `next.config.mjs` sets a CSP and related headers.
There is no rate limiting; add Vercel's firewall rule on `/join` and `/events/*` if spam appears.
