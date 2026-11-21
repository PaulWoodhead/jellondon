// "Japan in London" guide page (EN + JA). A friendly round-up that answers broad searches like
// "Japan London", "Japanese culture London" and "Japanese events UK", and points people to our events.
// Places outside JEL are listed for information only; we're not connected with them.
import type { Lang } from './events';

type Item = { name: string; text: string; url?: string };
type Section = { id: string; title: string; intro?: string; items: Item[] };

export const guide: Record<
  Lang,
  { title: string; description: string; eyebrow: string; h1: string; intro: string[]; sections: Section[]; note: string; ctaEvents: string; ctaUpdates: string }
> = {
  en: {
    title: 'Japan in London: Japanese events, meetups, gigs and culture',
    description:
      'A friendly guide to Japan in London: Japanese meetups and language exchange, Japanese gigs and live music, Japanese culture, food and festivals in London and around the UK.',
    eyebrow: 'ロンドンの日本 · Guide',
    h1: 'Japan in London: a friendly guide',
    intro: [
      'Whether you’re Japanese and new to London, learning Japanese, or simply love Japan, London has plenty to offer. Here’s our round-up of Japanese events, meetups, gigs and culture in London, plus a few ideas for the rest of the UK.',
      'We’re Japanese Events London: we run a monthly Japanese–English meetup and Japanese live music nights. Our own events are listed first, then other places we love.',
    ],
    sections: [
      {
        id: 'meetups',
        title: 'Japanese meetups and language exchange in London',
        items: [
          {
            name: 'Japanese Events London monthly meetup',
            text: 'Japanese–English language exchange and networking on the second Tuesday of every month, 7pm, in the basement of Penderel’s Oak, High Holborn. No booking needed, voluntary £1. Beginners and native speakers welcome.',
            url: '/#events',
          },
          {
            name: 'Japanese Meets London (@japanese_meets_london)',
            text: 'More Japanese meetups and get-togethers around London, on Instagram.',
            url: 'https://www.instagram.com/japanese_meets_london/',
          },
          {
            name: 'London Japanese Events (@londonjapaneseevents)',
            text: 'Follow for more Japanese events happening around London.',
            url: 'https://www.instagram.com/londonjapaneseevents/',
          },
          {
            name: 'Our group on Meetup',
            text: '8,500+ members. RSVP to meetups and gigs, and see photos from past nights.',
            url: 'https://www.meetup.com/japanese-34/',
          },
        ],
      },
      {
        id: 'gigs',
        title: 'Japanese gigs and live music in London',
        items: [
          {
            name: 'Japanese Events London music nights',
            text: 'J-Rock, City Pop, visual-kei, idol and alt idol, Enka and shamisen, with bands over from Japan and Japanese musicians based in the UK, run with Gig Connection.',
            url: '/#events',
          },
          {
            name: 'JPU Records',
            text: 'The London-based label bringing Japanese bands to the UK: CDs, vinyl, merch and news of UK tours.',
            url: 'https://jpurecords.com/',
          },
        ],
      },
      {
        id: 'culture',
        title: 'Japanese culture in London',
        items: [
          { name: 'Japan House London', text: 'Exhibitions, talks, a Japanese shop and restaurant on Kensington High Street.', url: 'https://www.japanhouselondon.uk/' },
          { name: 'The Japan Society', text: 'Talks, events and news connecting Japan and the UK.', url: 'https://www.japansociety.org.uk/' },
          { name: 'The British Museum', text: 'Japanese galleries with art and objects from across Japan’s history.', url: 'https://www.britishmuseum.org/' },
          { name: 'V&A', text: 'A Japanese collection including ceramics, kimono and lacquer.', url: 'https://www.vam.ac.uk/' },
          { name: 'Kyoto Garden, Holland Park', text: 'A peaceful Japanese garden with a waterfall and koi carp, free to visit.' },
          { name: 'Embassy of Japan in the UK', text: 'Listings of Japan-related events across London and the UK.', url: 'https://www.uk.emb-japan.go.jp/' },
        ],
      },
      {
        id: 'festivals',
        title: 'Japanese festivals and events around London and the UK',
        items: [
          { name: 'Hyper Japan', text: 'A big Japanese culture festival in London: food, fashion, anime, games and music.', url: 'https://hyperjapan.co.uk/' },
          { name: 'Japan Matsuri', text: 'A free Japanese festival in central London with food, performances and stalls.', url: 'https://www.japanmatsuri.com/' },
          { name: 'Across the UK', text: 'The Japan Society and the Embassy of Japan list Japanese events throughout the UK, and our mailing list shares special events.' },
        ],
      },
      {
        id: 'food',
        title: 'Japanese food, shopping and gifts',
        items: [
          { name: 'Japan Centre', text: 'Japanese food hall and grocery on Panton Street, near Leicester Square.', url: 'https://www.japancentre.com/' },
          { name: 'Cakes with Faces', text: 'Colourful clothing and gifts inspired by Japan, plus Japan travel videos on YouTube.', url: 'https://www.cakeswithfaces.co.uk/' },
        ],
      },
      {
        id: 'new',
        title: 'Just moved to London from Japan?',
        intro:
          'Lots of people come to our meetup soon after arriving on a working holiday (Youth Mobility Scheme) visa, to study, or for work. It’s an easy way to make friends, practise English and get tips on London life. Come along on any second Tuesday: no booking needed.',
        items: [],
      },
    ],
    note: 'Places outside Japanese Events London are listed for information only; we’re not connected with them. Please check their own websites for dates and opening times.',
    ctaEvents: 'See upcoming events',
    ctaUpdates: 'Get event updates',
  },
  ja: {
    title: 'ロンドンの日本:日本人交流会・ライブ・日本文化ガイド',
    description:
      'ロンドンで日本を楽しむためのガイド。日本人交流会(日英言語交換)、日本の音楽ライブ、日本文化、日本食、イギリス各地の日本イベントをご紹介します。ワーホリ・留学・駐在の方にも。',
    eyebrow: 'Guide · ロンドンの日本',
    h1: 'ロンドンの日本:おすすめガイド',
    intro: [
      'ロンドンに来たばかりの日本人の方も、日本語を勉強中の方も、日本が大好きな方も。ロンドンには日本を楽しめる場所やイベントがたくさんあります。日本人交流会、ライブ、日本文化、そしてイギリス各地のイベントをまとめました。',
      '私たち Japanese Events London は、毎月の日英交流会(言語交換ミートアップ)と日本の音楽ライブを開催しています。まずは私たちのイベント、そしておすすめの場所をご紹介します。',
    ],
    sections: [
      {
        id: 'meetups',
        title: 'ロンドンの日本人交流会・言語交換',
        items: [
          {
            name: 'Japanese Events London 月例ミートアップ',
            text: '毎月第2火曜日19時から、ホルボーンのパブ Penderel’s Oak 地下で開催する日英交流会。予約不要、参加費は任意の£1。英語初心者の方もネイティブの方も大歓迎です。',
            url: '/ja/#events',
          },
          {
            name: 'Japanese Meets London(@japanese_meets_london)',
            text: 'ロンドン各地の日本関連ミートアップや集まりの情報(Instagram)。',
            url: 'https://www.instagram.com/japanese_meets_london/',
          },
          {
            name: 'London Japanese Events(@londonjapaneseevents)',
            text: 'ロンドン各地で開催される日本関連イベントの情報(Instagram)。',
            url: 'https://www.instagram.com/londonjapaneseevents/',
          },
          {
            name: 'Meetupのグループページ',
            text: 'メンバー8,500人以上。ミートアップやライブの参加登録、過去のイベント写真はこちら。',
            url: 'https://www.meetup.com/japanese-34/',
          },
        ],
      },
      {
        id: 'gigs',
        title: 'ロンドンで日本の音楽ライブ',
        items: [
          {
            name: 'Japanese Events London ライブ',
            text: 'Jロック、シティポップ、ヴィジュアル系、アイドル・オルタナアイドル、演歌、三味線など。日本から来るバンドやイギリス在住の日本人ミュージシャンが出演します(Gig Connectionと共催)。',
            url: '/ja/#events',
          },
          {
            name: 'JPU Records',
            text: '日本のバンドをイギリスに紹介しているロンドンのレーベル。CD、レコード、グッズ、UKツアー情報。',
            url: 'https://jpurecords.com/',
          },
        ],
      },
      {
        id: 'culture',
        title: 'ロンドンで日本文化に触れる',
        items: [
          { name: 'ジャパン・ハウス・ロンドン', text: 'ケンジントン・ハイストリートにある、展示・トーク・ショップ・レストランの複合施設。', url: 'https://www.japanhouselondon.uk/' },
          { name: 'ジャパン・ソサエティー', text: '日英をつなぐトークやイベントを開催。', url: 'https://www.japansociety.org.uk/' },
          { name: '大英博物館', text: '日本の歴史をたどる美術品や工芸品の日本ギャラリー。', url: 'https://www.britishmuseum.org/' },
          { name: 'V&A(ヴィクトリア&アルバート博物館)', text: '陶磁器、着物、漆器などの日本コレクション。', url: 'https://www.vam.ac.uk/' },
          { name: 'ホランドパークの京都庭園', text: '滝と鯉の池がある静かな日本庭園。入場無料。' },
          { name: '在英国日本国大使館', text: 'ロンドンとイギリス各地の日本関連イベント情報。', url: 'https://www.uk.emb-japan.go.jp/' },
        ],
      },
      {
        id: 'festivals',
        title: 'ロンドン・イギリスの日本フェスティバル',
        items: [
          { name: 'ハイパージャパン', text: 'ロンドンの大規模な日本文化フェス。フード、ファッション、アニメ、ゲーム、音楽。', url: 'https://hyperjapan.co.uk/' },
          { name: 'ジャパン祭り(Japan Matsuri)', text: 'ロンドン中心部で開催される入場無料の日本のお祭り。屋台やステージも。', url: 'https://www.japanmatsuri.com/' },
          { name: 'イギリス各地', text: 'ジャパン・ソサエティーや日本大使館のサイトに、イギリス各地の日本イベント情報があります。特別イベントはメーリングリストでもお知らせします。' },
        ],
      },
      {
        id: 'food',
        title: '日本食・買い物・雑貨',
        items: [
          { name: 'ジャパンセンター', text: 'レスター・スクエア近く、パントン・ストリートの日本食フードホール&食料品店。', url: 'https://www.japancentre.com/' },
          { name: 'Cakes with Faces', text: '日本にインスパイアされたカラフルな服や雑貨。YouTubeでは日本旅行の動画も。', url: 'https://www.cakeswithfaces.co.uk/' },
        ],
      },
      {
        id: 'new',
        title: 'ワーホリ・留学・駐在でロンドンに来たばかりの方へ',
        intro:
          'ワーキングホリデー(Youth Mobility Scheme)、留学、お仕事でロンドンに来たばかりの方が、たくさん私たちの交流会に参加しています。友達づくり、英語の練習、ロンドン生活の情報交換にぴったりです。毎月第2火曜日、予約不要でお気軽にどうぞ。',
        items: [],
      },
    ],
    note: 'Japanese Events London 以外の施設・イベントは情報としてご紹介しているもので、提携関係はありません。日程や営業時間は各公式サイトでご確認ください。',
    ctaEvents: 'イベント一覧を見る',
    ctaUpdates: 'イベント情報を受け取る',
  },
};
