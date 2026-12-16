# Japanese Events London website: overview

This note explains what the website is made of, the computer languages it uses, and how a change goes from this PC to the live site. It's written for Paul, with some technical detail for anyone helping in future.

Live site: https://japaneseeventslondon.com/ (also jelevents.com, and the original https://japanese-events-london.netlify.app/)

---

## 1. What's on the site

| Page | English | Japanese | What it does |
|---|---|---|---|
| Home | `/` | `/ja/` | Hero, upcoming events, monthly meetup with the next dates, FAQ, "New to Events?", About Paul, Links ("Friends and favourites"), recent nights, mailing list sign-up, contact form |
| Event pages | `/events/<name>/` | `/ja/events/<name>/` | One page per event: poster, date, venue, map link, line-up, tickets and Meetup RSVP |
| Venue feedback | `/feedback/` | `/ja/feedback/` | Anonymous survey about the meetup venue and location |
| Thank you | `/thanks/` | `/ja/thanks/` | Shown after sending a form |
| Privacy notice | `/privacy/` | (English only for now) | What we collect through the forms and why |
| Not found | `404` | | Shown for a mistyped address |

Every page is built twice, once in English and once in Japanese, from the same design. The 日本語 / English button in the top bar switches between them.

---

## 2. How the site is built (the big picture)

The site is a **static site**. When it is built, every page is turned into a finished HTML file in advance. Visitors are sent those ready-made files, so there's no database or server program running behind the site. This makes it fast, cheap to host and hard to hack.

```
 Your PC (this folder)          GitHub                    Netlify                    Visitors
 ─────────────────────          ──────                    ───────                    ────────
 Edit text / events   ──push──► PaulWoodhead/jellondon ──► builds the site      ──►  japanese-events-london
 Preview at                     (private copy of           (npm run build)            .netlify.app
 localhost:4321                  the source code)           and publishes it
```

> **Note (21 Nov 2026):** Netlify isn't connected to GitHub yet, so a push doesn't update the live site on its own. Until it's connected, Claude puts the site live directly from this PC with the Netlify command-line tool (see section 6).

---

## 3. Languages and tools

| Name | What it is | What it does here |
|---|---|---|
| **HTML** | The language of web page content | Headings, paragraphs, forms, images |
| **CSS** | The language of web page styling | Colours, fonts, chunky borders, layout, phone sizes. All in `src/styles/global.css` |
| **TypeScript** | JavaScript with type checks | The event list and all site text (`src/data/`), and the small script that sends the forms (`src/scripts/forms.ts`) |
| **JavaScript** | The language browsers run | What TypeScript becomes when the site is built. It's used only for sending forms and small touches; the pages work without it |
| **Astro** | A website builder (framework) | Combines the text, events and design into finished HTML pages. Files ending `.astro` are Astro templates: HTML with a little code at the top |
| **Node.js and npm** | Tools for running JavaScript on a computer | Run Astro on this PC and on Netlify. `npm` installs Astro and runs the build |
| **Git and GitHub** | Version history, and an online home for it | Every saved change ("commit") is kept, so anything can be undone. GitHub holds the private copy |
| **Netlify** | Web hosting | Serves the site, handles the forms and keeps form submissions |
| **Markdown** | Simple text formatting | This file and `CLAUDE.md` (the project notes Claude reads at the start of each session) |

---

## 4. Where things live in this folder

```
JelLondon/
├── src/                      The source of the site
│   ├── data/
│   │   ├── events.ts         ★ All events (EN + JA) and the monthly meetup dates
│   │   └── ui.ts             ★ All other text on the site, English and Japanese
│   ├── components/           Building blocks: home page, event page, event card,
│   │                         poster, forms (updates, contact, venue feedback)
│   ├── layouts/Base.astro    The frame round every page: top bar, menu, footer, fonts
│   ├── pages/                One file per web address (Astro turns these into pages)
│   ├── scripts/forms.ts      Sends the forms to Netlify without leaving the page
│   └── styles/global.css     The whole look of the site
├── public/                   Files copied to the site as they are
│   ├── img/                  Posters, logos, photos
│   ├── fonts/                Paul Woods Display (Paul's own font)
│   └── _headers              Security settings Netlify adds to every page
├── netlify.toml              Tells Netlify how to build the site
├── astro.config.mjs          Astro settings (site address etc.)
├── package.json              Lists the tools the site needs (Astro)
├── design/                   Reference material: a snapshot of the old site, fonts, palettes
├── starter-from-paulwoodsbooks/   Reference code borrowed from paulwoodsbooks.com
├── CLAUDE.md                 Project notes and decisions
└── OVERVIEW.md               This file
```

★ = the two files changed most often.

Not stored in GitHub: `dist/` (the built site, made fresh each time), `node_modules/` (downloaded tools) and `.netlify/` (the link to the Netlify account).

---

## 5. Key elements explained

