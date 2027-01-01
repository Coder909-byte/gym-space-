# Gravmont website

- `public/` the site. Name, logo and contact email: `BRAND` at the top of `data.js`. What is locked: `ACCESS` at the top of `core.js` ('open', 'free' or 'plus'). Ad prices: `ADS`, later fees for shops, coaches, gyms and brands: `FEES` (free until 1,000 active members; nothing switches itself on), Pro price: `PRO`, advice topics: `TOPICS`, group programs: `PROGS`, all in `core.js`. Colours for light and dark: the variables at the top of `style.css`.
- `server/` the live version: a Cloudflare Worker with a D1 database. The same rules in `core.js` run in the browser preview and on the server.
- `build.mjs` makes `dist/`, the live site: it switches the mode to live and leaves all sample people, gyms and reviews out.
- `test/` checks. `node --test test/core.test.mjs test/cam.test.mjs test/worker.test.mjs test/buddy.test.mjs`. `server.test.mjs` needs `wrangler dev --port 8799` running in `server/`.

## First visit and demo
- `public/first.js` draws what a visitor can try before joining: the dish search, the bar loader and the gym picker (all work without an account), and the look inside the demo.
- `public/quick.js` holds the four quick jobs, the "What do you need?" panel, the Help button on every page, and `MAP`, the one list of features that the More page, the footer and the first page share. Add a new page there.
- The look: Marcellus capitals for headings, Hanken Grotesk for text, one thin outline button, black and white gym photos (food and members' photos keep colour).
- `/demo` is the same site with made-up people, run only in the visitor's browser (`demo.html` and `demo-data.js`, both made by `build.mjs`). It opens as Aarav, starts fresh each day and never touches the server or real members. The sample people stay out of `data.js` and the Worker.
- The four phone pictures (`img/in-*.jpg`) are screenshots of the demo. Take them again if those pages change.

## Putting it online
1. Create a D1 database, put its id in `server/wrangler.toml`, run `server/schema.sql` on it.
2. `node server/seed.mjs` prints what a new site starts with: three sourced news stories and one challenge.
3. `wrangler deploy` from `server/`. It runs the build first. This Worker holds the photos and the timer, so don’t delete it.
4. `cp dist/worker.js dist/public/_worker.js`, then `wrangler pages deploy` from `server/pages/`. This is the main address, https://gravmont.pages.dev . Remove `_worker.js` again before the next Worker deploy.

   Both run the same code on the same database. Deploy both every time. Old links on the first address still open, and visitors move on to the main one.
5. The first team account comes from a one-time link: put the SHA-256 of a random key in `resets` with the email `*owner*`, join on the site, then open `/#owner-<key>`.

## Runs by itself
- A small timer (`Clock`, a Durable Object) wakes every five minutes. It sends training reminders that are due, then the Sunday email in batches.
- Phone notifications need no account. The server makes its own signing key on first use and keeps it in the database.
- Workers AI checks new public posts and gym reviews for adverts, threats and private details, and guesses a dish's calories. It only raises a report or fills in an estimate. The free allowance is 10,000 units a day; one check uses about one.
- The rep counter (`public/cam.js`) runs on the phone. Nothing is sent.

- Photos live in their own free store (`Pics`, a Durable Object), up to 4.7 GB, about 150 KB each. The team desk shows how full it is.
- `/api/many` answers up to 16 reads in one request, because the free plan allows 100,000 requests a day. A new read call goes in `READ` in `app.js`, and in `PUB` or `READS` in `worker.js`.
- Meal photos: `mealPhoto` in `worker.js` sends a small photo to a vision model and returns foods for the member to correct. The photo isn't kept. It returns grams, calories, protein, carbs and fat for each food. Measured cost is about 7 units each, capped at 10 a day per member and 300 a day for the site.
- Stuck lifts, reps and fair weeks are worked out by `Gym.plateau`, `Gym.repsOf` and `Gym.onPlan` in `core.js`, with no AI.
- Today (member home), the daily question, the weekly look-back (`#recap`) and reel codes: `day`, `answerDaily`, `recap` in `core.js`. A link such as `/?r=reel1#finder` is counted on the team desk.
- Support: `#support` is a private chat for members and a form for everyone else. Messages land on the team desk; an admin gets phone and inbox notices after opening the desk once.
- Pro is sold by the month only: `PRO` in `core.js` holds ₹149 and the 7 free days, and a price saved on the team desk wins over it. `freeWeek` gives each account one free week, only while Pro is on sale. `ending` writes to the member three days before Pro or the free week stops; the clock calls it once an hour.

## Usernames

Every member has one (`users.handle`, owners in the `handles` collection). `handle` says if one is free, `setHandle` changes it once in 30 days; old ones stay with the member and keep working as links (`#u-name`). `S.add` is a plain insert, so two people can't get the same one. Members without one are asked for it before any other page (`namePage` in `app.js`).

## Helper, gym buddy and courses
- `public/know.js` holds the notes both AIs answer from, with the source on most health notes (notes with no source hold common practice), plus the emergency rules that answer without AI. Add or correct a note there; the AI follows it.
- `#help` is the free helper. `#buddy` is the Pro coach (`ACCESS.buddy`): it reads the member's own plan, log, weight and food. Team accounts can use it without Pro. The page is a chat for everybody: visitors and members without Pro see an example and the one step that opens it. In the demo it chats about the sample log through `demoSay`, which stores nothing and has its own share (`CAP.demo` units a day, `CAP.demoer` questions a person); without the AI the page answers from the plan and the notes. Both are in `server/buddy.js`; the limits are in `CAP` there.
- Measured in December 2026: about 18 units for a buddy answer and 10 for a helper answer. `CAP` stops both at 7,000 units a day so photos and post checks still work; after that the notes answer without AI. Going past 10,000 units a day needs Cloudflare's paid plan ($5 a month, then $0.011 per 1,000 units); raise `CAP.all` then.
- `test/buddy/` is the buddy's exam: `questions.txt` (154, used to improve it) and `fresh.txt` (60, written before any answer was seen). `node test/buddy/run.mjs prompts out.json` writes the exact prompts for a made-up member, `EXAM=fresh.txt` picks the other file. Run them on the model and mark the answers against the points in the file. December 2026: 122 of 154 before the rewrite; 31 of the 32 misses right after it, and 34 of 34 earlier passes still right. Fresh questions: 54 of 60 before, 55 after. Second pass, 31 December 2026: `hard.txt` (36 hard ones) 32 right, then notes and sums were corrected; new unseen questions after that: `fresh2.txt` 58 of 60 and `fresh3.txt` 58 of 60 (97%). Each file was written before its answers were seen, and is used up once its misses are fixed, so write a new one to measure again. Marked by Claude, not by a coach.
- Sums (plates, lb and kg, one-rep max, protein) are done by `sums` in `server/buddy.js`, because the model gets them wrong. For other questions with numbers, `work` tells the model to write its sums after `WORK:` first; `tidy` shows the member only what follows `ANSWER:`.
- The buddy's daily message is made by rules from the member's plan, with no AI cost. `Clock` sends it. It replaces the plain training reminder.
- `public/courses.js` holds the six free courses. `test/buddy.test.mjs` checks all of this.

## Waiting for an account
Set these on both the `gym-community` Worker and the `gravmont` Pages project as secrets, in the Cloudflare dashboard or with `wrangler secret put`. Never put them in the code.
- Emails (password links, sign-up confirmation, Sunday email): `RESEND_KEY` and `MAIL_FROM`. Optional: `MAIL_DAILY`, the provider's daily limit (100 if left out), and `SITE_URL`.
- Card payments: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and `RAZORPAY_WEBHOOK_SECRET`. The webhook address is `/api/razorpay`, event `order.paid`.
- UPI payments need no key: enter a UPI ID on the team desk. The team matches each reference number with the bank.
- Google Maps photos on gym pages: `GOOGLE_PLACES_KEY`, a Google Cloud key limited to "Places API (New)". It needs a billing account. With an Indian billing account, 7,000 photo views a month are free (checked December 2026), then about $2.10 per 1,000. Without one the free amount can be lower, so check Google's price page and set `GOOGLE_PHOTO_CAP` to match. The server stops at that cap, and never goes above 6,500 a month. Google lets us save only a place's id, so photos load live, with credit, when a gym page opens. No ratings or reviews are asked for. A gym with its own or a member's photo never uses Google.
- Search engines: `build.mjs` tells them not to list the site. Remove the `X-Robots-Tag` line when the name is ready.

## The gym list
`public/gyms/` holds about 21,300 real gyms from Overture Maps (open data that businesses may use), one small file per town, so reading them costs no database work. A gym is copied into the database the first time a member adds something to it. `tools/gyms.py` makes the files from a newer release; ids stay the same. The source has no fees, hours or ratings. Never fill this list from Google Maps: its terms don't allow it.

## Listed prices
`tools/prices.json` holds prices read from gyms' own websites, each with the page and the date. `tools/prices.py` writes them into `public/gyms/`; run it after `gyms.py` too. Add a price only for the branch it was published for, never an estimate, and not from sites whose terms forbid reuse (cult.fit, goldsgym.in and fitnessfirst.net.in do). A fee from a member replaces the listed price. After 90 days the site says the price may be old.

## Healthy places
`public/food.json` lists places whose own name or map category says salad, healthy or similar, from Overture Maps, made by `tools/food.py`. Nobody has checked their food. Google Maps, Zomato and Swiggy open as links; nothing is copied from them.

## Food diary
`public/diary.js` and `public/foods.json`. The food list is built by `python3 -I tools/foods.py` from `tools/dishes.txt` (462 dishes: our own standard recipes, one line each, so to add a dish add a line) and `tools/usda.tsv` (USDA SR Legacy, public domain). A dish that isn't there is estimated once by a text model (`dishGuess`) and kept in `guess`. Barcodes are looked up in Open Food Facts from the member's browser, and need that credit to stay on the credits page. Each day is one record in `food`; goals, saved meals and own foods are in `foodset`.

## Workout log
`public/lift.js`: sets, set types, supersets, rest, plates, routines, history of each lift, calendar, body weight and sizes. The page reads the log once for each workout, so ticking a set doesn't wait for the network. More exercise names go in `MORE` at the top.

## This week in the community
`pulse` in `core.js` keeps one record with this week's counts. Numbers under 5 are hidden. Reset it after testing on the live site: `DELETE FROM docs WHERE c='conf' AND id='pulse'`.

## Find my gym
`#finder`: the visitor writes what they want in any language. Workers AI turns the sentence into a budget, a place and must-haves; rules in `Gym.want` check it and take over when the AI is off. `Gym.pickGyms` then sorts by distance. Only a gym whose fee a member has told us can "fit" a budget; the rest are listed apart as "fee not known yet". The visitor's location stays in the browser.

## Other people's work
Photos are from Unsplash; credits are on the Photo credits page. They show models and brand marks, not members or partners. Maps: Leaflet (BSD) with OpenStreetMap pictures. Its public tile service may be withdrawn from busy commercial sites, so change `TILES` in `app.js` to a paid provider when traffic grows. Pose model: MediaPipe (Apache 2.0). UPI codes: qrcode-generator (MIT). Exercise videos are YouTube embeds by other creators.

## Fees and active members

Shops, coaches, gyms and brands pay nothing until 1,000 members have visited in the last 30 days. The team desk shows that total; it comes from one row per member (`docs`, `c='active'`) holding the last day they visited. Give everyone a month's notice, then collect fees by hand. Site payments (`payStart`) take money for Pro only: buyers pay sellers and coaches directly, because collecting money for others can bring GST duties. Ask an accountant before changing that. Shops and brands register interest on `#sell` and `#advertise`; only the team can place an ad.
