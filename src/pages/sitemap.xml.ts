// sitemap.xml: the list of pages for Google and Bing, with each page's English/Japanese twin.
import type { APIRoute } from 'astro';
import { events } from '../data/events';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.href ?? 'https://japaneseeventslondon.com/').replace(/\/$/, '');
  // [English path, Japanese path or null]
  const pages: [string, string | null][] = [
    ['/', '/ja/'],
    ['/japan-in-london/', '/ja/japan-in-london/'],
    ['/feedback/', '/ja/feedback/'],
    ...events.map((e): [string, string | null] => [`/events/${e.slug}/`, `/ja/events/${e.slug}/`]),
    ['/privacy/', null],
  ];
  const url = (loc: string, en: string, ja: string | null) => `  <url>
    <loc>${base}${loc}</loc>${
      ja
        ? `
    <xhtml:link rel="alternate" hreflang="en-GB" href="${base}${en}"/>
    <xhtml:link rel="alternate" hreflang="ja" href="${base}${ja}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${base}${en}"/>`
        : ''
    }
  </url>`;
  const body = pages.flatMap(([en, ja]) => [url(en, en, ja), ...(ja ? [url(ja, en, ja)] : [])]).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
