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
  image?: string; // poster in public/img/. Leave out until there is one: a JEL placeholder is shown.
  wideImage?: boolean; // true for a landscape poster: shown whole on cards instead of cropped
  alt?: T;
  title: T;
  dateLabel: T; // short date, e.g. for cards
  time: T; // full date + time, for the event page
  venue: string; // short venue name for cards
  venueArea: string; // e.g. "King’s Cross"
  address: string;
  mapsQuery: string;
  meetupUrl?: string; // leave out if the event isn't on Meetup (e.g. friends' events)
  ticketUrl?: string; // e.g. Eventbrite, for ticketed nights
  soldOut?: boolean; // true once tickets have sold out: hides the ticket buttons and shows a "Sold out" tag
  badge?: T; // extra tag on the event page, e.g. "Charity event"
  description: T; // wrap words in **double stars** to make them bold on the event page
  lineup?: string[];
}

export const events: EventItem[] = [
  {
    slug: 'monthly-meetup-2027-02-09',
    date: '2027-02-09',
    kind: 'meetup',
    title: { en: 'Monthly Japanese Meetup 日英ミートアップパーティー', ja: '日英ミートアップパーティー(毎月開催)' },
    dateLabel: { en: 'Tue, 9 Feb 2027', ja: '2027年2月9日(火)' },
    time: { en: 'Tue, 9 Feb 2027 · 7pm – 11:30pm', ja: '2027年2月9日(火) · 19:00〜23:30' },
    venue: 'Penderel’s Oak',
    venueArea: 'Holborn',
    address: 'Basement, 283–288 High Holborn, WC1V 7HP (Holborn or Chancery Lane stations)',
    mapsQuery: "Penderel's Oak, 283-288 High Holborn, London WC1V 7HP",
    meetupUrl: 'https://www.meetup.com/japanese-34/events/',
    description: {
      en: 'Our February monthly Japanese meetup in London. Japanese/English language exchange and networking in the basement of Penderel’s Oak, Holborn, for anyone with a genuine interest in Japan: beginners, fluent speakers and native Japanese speakers all welcome. No booking needed, so come along any time during the evening. Entry is a voluntary £1 towards running costs.',
      ja: '2月の月例日英交流会。ホルボーンのパブ Penderel’s Oak 地下で開催する、日本に興味のある方のための日本語・英語の言語交換と交流会です。初心者からネイティブまで大歓迎。予約不要、途中参加もOKです。参加費は運営費として任意の£1です。',
    },
  },
  {
    slug: 'monthly-meetup-2027-01-12',
    date: '2027-01-12',
    kind: 'meetup',
    title: { en: 'Monthly Japanese Meetup 日英ミートアップパーティー', ja: '日英ミートアップパーティー(毎月開催)' },
    dateLabel: { en: 'Tue, 12 Jan 2027', ja: '2027年1月12日(火)' },
    time: { en: 'Tue, 12 Jan 2027 · 7pm – 11:30pm', ja: '2027年1月12日(火) · 19:00〜23:30' },
    venue: 'Penderel’s Oak',
    venueArea: 'Holborn',
    address: 'Basement, 283–288 High Holborn, WC1V 7HP (Holborn or Chancery Lane stations)',
    mapsQuery: "Penderel's Oak, 283-288 High Holborn, London WC1V 7HP",
    meetupUrl: 'https://www.meetup.com/japanese-34/events/317482390/',
    description: {
      en: 'Our first monthly meetup of 2027, and the first at our new home: the basement of Penderel’s Oak in Holborn. Japanese/English language exchange and networking for anyone with a genuine interest in Japan, with plenty of room to chat. No booking needed, so come along any time during the evening. Entry is a voluntary £1 towards running costs.',
      ja: '2027年最初の月例ミートアップで、新会場ホルボーンの Penderel’s Oak(地下)での初開催です。日本に興味のある方のための日本語・英語の言語交換と交流会で、ゆっくり話せるスペースもたっぷりあります。予約不要、途中参加も大歓迎です。参加費は運営費として任意の£1です。',
    },
  },
  {
    slug: 'christmas-party-2026-12-08',
    date: '2026-12-08',
    kind: 'music',
    image: '/img/christmas-party-2026-sold-out.jpg',
    alt: {
      en: 'Poster for the Christmas Party, Tuesday 8 December 2026 at the Hope & Anchor, marked “Sorry, sold out”: live music from Eldergarden, Squirrel’s Law, Jero +ー and Scramble Gut',
      ja: '2026年12月8日(火)Hope & Anchorでのクリスマスパーティーのポスター(「完売」の表示入り):Eldergarden、Squirrel’s Law、Jero +ー、Scramble Gutが出演',
    },
    title: { en: 'Christmas Party 2026', ja: 'クリスマスパーティー2026' },
    dateLabel: { en: 'Tue, 8 Dec 2026', ja: '2026年12月8日(火)' },
    time: { en: 'Tue, 8 Dec 2026 · Doors 7:30pm', ja: '2026年12月8日(火) · 19:30開場' },
    venue: 'The Hope and Anchor',
    venueArea: 'Islington',
    address: '207 Upper St, Islington, N1 1RL (Highbury & Islington station)',
    mapsQuery: 'The Hope and Anchor, 207 Upper St, Islington, N1 1RL, London',
    meetupUrl: 'https://www.meetup.com/japanese-34/events/317441884/',
    ticketUrl: 'https://www.eventbrite.co.uk/e/gig-connection-christmas-party-2026-tickets-2003377950379',
    soldOut: true,
    description: {
      en: 'Our Christmas party and last night of the year, with Gig Connection: a thank-you to everyone who came along in 2026. Live music from Eldergarden (a UK Ellegarden tribute), Squirrel’s Law, Jero +ー and Scramble Gut. 18+. **This night has now sold out**: thank you to everyone who got a ticket!',
      ja: 'Gig Connectionと共催する、今年最後のイベントとなるクリスマスパーティー。2026年に参加してくださった皆さまへの感謝を込めて開催します。Eldergarden(UKのELLEGARDENトリビュートバンド)、Squirrel’s Law、Jero +ー、Scramble Gutによるライブ。18歳以上。**チケットは完売しました。**お買い求めいただいた皆さま、ありがとうございます!',
    },
    lineup: ['Eldergarden', 'Squirrel’s Law', 'Jero +ー', 'Scramble Gut'],
  },
  {
    slug: 'rock-pop-night-2026-12-06',
    date: '2026-12-06',
    kind: 'music',
    image: '/img/rock-pop-night-2026-12-06.jpg',
    wideImage: true,
    alt: {
      en: 'Poster for the Japanese Pop & Rock Night, Stand with Kumamoto, Sunday 6 December 2026 at the Dublin Castle, Camden, doors 7:15pm',
      ja: '2026年12月6日(日)カムデンのDublin Castleで開催「Japanese Pop & Rock Night — Stand with Kumamoto」のポスター(19:15開場)',
    },
    badge: { en: 'Charity event', ja: 'チャリティーイベント' },
    title: { en: 'Japanese Pop & Rock Night: Stand with Kumamoto', ja: 'Japanese Pop & Rock Night:熊本支援チャリティーライブ' },
    dateLabel: { en: 'Sun, 6 Dec 2026', ja: '2026年12月6日(日)' },
    time: { en: 'Sun, 6 Dec 2026 · Doors 7:15pm, music from 7:30pm', ja: '2026年12月6日(日) · 19:15開場/19:30開演' },
    venue: 'The Dublin Castle',
    venueArea: 'Camden',
    address: '94 Parkway, Camden Town, NW1 7AN (Camden Town station)',
    mapsQuery: 'The Dublin Castle, 94 Parkway, Camden Town, London NW1 7AN',
    ticketUrl: 'https://wegottickets.com/f/29939',
    description: {
      en: 'A charity night organised by our friends at Stand with Kumamoto, with some regular performers from our own events on the bill. All proceeds go to support communities affected by the Kumamoto earthquake. A Japanese pop vs rock showdown, from City Pop to heavy metal shamisen. 18+. Tickets £12 in advance (plus £1.20 booking fee) or £15 on the door.',
      ja: '私たちの友人「Stand with Kumamoto」が主催するチャリティーライブで、JELのイベントでおなじみの出演者も登場します。収益はすべて熊本地震の被災地支援に寄付されます。シティポップからヘヴィメタル三味線まで、日本のポップとロックの対決をお楽しみください。18歳以上。チケットは前売り£12(別途手数料£1.20)、当日£15です。',
    },
    lineup: ['MC Issun Boshi', 'Jero', 'Naomi Suzuki with Press X', 'Ryuichi', 'The Fairlady ZZZZZ'],
  },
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
    venueArea: "King’s Cross",
    address: "328 Gray’s Inn Rd, King’s Cross, WC1X 8BZ",
    mapsQuery: "The Water Rats, 328 Gray's Inn Rd, King's Cross, WC1X 8BZ, London",
    meetupUrl: 'https://www.meetup.com/japanese-34/events/317132210/',
    description: {
      en: 'Our next live music night with Gig Connection. From City Pop to rock, Showa classics and beyond: London-based Japanese singers and artists play originals alongside covers of popular Japanese tracks. 18+. Advance tickets are cheaper.',
      ja: 'Gig Connectionと共催する次回のライブミュージックナイト。シティポップからロック、昭和歌謡まで、ロンドンを拠点に活動する日本人シンガーやアーティストが、オリジナル曲や人気の日本の楽曲のカバーを披露します。18歳以上。前売りチケットがお得です。',
    },
    lineup: ['Sakie Shitara', 'Nico Ueshima', 'Derron Derron', 'Squirrel’s Law'],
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
    venueArea: "King’s Cross",
    address: "King’s Cross",
    mapsQuery: "The Water Rats, King's Cross, London",
    meetupUrl: 'https://www.meetup.com/japanese-34/events/316526317/',
    description: {
      en: "Derron Derron, Squirrel’s Law and Scramble Gut.",
      ja: "出演:Derron Derron、Squirrel’s Law、Scramble Gut。",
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

// Description without the ** bold markers, for search engines and link previews.
export const plainText = (s: string) => s.replace(/\*\*/g, '');

export const isPast = (e: EventItem) => e.date < today;

// Monthly meetup dates (second Tuesday, 7pm) shown as tiles on the home page.
// Add new dates here; past ones drop off automatically at the next rebuild.
export const meetupDates = ['2027-01-12', '2027-02-09'].filter((d) => d >= today);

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
  instagramMeetup: 'https://www.instagram.com/japanesemeetuplondon/',
};

/** Our own social accounts, shown as round icons (footer and mailing-list box). */
export const socials: { kind: 'instagram' | 'facebook' | 'meetup'; short: string; label: string; url: string }[] = [
  { kind: 'instagram', short: 'JEL', label: '@japanese_events_london', url: links.instagram },
  { kind: 'instagram', short: 'Japanese​Meetup' /* zero-width space: may break onto two lines in compact rows */, label: '@JapaneseMeetupLondon', url: links.instagramMeetup },
  { kind: 'facebook', short: 'Facebook', label: 'Japanese-English Meetup London', url: links.facebook },
  { kind: 'meetup', short: 'Meetup', label: 'Meetup', url: links.meetup },
];