### Events
Each event is one block in `src/data/events.ts`: date, titles in both languages, venue, address, Meetup and ticket links, description, line-up and poster.
- **Upcoming or past is automatic.** Each time the site is built, events whose date has gone by move from "Upcoming events" to "Recent nights". Because of this, the site should be rebuilt after each event.
- **No poster yet?** Leave the poster out and a red JEL placeholder is shown.
- **Sold out?** Add `soldOut: true` to the event. The event page then shows a red "Sold out" tag and hides the ticket and RSVP buttons, the event card on the home page gets a "SOLD OUT" banner with green tinsel, and a red notice bar appears at the top of every page. The notice bar hides itself the day after the event.
- **Bold words** in a description: put two stars each side, like `**This night has now sold out**`.
- **Monthly meetup dates** (`meetupDates`, near the bottom of the same file) appear as the little calendar tiles. Past dates drop off automatically.

### Bilingual text
All wording lives in `src/data/ui.ts`, in two matching sections, `en` and `ja`. The page designs pick the right one, so a design change only needs making once.

### Fonts
- **Paul Woods Display**, Paul's own font with outlined lettering, is used for headings, buttons and labels. It has only English letters.
- **Dela Gothic One** steps in automatically for any Japanese characters in headings.
- **Nunito** (English) and **Zen Kaku Gothic New** (Japanese) are used for body text and come from Google Fonts.

### Forms (Netlify Forms)
There are three forms: **venue-feedback**, **updates** (the mailing list) and **contact**.
1. Each form is marked `data-netlify="true"`. When Netlify publishes the site, it spots these and gets ready to receive them.
2. When someone presses Send, `forms.ts` posts the answers to Netlify in the background and shows a thank-you message. Ticked boxes are joined into one answer, for example "gigs, cultural events".
3. Submissions appear in the Netlify dashboard under **Forms**, and can be emailed to Paul.
4. **Spam protection:** a hidden "honeypot" box that only robots fill in, plus Netlify's own spam filter.
5. In the local preview the forms only *pretend* to send, so testing is safe.

### Search engines (SEO)
- **Titles and descriptions** use the words people search for ("Japanese meetup London", "Japanese gigs London"…), plus Japanese ones (日本人 交流会 ロンドン, ワーホリ, 留学) for Japanese speakers. Home page text: `ui.ts`. (A "Japan in London" guide page is parked in `design/future/japan-in-london/` for later.)
- **Structured data** (`src/data/seo.ts`): hidden labels that tell Google who we are (organisation), our FAQ, and each event's date, time, venue, postcode, line-up and tickets, so events can appear in Google's event listings.
- **Sitemap** at `/sitemap.xml` (made automatically from the pages and events) and **robots.txt** pointing to it.
- English and Japanese pages are linked as translations of each other (hreflang); thank-you and error pages are hidden from search.
- **Off-site** (Paul): Google Search Console and Bing Webmaster Tools, the site address on Meetup/Instagram/Facebook/Eventbrite, event listings (Embassy of Japan UK, Japan Society, JapanNakama), and links back from friends.

### Security
`public/_headers` adds standard security settings to every page:
- A **Content Security Policy** that only allows the site's own scripts and Google Fonts, and blocks other sites from embedding this one.
- **HTTPS-only**, by HSTS (HTTP Strict Transport Security).
- Blocks on camera, microphone and location access.

Because the site is static and has no login or database, there's very little for an attacker to target.

### Accessibility and phones
- The layout adapts to phone screens. For example, the link cards stack one under another.
- Images have text descriptions for screen readers.
- There's a "Skip to content" link.
- The scrolling bar stops for people who have asked their device to reduce motion.

---

## 6. Processes

### Previewing changes on this PC
```
npm run dev
```
Then open http://localhost:4321/. The page refreshes automatically when a file changes, and nothing goes online.

### Saving and putting changes live
1. **Build and check:** `npm run build` makes the finished site in `dist/` and reports any errors.
2. **Save the change:** `git commit` records it in the project history, with a short description.
3. **Push:** `git push` sends it to GitHub.
4. **Go live:**
   - *Once Netlify is connected to GitHub:* Netlify builds and publishes automatically within a minute or two of each push.
   - *Until then:* `netlify deploy --prod --dir dist` uploads the built site straight to Netlify.
5. Every deploy is kept in Netlify under **Deploys**, so an earlier version can be put back with one click ("Publish deploy").

Claude always checks with Paul before anything goes live.

### Adding a new event
1. Copy an existing event block in `src/data/events.ts` and change the details (English and Japanese).
2. Put the poster in `public/img/` and add its name to the event.
3. Preview, then save and put live as above.

### Christmas and New Year touches
These switch by themselves, using the date on each visitor's device:
- **Until 31 December 2026:** Christmas decorations and a Merry Christmas greeting.
- **1 to 7 January 2027:** decorations gone, with a Happy New Year greeting.
- **From 8 January 2027:** back to normal.

To see the New Year version early, open http://localhost:4321/#new-year and refresh. The dates are in `public/christmas.js` and the greetings (English and Japanese) are under `season` in `src/data/ui.ts`.

### Adding monthly meetup dates
Add the date (as `YYYY-MM-DD`) to `meetupDates` in `src/data/events.ts` for the calendar tiles, and copy a monthly meetup block in the same file so the date also gets its own event page (good for Google).

---

## 7. Still to do
- Connect the Netlify site to the GitHub repo (`PaulWoodhead/jellondon`), so each push goes live automatically.
- Turn on email notifications for form submissions, and send a test of each form.
- Paul to review the feedback form and privacy wording. Translate the privacy page into Japanese.
- Update the Japanese About section to match the new English text.
- Attach a custom web address (domain) later.
