# Gym community website

- `public/` the site. Name, logo and contact email: `BRAND` at the top of `data.js`. What is locked: `ACCESS` at the top of `core.js` ('open', 'free' or 'plus'). Ad prices: `ADS`, Pro price: `PRO`, advice topics: `TOPICS`, group programs: `PROGS`, all in `core.js`. Colours for light and dark: the variables at the top of `style.css`.
- `server/` the live version: a Cloudflare Worker with a D1 database. The same rules in `core.js` run in the browser preview and on the server.
- `build.mjs` makes `dist/`, the live site: it switches the mode to live and leaves all sample people, gyms and reviews out.
- `test/` checks. `node --test test/core.test.mjs`. `server.test.mjs` needs `wrangler dev --port 8799` running in `server/`.

## Putting it online
1. Create a D1 database, put its id in `server/wrangler.toml`, run `server/schema.sql` on it.
2. `node server/seed.mjs` prints what a new site starts with: three sourced news stories and one challenge.
3. `wrangler deploy` from `server/`. It runs the build first.
4. The first team account comes from a one-time link: put the SHA-256 of a random key in `resets` with the email `*owner*`, join on the site, then open `/#owner-<key>`.

## Not switched on
- Emails (password links, newsletter): set the secrets `RESEND_KEY` and `MAIL_FROM`. Until then the team desk makes password links by hand.
- Payments: orders, ads and coaching are recorded, but nothing is charged. Pro can't be bought.
- Search engines: `build.mjs` tells them not to list the site. Remove the `X-Robots-Tag` line when the name is ready.

Photos are from Unsplash; credits are on the Photo credits page. They show models and brand marks, not members or partners.
