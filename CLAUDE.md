# Japanese Events London (JEL): project brief

Owner: Paul Woods, organiser of Japanese Events London and the London Japanese Language Meetup Group. Paul isn't a developer: explain in plain language, give exact dashboard click paths, and confirm before anything that goes live (pushing deploys).

## What the site is
An events and Japanese–English language exchange site: live Japanese music nights (City Pop, J-Rock, Enka, shamisen, visual-kei) and monthly meetups (second Tuesday, 7pm; from Jan 2027 in the basement of Penderel’s Oak, 283–288 High Holborn, WC1V 7HP; previously Nordic Bar). Bilingual: English at `/` and Japanese at `/ja`, plus a page for each event.

- Current live version: https://japanese-events-london.netlify.app/ (Netlify). A built React/Vite app. **The source code isn't on GitHub**, only the built output is online.
- A custom domain will be attached later (name and registrar to confirm).
- Social links: Meetup (meetup.com/japanese-34), Instagram (@japanese_events_london), Facebook (Japanese-English Meetup London).

## Goals (from Paul, 2026-11-20)
1. Start afresh in this folder as a new project.
2. Bring in the look of paulwoodsbooks.com (C:\Projects\Paulwoodsbooks): especially Paul's custom **Paul Woods Display** font and the outlined lettering style. Paul likes those fonts best, but wants to A/B against the original.
3. A feedback form like paulwoodsbooks.com's (rating 1–10, free-text questions, optional name, opt-in email list, privacy notice, Turnstile, OWASP-minded Worker). The wording will be adapted later.
4. No downloads for now.

## What's in this folder
- `design/original-site/`: snapshot of the current Netlify site (captured 2026-11-20)
  - `site/`: all pages (EN + JA, 5 events each), CSS, JS, images, logo
  - `original-text.md`: all visible text, EN and JA, page by page
  - `fonts/`: the original fonts, Dela Gothic One (headings) and Zen Kaku Gothic New (body), full Japanese versions, OFL licence
  - `screenshots/`: full-page captures of home (EN, JA) and an event page
- `design/fonts/paul-woods-display/`: Paul Woods Display source images, TTF and build tool
- `design/paulwoodsbooks-palette.html`: colour palettes from the Japan Colouring Book cover
- `starter-from-paulwoodsbooks/`: reusable code **for reference, not wired up yet**: global.css, Base.astro, feedback/privacy/404 pages, worker/index.ts (feedback endpoint), wrangler.jsonc, _headers, woff2 font.

## Important technical notes
- **Paul Woods Display has Latin characters only (A–Z, a–z, 0–9, punctuation). It has no Japanese.** In font stacks, put a Japanese font after it (e.g. `'Paul Woods Display', 'Dela Gothic One', …`) so Japanese text falls back automatically character by character.
- The feedback Worker in the starter kit has paulwoodsbooks-specific values (SITE_HOSTS, SEND_FROM, Turnstile site key, email). These must be changed for JEL. Turnstile needs a new widget and secret for this site.
- The starter kit's Worker and wrangler.jsonc are Cloudflare-specific. On Netlify, use a Netlify Function (netlify/functions/) and `netlify.toml`. `public/_headers` works on Netlify as is (the CSP must then allow Netlify's own scripts if Netlify features add any). Netlify CLI (`netlify login`, then `netlify link`) lets Claude check deploys and set environment variables.

## Decided (2026-11-20)
- **Hosting: Netlify.** Paul already has a Netlify account and the existing site there.
- **Address: https://japanese-events-london.netlify.app/** for now. A custom domain comes later.
- **Code: GitHub repo `PaulWoodhead/jellondon`.** It exists and is empty, and git on this PC already has access. Connect it to the existing Netlify site, so each push deploys. Replacing the current drag-and-drop/built version is expected.
- **Framework: Astro**, rebuilt from the saved text and images in design/original-site/.

### Feedback form (event feedback)
Fields:
1. **Which event?** Dropdown built from the event list, plus "Other". Pre-select it when the form is opened from an event page.
2. **Rate the event:** 1–10 (required)
3. **What did you enjoy?** (optional)
4. **What didn't you like?** (optional)
5. **What are your thoughts on the venue?** (optional)
6. **Would you like to subscribe to the mailing list?** Yes/No, nothing pre-selected (UK GDPR/PECR opt-in). The email box is always shown, typing in it selects Yes, and choosing No clears it.
7. Optional name, honeypot, Turnstile, privacy notice. The wording will be adapted later.

