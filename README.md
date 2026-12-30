# Gym community website

- `public/` the site. Name, logo and contact email: `BRAND` at the top of `data.js`. What is locked: `ACCESS` at the top of `core.js` ('open', 'free' or 'plus'). Ad prices: `ADS`, Pro price: `PRO`, advice topics: `TOPICS`, group programs: `PROGS`, all in `core.js`. Colours for light and dark: the variables at the top of `style.css`.
- `server/` the live version: a Cloudflare Worker with a D1 database. The same rules in `core.js` run in the browser preview and on the server.
- `build.mjs` makes `dist/`, the live site: it switches the mode to live and leaves all sample people, gyms and reviews out.
- `test/` checks. `node --test test/core.test.mjs test/cam.test.mjs test/worker.test.mjs`. `server.test.mjs` needs `wrangler dev --port 8799` running in `server/`.

## Putting it online
1. Create a D1 database, put its id in `server/wrangler.toml`, run `server/schema.sql` on it.
2. `node server/seed.mjs` prints what a new site starts with: three sourced news stories and one challenge.
3. `wrangler deploy` from `server/`. It runs the build first.
4. The first team account comes from a one-time link: put the SHA-256 of a random key in `resets` with the email `*owner*`, join on the site, then open `/#owner-<key>`.

## Runs by itself
- A small timer (`Clock`, a Durable Object) wakes every five minutes. It sends training reminders that are due, then the Sunday email in batches.
- Phone notifications need no account. The server makes its own signing key on first use and keeps it in the database.
- Workers AI checks new public posts and gym reviews for adverts, threats and private details, and guesses a dish's calories. It only raises a report or fills in an estimate. The free allowance is 10,000 units a day; one check uses about one.
- The rep counter (`public/cam.js`) runs on the phone. Nothing is sent.

## Waiting for an account
Set these on the Worker as secrets, in the Cloudflare dashboard or with `wrangler secret put`. Never put them in the code.
- Emails (password links, sign-up confirmation, Sunday email): `RESEND_KEY` and `MAIL_FROM`. Optional: `MAIL_DAILY`, the provider's daily limit (100 if left out), and `SITE_URL`.
- Card payments: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and `RAZORPAY_WEBHOOK_SECRET`. The webhook address is `/api/razorpay`, event `order.paid`.
- UPI payments need no key: enter a UPI ID on the team desk. The team matches each reference number with the bank.
- Search engines: `build.mjs` tells them not to list the site. Remove the `X-Robots-Tag` line when the name is ready.

## The gym list
`public/gyms/` holds about 21,300 real gyms from Overture Maps (open data that businesses may use), one small file per town, so reading them costs no database work. A gym is copied into the database the first time a member adds something to it. `tools/gyms.py` makes the files from a newer release; ids stay the same. The source has no fees, hours or ratings, so none are shown. Never fill this list from Google Maps: its terms don't allow it.

## Other people's work
Photos are from Unsplash; credits are on the Photo credits page. They show models and brand marks, not members or partners. Maps: Leaflet (BSD) with OpenStreetMap pictures. Its public tile service may be withdrawn from busy commercial sites, so change `TILES` in `app.js` to a paid provider when traffic grows. Pose model: MediaPipe (Apache 2.0). UPI codes: qrcode-generator (MIT). Exercise videos are YouTube embeds by other creators.
