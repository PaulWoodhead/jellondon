// Structured data (schema.org JSON-LD) that helps Google understand the site:
// who runs it, and each event's date, venue and tickets (for Google's event listings).
import type { EventItem, Lang } from './events';
import { links, plainText } from './events';

export const SITE = 'https://japaneseeventslondon.com';
const ORG_ID = `${SITE}/#organization`;

export const faqLd = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});

export const organizationLd = (lang: Lang, description: string, extra: object[] = []) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Japanese Events London',
      alternateName: ['JEL', 'London Japanese Language Meetup Group', 'ポールの日英 Meetup', 'ロンドンの日本イベント'],
      url: `${SITE}/`,
      logo: `${SITE}/img/jel-circle-logo.png`,
      description,
      areaServed: [
        { '@type': 'City', name: 'London' },
        { '@type': 'Country', name: 'United Kingdom' },
      ],
      knowsAbout: [
        'Japanese language exchange',
        'Japanese meetups in London',
        'Japanese music and gigs',
        'Japanese culture',
      ],
      founder: { '@type': 'Person', name: 'Paul Woods' },
      sameAs: [links.meetup, links.instagram, links.instagramMeetup, links.facebook],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'Japanese Events London',
      inLanguage: lang === 'ja' ? 'ja' : 'en-GB',
      publisher: { '@id': ORG_ID },
    },
    ...extra,
  ],
});

// "7pm", "7:30pm" → "19:00", "19:30"
const to24 = (h: string, m: string | undefined, ap: string) => {
  let hour = Number(h) % 12;
  if (ap.toLowerCase() === 'pm') hour += 12;
  return `${String(hour).padStart(2, '0')}:${m ?? '00'}`;
};

// UK time offset on that date: "+00:00" in winter (GMT), "+01:00" in summer (BST)
const londonOffset = (date: string) => {
  const name =
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', timeZoneName: 'shortOffset' })
      .formatToParts(new Date(`${date}T12:00:00Z`))
      .find((p) => p.type === 'timeZoneName')?.value ?? 'GMT';
  const m = name.match(/GMT([+-]\d+)?/);
  const hours = m?.[1] ? Number(m[1]) : 0;
  return `${hours < 0 ? '-' : '+'}${String(Math.abs(hours)).padStart(2, '0')}:00`;
};

const POSTCODE = /[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}/i;

export const eventLd = (e: EventItem, lang: Lang, pageUrl: string) => {
  // Start (and end, if given) times are read from the English time text, e.g. "Tue, 3 Nov 2026 · 7:30pm – 11pm"
  const times = [...e.time.en.matchAll(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)/gi)];
  const offset = londonOffset(e.date);
  const at = (i: number) => (times[i] ? `${e.date}T${to24(times[i][1], times[i][2], times[i][3])}:00${offset}` : undefined);
  const start = at(0) ?? e.date;
  const end = at(1);
  const postcode = e.address.match(POSTCODE)?.[0];

  return {
    '@context': 'https://schema.org',
    '@type': e.kind === 'music' ? 'MusicEvent' : 'SocialEvent',
    name: e.title[lang],
    description: plainText(e.description[lang]),
    url: pageUrl,
    startDate: start,
    ...(end && end > start ? { endDate: end } : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    inLanguage: ['en', 'ja'],
    image: [`${SITE}${e.image ?? '/img/jel-circle-logo.png'}`],
    location: {
      '@type': 'Place',
      name: e.venue,
      address: {
        '@type': 'PostalAddress',
        streetAddress: e.address,
        addressLocality: 'London',
        ...(postcode ? { postalCode: postcode.toUpperCase() } : {}),
        addressCountry: 'GB',
      },
    },
    organizer: { '@type': 'Organization', '@id': ORG_ID, name: 'Japanese Events London', url: `${SITE}/` },
    ...(e.lineup?.length ? { performer: e.lineup.map((name) => ({ '@type': 'MusicGroup', name })) } : {}),
    ...(e.ticketUrl
      ? { offers: { '@type': 'Offer', url: e.ticketUrl, availability: e.soldOut ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock', priceCurrency: 'GBP' } }
      : {}),
  };
};