Sending options on Netlify (to decide at the start of the build):
- **A. Netlify Forms.** Simplest: built in, with spam filtering and email notifications to Paul. But submissions are **stored in the Netlify dashboard**, so the privacy notice must say so ("kept by our host Netlify and deleted after review").
- **B. Netlify Function + Turnstile + email service (e.g. Resend).** Same approach as paulwoodsbooks: nothing stored. Needs a Resend account, a verified sending domain (or Resend's test sender at first) and an API key as a Netlify environment variable. The validation and cleaning code can be ported from starter-from-paulwoodsbooks/worker/index.ts.

### Decided at build start (2026-11-20)
- **Feedback sending: A, Netlify Forms.** The privacy notice must say that submissions are kept by Netlify and deleted after review. We can move to B later.
- **"Join us" / "Get event updates": an email sign-up form** on the site, also sent through Netlify Forms. Opt-in only, with a privacy notice.
- **Colours: blend JEL's red/white/black with the paulwoodsbooks palette** (design/paulwoodsbooks-palette.html).
- **Git: the repo holds the new Astro source only.** Don't push the old built site; it's kept in design/original-site/ for reference.

- **Look (Paul's feedback 2026-11-20):** keep JEL's red and black elements, on the warmer paulwoodsbooks cream backgrounds, with its chunky borders and buttons.

## Build status (updated 2026-11-21)
- Astro site built in `src/`. Events live in `src/data/events.ts` (an event becomes "past" automatically at the next rebuild after its date; `image` is optional and shows a red JEL placeholder until a poster is added). All other text (EN + JA) lives in `src/data/ui.ts`. Pages: home, 7 event pages, feedback, thanks (each EN + JA), privacy (EN only for now), 404.
- Charity night (6 Dec 2026, Dublin Castle, organised by friends Stand with Kumamoto, WeGotTickets): first friends' event. `meetupUrl` is now optional (no Meetup line/RSVP button when left out); new optional `badge` (e.g. "Charity event" tag) and `wideImage` (landscape poster shown whole on cards).
- Upcoming events: Christmas Party (8 Dec 2026, Hope and Anchor, Eventbrite tickets; poster added, line-up Eldergarden, Squirrel’s Law, Jero +ー, Scramble Gut) and the monthly meetup (12 Jan 2027, Penderel's Oak).
- Monthly meetup box on the home page shows the next dates as calendar tiles from `meetupDates` in `src/data/events.ts` (currently 12 Jan, 9 Feb, 9 Mar 2027; past dates drop off at rebuild; add new ones there). The "Get the next date by email" button was removed.
- Home page Links section ("Friends and favourites", `#links`, also in the top menu): @japanese_meets_london and @londonjapaneseevents (Instagram), JPU Records, Cakes with Faces (shop + YouTube), Best-Japanese (site + Instagram; logo is the mascot cropped from their wide logo, full version in design/). Logos in `public/img/`; the Instagram ones were cropped from Paul's screenshots (Instagram can't be fetched without logging in).
- Top bar "Join us" button goes to the Meetup group for now (Paul will change it later). Menu item "Get involved" was renamed "New to Events?" (JA はじめての方へ).
- Text uses curly apostrophes (’) everywhere visible; straight ones only in `mapsQuery`.
- Hero art (agreed 2026-11-21): red "sun" circle (340px) with soft white rings, JEL logo clipped to its own ring (no extra border), Paul's "ポールの日英 Meetup" name tag overlapping top left (links to Meetup), "Open to all" badge bottom left. The name tag (`public/img/meetup-name-tag.png`, transparent, from Paul's OneDrive "Meetup logo enhanced.png") is also in the Monthly Meetup box. Standalone export of the circle logo: `design/brand/jel-circle-logo.png` (600px; source JEL logo is only 192px).
- Home page hero (agreed with Paul step by step): "Japanese Events London" on one line as the h1 (red outline, "London" black fill), then the "Enjoy Japan in London" banner with equal space above and below, then "Gigs, culture / & make new friends." (black outline, smaller, two lines matching the intro width), then a 3-paragraph intro (ようこそ, the community, live music/theatre/dance, 18+ and a mix of ages). Top bar: JEL logo plus a red Home button styled like "Join us".
- Forms (all Netlify Forms, `data-netlify="true"`): `venue-feedback` (at /feedback/, Paul's anonymous meetup/venue survey, replaced the old event `feedback` form on 2026-11-21; option values sent in English for both languages), `updates` (mailing list), `contact`. Tick-box groups are joined into one "a, b" value when sent. Sent by fetch in `src/scripts/forms.ts`. In `npm run dev` they only pretend to send.
- No Turnstile: Netlify Forms can't check it. Spam protection is a honeypot (`bot-field`) plus Netlify's built-in spam filter.
- **Git and Netlify (2026-11-21):** code is pushed to the private repo `PaulWoodhead/jellondon` (branch main). **But the Netlify site is NOT yet connected to that GitHub repo:** it still builds from a Netlify-hosted git copy (made by Netlify's AI builder; one manual "Pull from GitHub" on 21 Nov 00:47), so pushes don't deploy. Paul has a GitHub auth issue to fix first (2026-11-21), so **manual deploys for now**; he made the repo **public temporarily** (no secrets in it, checked; it does contain a paulwoodsbooks contact email in starter-from-paulwoodsbooks/ and the commit author email). Paul has been given the steps to relink it (Project configuration → Build & deploy → Continuous deployment → Manage repository → Link to a different repository → GitHub → PaulWoodhead/jellondon, main). Until then, deploy with `npm run build` then `netlify deploy --prod --dir dist`. Netlify CLI is installed, logged in and linked (site id 87c66c35-201c-460b-ad2a-7b51a6a874e7). **Always confirm with Paul before a push or deploy that changes the live site.**
- `OVERVIEW.md` (2026-11-21): plain-language guide to the site, languages, folders and processes for Paul. Keep it up to date when the structure or deploy process changes.
- Live as of 2026-11-21: manual deploy of the latest commit (SEO work: FAQ, structured data, sitemap; guide page removed). Netlify Forms has `venue-feedback`, `updates`, `contact`; Paul deleted the old site's forms (`feedback`, `event-rsvp`, `mailing-list`) on 2026-11-21.
- **Next session:** check the live deploy; check the forms end to end (form detection on under Project configuration → Forms, email notifications for submissions, a test submission of each form); then have Paul review the feedback and privacy wording. The Japanese About section (title and paragraphs) hasn't been updated to match Paul's English changes of 2026-11-21.

- **Fonts (decided 2026-11-20): Paul Woods Display with the outlined lettering for headings, buttons and labels.** Japanese characters in display text (headings, banner, top bar, buttons, labels) use **Noto Sans JP** (700/900) with `font-feature-settings: 'palt'` for even kana/kanji spacing (2026-11-26, Paul's request: Dela Gothic One was too dense). Zen Kaku Gothic New has no palt, so it's only for body text. Dela Gothic One is the last fallback. Body text: Nunito, with Zen Kaku Gothic New for Japanese. The A/B switcher and the "original" style have been removed.

- 2026-11-26 session (all live): Mar 2027 meetup event and date tile removed; "Get tickets" tag-button at the top of ticketed upcoming event pages; JA banner words are conversation topics (日本語, 英語, …, Cheers! / 乾杯!); JA hero banner "Enjoy Life in London · ロンドン生活を楽しもう"; tighter home spacing (#events, #join, #about, #faq); FAQ "elsewhere in the UK" removed, beginners and meetup questions reworded. Instagram "new website" post designs (3 options, 1080×1350) in `design/instagram/` (HTML sources, rendered with headless Chrome).

- 2026-12-03: social links as round logos with short labels (JEL, JapaneseMeetup, Facebook, Meetup) via `src/components/SocialIcons.astro`, list in `socials` in `src/data/events.ts` (adds Instagram @JapaneseMeetupLondon). Shown at the top of the Links section, in the "Come and join us" box and the footer (the last two use `socials--compact`: tighter, "Japanese Meetup" on two lines). Rows are equal-width columns, first circle aligned with the text margin. Home order: About, FAQ (close under About), Links.

- 2026-12-06: Paul's book "Japan Colouring Book for Adults" is the 3rd card in the Links section (EN + JA, `s.links.items` in `ui.ts`): cover `public/img/japan-colouring-book.jpg` (300px, from Paulwoodsbooks), main button Amazon UK (https://www.amazon.co.uk/dp/B0HSM2637K), second button paulwoodsbooks.com/books/book-1/. Link items can now have `logoCover`/`logoAlt` (portrait cover) and `primary: true` buttons (solid; black on the red 3rd card).

- 2026-12-08: Christmas Party sold out. New optional `soldOut: true` on an event (src/data/events.ts): red "Sold out"/完売 tag on the event page, hides Get tickets and RSVP buttons, shows a sold-out message, SEO availability SoldOut, and a tilted red "SOLD OUT" banner with green CSS tinsel over the poster on home-page event cards (`.sold-out-banner` in global.css; only while upcoming). Poster swapped to `public/img/christmas-party-2026-sold-out.jpg`. Also: a red notice bar with tinsel at the top of every page for upcoming soldOut events (Base.astro, `.notice-bar`; `src/scripts/notice.ts` hides it after the event date, London time, without a rebuild). Descriptions support `**bold**` (plainText() strips it for meta/SEO).

- 2026-12-16 (**built locally, NOT yet committed, pushed or deployed; Paul is testing it first**): Christmas and New Year touches, matching paulwoodsbooks.com. `public/christmas.js` puts a class on `<html>` by the visitor's local date, so the changeovers need no rebuild or deploy:
  - `christmas` until the end of 31 Dec 2026: lights under the header, Santa hat on the JEL logo, snow and a "Merry Christmas!" tag in the hero, Santa and holly on the "Open to all" cards (`#join`), bells on the mailing list form, snowy tree scene above the footer, footer greeting.
  - `new-year` from 1 to 7 Jan 2027: only a "Happy New Year!" tag in the hero and a footer greeting. From 8 Jan the site is back to normal.
  - Preview New Year early: add `#new-year` to the address and refresh.
  - Look: `src/styles/christmas.css`. Pictures: `public/christmas/`. Greetings (EN + JA): `season` in `src/data/ui.ts`. The Japanese wording was written by Claude, so Paul should check it.
  - To release: commit, git push, `npm run build`, then `netlify deploy --prod --dir dist` (git push and deploy as separate commands), then check the live site and update this note.

## Decisions still to make
- (None open.)

## SEO (2026-11-21)
- Keyword titles/descriptions (EN + JA, JA targets 日本人 交流会 ロンドン / ワーホリ / 留学 / 駐在). Event page <title> adds "Japanese gig/meetup in London (date)".
- JSON-LD in `src/data/seo.ts`: Organization + WebSite + FAQPage on home; MusicEvent/SocialEvent per event page (times parsed from `time.en`, UK offset auto); Base.astro takes `jsonLd`, `hasAlt` (false = one language only), `noindex`.
- Home FAQ section (`#faq`, text in `ui.ts` faq). A "Japan in London" guide page was added then removed at Paul's request (too much for now); it's parked in `design/future/japan-in-london/` with steps to restore it. `sitemap.xml` (src/pages/sitemap.xml.ts) + `public/robots.txt`. Default share image: `/img/jel-circle-logo.png`.
- The Feb 2027 meetup has its own event entry (Mar 2027 entry removed at Paul’s request, 2026-11-26) (meetupUrl = group events page until Paul has the Meetup links). Keep adding an event entry per meetup date.
- FAQ heading is just "FAQ" (JA よくある質問), boxes slim and tight under the heading (Paul, 2026-11-21).
- Search Console how-to for Paul: Downloads\host search update.docx (Option A: Domain property, TXT record at Fasthosts; Option B: URL prefix + HTML meta tag that Paul pastes to Claude to add to Base.astro).
- Still to do (Paul): Google Search Console (verify via HTML file or Fasthosts TXT; submit sitemap), Bing Webmaster Tools, site link on Meetup/Instagram/Facebook/Eventbrite, event listings and backlinks.

## Domains (set up 2026-11-21)
- **Main address: https://japaneseeventslondon.com** (no www; Paul's choice). Aliases in Netlify: jelevents.com, www.jelevents.com (www.japaneseeventslondon.com is automatic). All registered at Fasthosts, DNS stays at Fasthosts (nameservers ns1–3.livedns.co.uk): A @ → 75.2.60.5, CNAME www → japanese-events-london.netlify.app, on both domains. No email (MX) on either domain.
- Free Let’s Encrypt certificate from Netlify covers all four names, renews automatically. Don't buy SSL from Fasthosts.
- `site` in astro.config.mjs is https://japaneseeventslondon.com. netlify.toml 301-redirects jelevents.com, www.jelevents.com and the .netlify.app address to it.
- Guide for Paul: Downloads\JEL-domains-and-certificates.docx.
