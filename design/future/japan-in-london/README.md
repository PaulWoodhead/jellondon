# Japan in London guide (parked for later)

A bilingual guide page (EN `/japan-in-london/`, JA `/ja/japan-in-london/`) listing Japanese meetups, gigs,
culture, festivals and food in London and the UK. It was live briefly on 2026-11-21; Paul felt it was too much
for now, but may want something like it in future (good for broad searches like "Japan London").

To bring it back:
1. Move `guide.ts` to `src/data/` and `GuidePage.astro` to `src/components/`.
2. Create `src/pages/japan-in-london.astro` and `src/pages/ja/japan-in-london.astro`, each rendering
   `<GuidePage lang="en" />` / `<GuidePage lang="ja" />`.
3. Add it to the menu and footer (`nav.guide` in `ui.ts`, links in `Base.astro`) and to `src/pages/sitemap.xml.ts`.
The page styles (`.guide-section`, `.guide-list`, `.guide-note`) are still in `global.css`.
