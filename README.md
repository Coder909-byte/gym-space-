# Gym community website

- `public/` the site. Name and logo: `BRAND` at the top of `data.js`. What is locked: `ACCESS` at the top of `core.js` ('open', 'free' or 'plus'). Ad prices: `ADS`, Pro price: `PRO`, advice topics: `TOPICS`, in the same file. Group programs: `PROGS` in the same file, and the team can add more from the team desk. Pro is a sample until a payment provider is added; the live version refuses to start it.
- `server/` the live version: a Cloudflare Worker with a D1 database. The same rules in `core.js` run in both.
- `test/` checks. `node --test test/core.test.mjs`; `server.test.mjs` needs `wrangler dev --port 8799` running.

## Going live (needs the owner's go-ahead)
1. Create a D1 database, put its id in `server/wrangler.toml`, run `server/schema.sql` on it.
2. In `public/index.html` change `gym-mode` from `preview` to `live`. Live starts empty: no sample people, gyms or reviews.
3. `wrangler deploy` from `server/`.
4. Sign up, then give your own account the first team role with a D1 command.
5. Password reset emails and the newsletter need an email provider: set `RESEND_KEY` and `MAIL_FROM`.
6. Taking money for ads, coaching and the shop needs a payment provider. Not built yet; orders and ads are recorded but nothing is charged.

Photos are from Unsplash (free for commercial use); credits are on the Photo credits page. They show models and brand marks, not members or partners. Replace the home page ones with photos from real gyms when possible.
