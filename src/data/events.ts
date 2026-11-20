// All events, in English and Japanese. To add a new event, copy one block,
// change the details, and put its poster in public/img/.
// An event counts as "past" automatically once its date has gone by
// (checked each time the site is rebuilt).

export type Lang = 'en' | 'ja';
type T = Record<Lang, string>;

export interface EventItem {
  slug: string;
  date: string; // YYYY-MM-DD
  kind: 'music' | 'meetup';
  image: string;
  alt: T;
  title: T;
  dateLabel: T; // short date, e.g. for cards
  time: T; // full date + time, for the event page
  venue: string; // short venue name for cards
  venueArea: string; // e.g. "King's Cross"
  address: string;
  mapsQuery: string;
  meetupUrl: string;
  description: T;
  lineup?: string[];
}

export const events: EventItem[] = [
  {
    slug: 'music-night-2026-11-03',
    date: '2026-11-03',
    kind: 'music',
    image: '/img/music-night-nov.jpg',
    alt: {
      en: 'Poster for the Japanese–English Live Music Night, 3 November 2026, 7:30pm',
      ja: '2026年11月3日19:30開演、日英ライブミュージックナイトのポスター',
    },
    title: { en: 'Japanese–English Live Music Night', ja: '日英ライブミュージックナイト' },
    dateLabel: { en: 'Tue, 3 Nov 2026', ja: '2026年11月3日(火)' },
    time: { en: 'Tue, 3 Nov 2026 · 7:30pm – 11pm', ja: '2026年11月3日(火) · 19:30〜23:00' },
    venue: 'The Water Rats',
    venueArea: "King's Cross",
    address: "328 Gray's Inn Rd, King's Cross, WC1X 8BZ",
    mapsQuery: "The Water Rats, 328 Gray's Inn Rd, King's Cross, WC1X 8BZ, London",
    meetupUrl: 'https://www.meetup.com/japanese-34/events/317132210/',
    description: {
      en: 'Our next live music night with Gig Connection. From City Pop to rock, Showa classics and beyond: London-based Japanese singers and artists play originals alongside covers of popular Japanese tracks. 18+. Advance tickets are cheaper.',
      ja: 'Gig Connectionと共催する次回のライブミュージックナイト。シティポップからロック、昭和歌謡まで、ロンドンを拠点に活動する日本人シンガーやアーティストが、オリジナル曲や人気の日本の楽曲のカバーを披露します。18歳以上。前売りチケットがお得です。',
    },
    lineup: ['Sakie Shitara', 'Nico Ueshima', 'Derron Derron', "Squirrel's Law"],
  },
  {
    slug: 'monthly-meetup-2026-10-13',
    date: '2026-10-13',
    kind: 'meetup',
    image: '/img/monthly-meetup.jpg',
    alt: { en: 'Monthly Japanese–English meetup party', ja: '毎月開催の日英ミートアップパーティー' },
    title: { en: 'Monthly Japanese Meetup 日英ミートアップパーティー', ja: '日英ミートアップパーティー(毎月開催)' },
    dateLabel: { en: 'Tue, 13 Oct 2026', ja: '2026年10月13日(火)' },
    time: { en: 'Tue, 13 Oct 2026 · 7pm', ja: '2026年10月13日(火) · 19:00〜' },
    venue: 'Nordic Bar',
    venueArea: 'Oxford St',
    address: '25 Newman St, near Oxford St, W1T 1PN',
    mapsQuery: 'Nordic Bar, 25 Newman St, near Oxford St, W1T 1PN, London',
    meetupUrl: 'https://www.meetup.com/japanese-34/events/316398324/',
    description: {
      en: 'Japanese/English language exchange and networking for anyone with a genuine interest in Japanese culture. We were downstairs at the back.',
      ja: '日本文化に興味のある方のための、日本語・英語の言語交換と交流会。この日は店内奥の地下スペースで開催しました。',
    },
  },
  {
    slug: 'visual-kei-2026-10-11',
    date: '2026-10-11',
    kind: 'music',
    image: '/img/visual-kei.jpg',
    alt: {
      en: 'Visual-kei and Enka icons live in London poster',
      ja: 'ヴィジュアル系・演歌アーティストのロンドン公演ポスター',
    },
    title: { en: 'Visual-kei and Enka icons live in London', ja: 'ヴィジュアル系・演歌のアイコンがロンドンでライブ' },
    dateLabel: { en: 'Sun, 11 Oct 2026', ja: '2026年10月11日(日)' },
    time: { en: 'Sun, 11 Oct 2026 · 7pm', ja: '2026年10月11日(日) · 19:00〜' },
    venue: 'Colours, Hoxton',
    venueArea: 'Shoreditch',
    address: 'Shoreditch',
    mapsQuery: 'Colours, Hoxton, Shoreditch, London',
    meetupUrl: 'https://www.meetup.com/japanese-34/events/316748185/',
    description: {
      en: 'A rare show from visual-kei icons Seth (Moi dix Mois / Redo), KOUKI (D=OUT) and TSUKASA, with Enka/Kayou chart-toppers Sakura Zensen.',
      ja: 'ヴィジュアル系のアイコン、Seth(Moi dix Mois / Redo)、KOUKI(D=OUT)、TSUKASAによる貴重なライブ。演歌・歌謡曲のチャート上位アーティスト、Sakura Zensenも出演します。',
    },
  },
  {
    slug: 'rock-night-2026-09-21',
    date: '2026-09-21',
    kind: 'music',
    image: '/img/rock-night.jpg',
    alt: { en: 'Gig Connection Japan Rock Night poster', ja: 'Gig Connection ジャパン・ロックナイトのポスター' },
    title: { en: 'Gig Connection Japan Rock Night', ja: 'Gig Connection ジャパン・ロックナイト' },
    dateLabel: { en: 'Mon, 21 Sept 2026', ja: '2026年9月21日(月)' },
    time: { en: 'Mon, 21 Sept 2026 · 7:15pm', ja: '2026年9月21日(月) · 19:15〜' },
    venue: 'The Water Rats',
    venueArea: "King's Cross",
    address: "King's Cross",
    mapsQuery: "The Water Rats, King's Cross, London",
    meetupUrl: 'https://www.meetup.com/japanese-34/events/316526317/',
    description: {
      en: "Derron Derron, Squirrel's Law and Scramble Gut.",
      ja: "出演:Derron Derron、Squirrel's Law、Scramble Gut。",
    },
  },
  {
    slug: 'shamisen-2026-09-11',
    date: '2026-09-11',
    kind: 'music',
    image: '/img/shamisen.jpg',
    alt: { en: 'Yutaro Ogida and H2P Shamisen live poster', ja: 'Yutaro OgidaとH2P Shamisenのライブポスター' },
    title: { en: 'Yutaro Ogida and H2P Shamisen + DJ Mika', ja: 'Yutaro Ogida & H2P Shamisen + DJ Mika' },
    dateLabel: { en: 'Fri, 11 Sept 2026', ja: '2026年9月11日(金)' },
    time: { en: 'Fri, 11 Sept 2026 · 7:30pm', ja: '2026年9月11日(金) · 19:30〜' },
    venue: 'The Hope and Anchor',
    venueArea: 'Islington',
    address: '207 Upper St, Islington, N1 1RL',
    mapsQuery: 'The Hope and Anchor, 207 Upper St, Islington, N1 1RL, London',
    meetupUrl: 'https://www.meetup.com/japanese-34/events/315327275/',
    description: {
      en: 'Classic and psychedelic rock alongside a live shamisen band featuring Hibiki Ichikawa and Hide Takamoto, with 80s Japanese tunes from DJ Mika.',
      ja: 'クラシックロックとサイケデリックロックに加え、Hibiki IchikawaとHide Takamotoが参加するライブ三味線バンド、さらにDJ Mikaによる80年代の日本の楽曲もお楽しみいただけます。',
    },
  },
];

// London date "today" at build time, as YYYY-MM-DD.
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());

export const isPast = (e: EventItem) => e.date < today;

/** Newest first */
export const sortedEvents = [...events].sort((a, b) => b.date.localeCompare(a.date));
export const upcomingEvents = [...events].filter((e) => !isPast(e)).sort((a, b) => a.date.localeCompare(b.date));
export const pastEvents = sortedEvents.filter(isPast);

export const mapsUrl = (e: EventItem) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.mapsQuery)}`;

export const links = {
  meetup: 'https://www.meetup.com/japanese-34/',
  instagram: 'https://www.instagram.com/japanese_events_london/',
  facebook: 'https://www.facebook.com/p/Japanese-English-Meetup-London-100048134632550/',
};
