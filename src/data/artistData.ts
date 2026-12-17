export type CurrencyCode = 'USD' | 'RWF' | 'EUR';

export interface EraTrack {
  title: string;
  duration: string;
  note?: string;
  producer?: string;
  youtubeId?: string;
}

export interface EraItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  eraTag: string;
  description: string;
  image: string;
  youtubeUrl: string;
  youtubeId?: string;
  spotifyUrl: string;
  appleMusicUrl: string;
  digitalPriceUsd: number;
  tracks: EraTrack[];
}

export interface CatalogEntry {
  id: string;
  title: string;
  year: string;
  type: 'Album / LP' | 'Solo Hit' | 'East Africa Collab' | 'PressOne Classic';
  featuredArtists?: string;
  producer?: string;
  director?: string;
  milestone?: string;
  youtubeId?: string;
  youtubeUrl: string;
  spotifyUrl: string;
  digitalPriceUsd: number;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  location: string;
  detail: string;
}

export interface VentureItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  year: string;
  isCutout?: boolean;
  primaryImage: string;
  secondaryImage?: string;
  highlights: string[];
}

export interface GivingStrip {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export interface PolaroidItem {
  id: string;
  caption: string;
  image: string;
  rotation: number;
  widthScale: number;
  topOffset: number;
}

export interface TicketTier {
  id: string;
  label: string;
  priceUsd: number;
  perks: string;
}

export interface TourEvent {
  id: string;
  date: string;
  title: string;
  venue: string;
  city: string;
  region: 'East Africa' | 'Diaspora';
  status: 'Landmark Headline' | 'Upcoming' | 'Special Showcase';
  note: string;
  image: string;
  ticketTiers: TicketTier[];
}

export interface PreviewTrack {
  id: string;
  title: string;
  era: string;
  year: string;
  tempoBpm: number;
  chords: number[][];
  youtubeId?: string;
  spotifyUrl: string;
  youtubeUrl: string;
}

export interface AwardItem {
  year: string;
  title: string;
  category: string;
  detail: string;
}

export interface FanNote {
  id: string;
  author: string;
  city: string;
  favoriteSong: string;
  message: string;
  date: string;
}

export interface StoreProduct {
  id: string;
  title: string;
  category: 'Merch' | 'Vinyl & Physical' | 'Digital Master';
  tag: string;
  priceUsd: number;
  image: string;
  description: string;
  variants: string[];
  details: string[];
}

export interface MembershipPlan {
  id: string;
  title: string;
  billing: string;
  priceUsd: number;
  badge: string;
  perks: string[];
}

export interface ShoutoutPackage {
  id: string;
  title: string;
  priceUsd: number;
  turnaround: string;
  description: string;
}

export interface CartItem {
  key: string;
  id: string;
  title: string;
  variant: string;
  kind: 'Merch' | 'Digital' | 'Ticket' | 'Membership' | 'Dedication';
  priceUsd: number;
  image: string;
  quantity: number;
}

export function formatCurrency(usdAmount: number, currency: CurrencyCode): string {
  if (currency === 'RWF') {
    const rwf = Math.round(usdAmount * 1360);
    return `${rwf.toLocaleString('en-US')} RWF`;
  }
  if (currency === 'EUR') {
    const eur = Math.round(usdAmount * 0.92 * 100) / 100;
    return `€${Number.isInteger(eur) ? eur : eur.toFixed(2)}`;
  }
  return `$${Number.isInteger(usdAmount) ? usdAmount : usdAmount.toFixed(2)}`;
}

export const ARTIST_META = {
  stageName: 'The Ben',
  fullName: 'Benjamin Mugisha',
  handle: '@theben3',
  origin: 'Kigali, Rwanda',
  heroCardCaption:
    'From his 2009 breakout Amahirwe Yambere to the 2025 studio album Plenty Love — an era-defining voice in Afro-R&B.',
  heroIntro:
    'From Kigali church choirs to sold-out arenas across East Africa and the diaspora. Every record The Ben makes carries warmth, melody, and memory.',
  aboutLines: [
    'FROM KIGALI TO EVERY',
    'ARENA, THE SOUL',
    'STAYS THE SAME',
  ],
  aboutSubcopy:
    'More than charts, more than borders, more than moments. A voice woven into celebrations, late-night drives, and milestones across Africa and the diaspora.',
  testimonialQuote: 'HE STEPPED ON STAGE AND ALL OF KIGALI SANG',
  footerHeadline: 'MELODIES MADE TO OUTLIVE THE NIGHT',
  footerCtaLabel: 'Discography',
  shortBio:
    'Benjamin Mugisha, celebrated globally as The Ben, is Rwanda’s premier Afro-R&B and Afropop singer-songwriter. Born in Kampala to Rwandan parents and raised in Kigali’s church choir scene alongside Meddy and producer Lick Lick, he swept consecutive Salax Music Awards before co-founding PressOne Entertainment in the US. With landmark hits including "Habibi", "Why" (ft. Diamond Platnumz), the 2025 studio album Plenty Love, and "Inshallah" (which shattered Rwandan records with 1M+ YouTube views in 48 hours), The Ben anchors BK Arena’s flagship New Year Groove concerts and serves as national goodwill ambassador for Mission 2027.',
  fullBio:
    'Born in Kampala, Uganda on January 9 to Rwandan parents John Mbonimpa and Esther Mbabazi—the second of six children, alongside his brother Elia Rukundo (rapper Green P of Tuff Gang)—Benjamin Mugisha emerged from Kigali church choirs to become one of East Africa’s most decorated Afro-R&B vocalists. Following his debut New Beginning (2007) and breakout album Amahirwe Yambere (2009), he swept Salax Music Awards for Best Afro R&B Singer, Best Male Artist, and Song of the Year. After relocating to the United States in 2010 and co-founding PressOne Entertainment with Meddy, K8 Kavuyo, and director Cedru, his 2012 smash "I’m in Love" prompted the Salax Awards to inaugurate the Best Music Artist in the Diaspora category in his honor. In 2014, he performed at United Nations Headquarters in New York during the 20th commemoration. Cross-border classics—including Pastor P-produced "Habibi" (2016), "Binkolera" (ft. Sheebah), "This Is Love" (ft. Rema Namakula), "Can’t Get Enough" (ft. Otile Brown), "Lose Control" (ft. Meddy), "Kola" (prod. Element EleéeH), and "Why" (ft. Diamond Platnumz)—earned him the HiPipo East Africa Best Artist crown. Married to Miss Rwanda 2019 alumna Pamela Uwicyeza and father to Icyeza Luna Mugisha Ora, The Ben launched his 12-track studio LP Plenty Love on January 1, 2025 at Kigali’s BK Arena, co-headlined The Nu-Year Groove on January 1, 2026 alongside Bruce Melodie, and broke Rwandan streaming history in August 2026 when "Inshallah" cleared 1 million YouTube views within 48 hours.',
  careerStats: [
    { label: 'Inshallah (2026)', value: '1M+ in 48h', note: 'Fastest Rwandan music video milestone' },
    { label: 'BK Arena Flagship', value: '10,000+ Cap', note: 'Sold-out New Year Groove headliner' },
    { label: 'Salax Music Awards', value: '4× Winner', note: 'Including 2012 Diaspora Pioneer' },
    { label: 'HiPipo Awards', value: 'East Africa Best', note: 'Cross-border regional honor' },
  ],
  socials: {
    instagram: 'https://www.instagram.com/theben3/',
    x: 'https://twitter.com/TheBen250',
    youtube: 'https://www.youtube.com/@TheBen3',
    spotify: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    appleMusic: 'https://music.apple.com/us/artist/the-ben/id399166635',
  },
};

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'prod-plenty-vinyl',
    title: 'Plenty Love — Gold Marbled 180g Vinyl LP',
    category: 'Vinyl & Physical',
    tag: 'LIMITED PRESSING · 500 COPIES',
    priceUsd: 48,
    image: '/images/vinyl-gold-edition.webp',
    description:
      'Heavyweight 180-gram black & metallic gold marbled vinyl housed in a cream pebbled gatefold sleeve, including a 16-page lyric and Kigali photo booklet.',
    variants: ['Standard Gatefold LP', 'Signed Collector Edition'],
    details: [
      'All 12 Plenty Love studio tracks + Inshallah bonus cut',
      'Hand-numbered cream pebble-textured sleeve',
      'Includes instant 24-bit WAV digital download card',
    ],
  },
  {
    id: 'prod-pressone-varsity',
    title: 'PressOne Heritage Obsidian Jacket',
    category: 'Merch',
    tag: 'SIGNATURE DROP',
    priceUsd: 135,
    image: '/images/stage-silhouette-smoke.webp',
    description:
      'Structured heavyweight wool-blend varsity jacket in deep obsidian with metallic gold TB crest embroidery and satin interior lining.',
    variants: ['S', 'M', 'L', 'XL', 'XXL'],
    details: [
      '480gsm matte obsidian wool body & brushed brass snaps',
      'Chain-stitched gold "THE BEN" back signature motif',
      'Worldwide shipping to Kigali, East Africa, US & Europe',
    ],
  },
  {
    id: 'prod-groove-tee',
    title: 'New Year Groove · BK Arena Tour Tee',
    category: 'Merch',
    tag: 'ARENA CAPSULE',
    priceUsd: 38,
    image: '/images/stage-arena-gold.webp',
    description:
      'Boxy 280gsm combed cotton tour tee featuring the BK Arena golden spotlight print on back and minimal chest emblem.',
    variants: ['S', 'M', 'L', 'XL', 'XXL'],
    details: [
      'Pre-shrunk heavyweight luxury jersey cotton',
      'Warm cream-gold discharge screenprint',
      'Commemorates Jan 1 BK Arena flagship series',
    ],
  },
  {
    id: 'prod-inshallah-wav',
    title: 'Inshallah & Plenty Love — Lossless Studio Pack',
    category: 'Digital Master',
    tag: 'INSTANT 24-BIT WAV + STEMS',
    priceUsd: 14,
    image: '/images/guitar-studio-warm.webp',
    description:
      'Direct-to-fan uncompressed 24-bit WAV/FLAC masters of Plenty Love (12 tracks) plus Inshallah (2026), acoustic guitar stems, and lyric PDF.',
    variants: ['Full Album + Stems (WAV/FLAC)', 'Inshallah Single + Acoustic'],
    details: [
      '100% revenue goes directly to The Ben’s independent catalog',
      'Includes acoustic chord sheets for Habibi & Inshallah',
      'Instant download access across mobile and desktop',
    ],
  },
  {
    id: 'prod-habibi-session',
    title: 'Habibi (Acoustic BK Arena Live Recording)',
    category: 'Digital Master',
    tag: 'COLLECTOR SINGLE',
    priceUsd: 5,
    image: '/images/mic-stand-spotlight.webp',
    description:
      'High-resolution live brass and acoustic guitar rendition recorded during New Year Groove at BK Arena Kigali.',
    variants: ['24-bit Studio WAV', 'MP3 320kbps + Lyrics'],
    details: [
      'Exclusive live arena vocal performance',
      'Includes crowd sing-along outro mix',
      'Instant digital delivery',
    ],
  },
  {
    id: 'prod-vip-box',
    title: 'Nu-Year Groove Collectors Box Set',
    category: 'Vinyl & Physical',
    tag: 'NUMBERED BOX',
    priceUsd: 89,
    image: '/images/theben-portrait.webp',
    description:
      'Curated keepsake box containing signed portrait print, metallic gold guitar pick set, lyric book, and commemorative BK Arena VIP lanyard.',
    variants: ['Collector Box Edition'],
    details: [
      'Signed studio portrait art print on archival cotton stock',
      '3 engraved brass & black acoustic guitar picks',
      'Priority access code for 2027 tour tickets',
    ],
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'mem-inner-monthly',
    title: 'Inner Circle · Monthly Pass',
    billing: 'Billed Monthly',
    priceUsd: 9,
    badge: 'FAN CLUB',
    perks: [
      '48-hour early presale access for BK Arena & Diaspora tours',
      'Monthly unreleased acoustic studio voice notes & demos',
      '15% member discount on all Merch & Vinyl drops',
      'Private livestreams & Q&A dispatches with The Ben',
    ],
  },
  {
    id: 'mem-inner-annual',
    title: 'Gold Patron · Annual Pass',
    billing: 'Save 20% Yearly',
    priceUsd: 88,
    badge: 'BEST VALUE',
    perks: [
      'Everything in Monthly Pass plus free 24-bit digital album downloads',
      'Complimentary birthday or anniversary digital shoutout card',
      'Priority VIP Meet & Greet lottery entry in Kigali, Dallas & Brussels',
      'Name printed in the Plenty Love Deluxe Digital Booklet',
    ],
  },
];

export const SHOUTOUT_PACKAGES: ShoutoutPackage[] = [
  {
    id: 'shout-video',
    title: 'Personalized Video Dedication',
    priceUsd: 75,
    turnaround: '5–7 Days Delivery',
    description:
      'A personal studio greeting filmed by The Ben for weddings, birthdays, proposals, or milestone celebrations—perfect for fans across Kigali and the diaspora.',
  },
  {
    id: 'shout-acoustic',
    title: 'Custom Acoustic Song Chorus',
    priceUsd: 240,
    turnaround: '7–10 Days Delivery',
    description:
      'The Ben sings a personalized acoustic excerpt of Habibi, Ni Forever, or Plenty dedicated by name on guitar for your wedding aisle or special event.',
  },
];

export const ERAS: EraItem[] = [
  {
    id: 'amahirwe-yambere',
    year: '2009',
    title: 'Amahirwe Yambere',
    subtitle: '2009 · Breakout LP · Salax Best Male Artist',
    eraTag: 'KIGALI ORIGIN',
    description:
      'Rooted in Kigali church choir harmonies formed alongside Meddy and Lick Lick, Amahirwe Yambere introduced Benjamin Mugisha to Rwanda—sweeping back-to-back Salax Music Awards for Best Afro R&B Singer and Best Male Artist.',
    image: '/images/guitar-studio-warm.webp',
    youtubeUrl: 'https://www.youtube.com/@TheBen3',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    appleMusicUrl: 'https://music.apple.com/us/artist/the-ben/id399166635',
    digitalPriceUsd: 9,
    tracks: [
      { title: 'Amahirwe Yambere', duration: '4:12', note: 'Title Breakout' },
      { title: 'Amaso Ku Maso', duration: '3:58', note: 'Early Classic' },
      { title: 'Ese Nibyo', duration: '4:05', note: 'Radio Staple' },
      { title: 'Amahirwe Yanyuma', duration: '4:16', note: '2010 Hit' },
      { title: 'Incuti Nyancuti', duration: '3:49' },
      { title: 'Zoubeda (Kamichi ft. The Ben)', duration: '4:02', producer: 'Lick Lick' },
    ],
  },
  {
    id: 'im-in-love',
    year: '2012',
    title: "I'm in Love",
    subtitle: '2012 · PressOne Era · Historic Diaspora Award',
    eraTag: 'DIASPORA RISE',
    description:
      "After relocating to the United States and co-founding PressOne Entertainment with Meddy, K8 Kavuyo, and director Cedru, The Ben delivered 'I'm in Love'—sparking a new Salax Awards category as its inaugural Best Music Artist in the Diaspora.",
    image: '/images/mic-stand-spotlight.webp',
    youtubeUrl: 'https://www.youtube.com/@TheBen3',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    appleMusicUrl: 'https://music.apple.com/us/artist/the-ben/id399166635',
    digitalPriceUsd: 8,
    tracks: [
      { title: "I'm in Love", duration: '3:54', note: 'Salax Diaspora Winner' },
      { title: 'Ntacyadutanya (ft. Priscillah)', duration: '4:10', producer: 'Lick Lick', note: 'PressOne Classic' },
      { title: 'I Can See', duration: '4:08', note: 'PressOne Visual' },
      { title: 'Ko Nahindutse', duration: '4:01' },
      { title: 'Give It to Me', duration: '3:46' },
      { title: 'Only You (ft. Ben Kayiranga)', duration: '3:57', note: 'Dir. Julien Bmjizzo' },
    ],
  },
  {
    id: 'habibi',
    year: '2016',
    title: 'Habibi',
    subtitle: '2016 · Global Anthem · Produced by Pastor P',
    eraTag: 'GLOBAL CROSSOVER',
    description:
      'A lush, sun-soaked acoustic R&B ballad produced by Pastor P that transcended language barriers—becoming a signature wedding and festival anthem from Kigali to Kampala and Brussels.',
    image: '/images/vinyl-gold-edition.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=Fslmc3EVt-4',
    youtubeId: 'Fslmc3EVt-4',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    appleMusicUrl: 'https://music.apple.com/us/artist/the-ben/id399166635',
    digitalPriceUsd: 10,
    tracks: [
      { title: 'Habibi', duration: '4:18', producer: 'Pastor P', youtubeId: 'Fslmc3EVt-4', note: 'Signature Anthem' },
      { title: 'Binkolera (ft. Sheebah)', duration: '3:37', note: 'Kampala Smash' },
      { title: 'This Is Love (ft. Rema Namakula)', duration: '3:55', note: 'Uganda Collab' },
      { title: 'No You No Life (ft. B2C)', duration: '3:44' },
      { title: 'Fine Girl', duration: '3:52' },
      { title: 'Ndaje', duration: '4:04' },
    ],
  },
  {
    id: 'why-east-africa',
    year: '2022',
    title: 'Why · East Africa',
    subtitle: '2022 · ft. Diamond Platnumz · Regional Crown',
    eraTag: 'CONTINENTAL WAVE',
    description:
      'Linking Kigali with Dar es Salaam alongside Diamond Platnumz, paired with hits like Can’t Get Enough (ft. Otile Brown), Lose Control (ft. Meddy), Kola (prod. Element EleéeH), and SiKOSA—cementing his stature as East Africa Best Artist.',
    image: '/images/stage-silhouette-smoke.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=10tGnm2h9qQ',
    youtubeId: '10tGnm2h9qQ',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    appleMusicUrl: 'https://music.apple.com/us/artist/the-ben/id399166635',
    digitalPriceUsd: 11,
    tracks: [
      { title: 'Why (ft. Diamond Platnumz)', duration: '3:48', youtubeId: '10tGnm2h9qQ', note: 'Regional Chart-Topper' },
      { title: "Can't Get Enough (ft. Otile Brown)", duration: '3:39', producer: 'Lick Lick' },
      { title: 'Lose Control (ft. Meddy)', duration: '3:42', note: 'Rwanda Icon Collab' },
      { title: 'Kola', duration: '3:22', producer: 'Element EleéeH' },
      { title: 'SiKOSA (with Kevin Kade & Element)', duration: '3:18', producer: 'Element EleéeH' },
      { title: 'Vazi', duration: '3:31' },
    ],
  },
  {
    id: 'plenty-love',
    year: '2025',
    title: 'Plenty Love',
    subtitle: '2025–26 · 12-Track Studio LP + Inshallah',
    eraTag: 'THE NEW ERA',
    description:
      'Launched live at Kigali’s BK Arena on January 1, 2025, the 12-track studio album Plenty Love—followed by the record-breaking August 2026 hit Inshallah (1M+ views in 48 hours)—showcases The Ben at his richest vocal and songwriting peak.',
    image: '/images/theben-portrait.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=dlVQH8URpLQ',
    youtubeId: 'dlVQH8URpLQ',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    appleMusicUrl: 'https://music.apple.com/us/artist/the-ben/id399166635',
    digitalPriceUsd: 14,
    tracks: [
      { title: 'Inshallah (2026 Single)', duration: '3:28', youtubeId: 'dlVQH8URpLQ', note: '1M Views in 48h Record' },
      { title: 'Plenty', duration: '3:34', youtubeId: 'Tr4RjTFwjLc', note: 'Track 05 · Plenty Love' },
      { title: 'FOLOMiANA (with Chriss Eazy & Kevin Kade)', duration: '3:16', producer: 'Element EleéeH' },
      { title: "Inkuta Z'umutima", duration: '3:44', note: 'Track 01 · Plenty Love' },
      { title: 'My Name (ft. Kivumbi King)', duration: '3:41', note: 'Track 02 · Plenty Love' },
      { title: 'Ni Forever', duration: '3:56', note: 'Track 03 · Plenty Love' },
      { title: 'True Love', duration: '3:49', note: 'Track 04 · Plenty Love' },
      { title: 'Nana', duration: '3:29', note: 'Track 06 · Plenty Love' },
      { title: 'Icyizere (ft. Uncle Austin)', duration: '3:52', note: 'Track 07 · Plenty Love' },
      { title: 'Better', duration: '3:38', note: 'Track 08 · Plenty Love' },
      { title: 'Baby (ft. Marioo)', duration: '3:25', note: 'Track 09 · Tanzania Feature' },
      { title: 'ISI', duration: '3:40', note: 'Track 10 · Plenty Love' },
      { title: 'For You', duration: '3:47', note: 'Track 11 · Plenty Love' },
      { title: 'Madona', duration: '3:33', note: 'Track 12 · Plenty Love' },
    ],
  },
];

export const FULL_CATALOG: CatalogEntry[] = [
  {
    id: 'cat-inshallah',
    title: 'Inshallah',
    year: '2026',
    type: 'Solo Hit',
    milestone: 'Surpassed 1M+ YouTube views in 48h — fastest in Rwandan music history',
    youtubeId: 'dlVQH8URpLQ',
    youtubeUrl: 'https://www.youtube.com/watch?v=dlVQH8URpLQ',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 3,
  },
  {
    id: 'cat-plentylove',
    title: 'PLENTY LOVE (Studio Album · 12 Tracks)',
    year: '2025',
    type: 'Album / LP',
    featuredArtists: 'Kivumbi King, Uncle Austin, Marioo',
    milestone: 'Launched Jan 1, 2025 at BK Arena Kigali · Released Jan 31, 2025',
    youtubeId: 'Tr4RjTFwjLc',
    youtubeUrl: 'https://www.youtube.com/watch?v=Tr4RjTFwjLc',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 14,
  },
  {
    id: 'cat-folomiana',
    title: 'FOLOMiANA',
    year: '2025',
    type: 'East Africa Collab',
    featuredArtists: 'Chriss Eazy & Kevin Kade',
    producer: 'Element EleéeH · Mastered by Bob Pro',
    youtubeUrl: 'https://www.youtube.com/@TheBen3',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 2.5,
  },
  {
    id: 'cat-sikosa',
    title: 'SiKOSA',
    year: '2024',
    type: 'East Africa Collab',
    featuredArtists: 'Kevin Kade & Element EleéeH',
    producer: 'Element EleéeH',
    youtubeUrl: 'https://www.youtube.com/@TheBen3',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 2.5,
  },
  {
    id: 'cat-why',
    title: 'Why',
    year: '2022',
    type: 'East Africa Collab',
    featuredArtists: 'Diamond Platnumz (Tanzania)',
    milestone: 'Landmark Rwanda × Tanzania continental hit',
    youtubeId: '10tGnm2h9qQ',
    youtubeUrl: 'https://www.youtube.com/watch?v=10tGnm2h9qQ',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 3,
  },
  {
    id: 'cat-kola',
    title: 'Kola',
    year: '2021',
    type: 'Solo Hit',
    producer: 'Element EleéeH (Country / Monster Records)',
    youtubeUrl: 'https://www.youtube.com/@TheBen3',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 2.5,
  },
  {
    id: 'cat-vazi',
    title: 'Vazi & Suko',
    year: '2019',
    type: 'Solo Hit',
    milestone: 'Festival & dancefloor double-single run',
    youtubeUrl: 'https://www.youtube.com/@TheBen3',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 3.5,
  },
  {
    id: 'cat-cantgetenough',
    title: "Can't Get Enough",
    year: '2019',
    type: 'East Africa Collab',
    featuredArtists: 'Otile Brown (Kenya)',
    producer: 'Lick Lick · Mixed by Ihaji',
    youtubeUrl: 'https://www.youtube.com/@TheBen3',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 2.5,
  },
  {
    id: 'cat-losecontrol',
    title: 'Lose Control',
    year: '2018',
    type: 'East Africa Collab',
    featuredArtists: 'Meddy',
    milestone: 'Long-awaited reunion of Rwanda’s two biggest R&B voices',
    youtubeUrl: 'https://www.youtube.com/@TheBen3',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 2.5,
  },
  {
    id: 'cat-binkolera',
    title: 'Binkolera & This Is Love',
    year: '2017',
    type: 'East Africa Collab',
    featuredArtists: 'Sheebah Karungi & Rema Namakula (Uganda)',
    milestone: 'Chart-topping East African cross-border duets',
    youtubeUrl: 'https://www.youtube.com/@TheBen3',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 4,
  },
  {
    id: 'cat-habibi',
    title: 'Habibi',
    year: '2016',
    type: 'Solo Hit',
    producer: 'Pastor P',
    milestone: 'Signature acoustic Afro-R&B anthem across Africa & Europe',
    youtubeId: 'Fslmc3EVt-4',
    youtubeUrl: 'https://www.youtube.com/watch?v=Fslmc3EVt-4',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 3,
  },
  {
    id: 'cat-ntacyadutanya',
    title: 'Ntacyadutanya & Only You',
    year: '2015',
    type: 'PressOne Classic',
    featuredArtists: 'Priscillah · Ben Kayiranga',
    producer: 'Lick Lick',
    director: 'Cedru · Julien Bmjizzo',
    youtubeUrl: 'https://www.youtube.com/@TheBen3',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 4,
  },
  {
    id: 'cat-iminlove',
    title: "I'm in Love & I Can See",
    year: '2012',
    type: 'PressOne Classic',
    producer: 'PressOne Entertainment (Chicago)',
    director: 'Cedru',
    milestone: 'Earned inaugural Salax Award for Best Diaspora Artist',
    youtubeUrl: 'https://www.youtube.com/@TheBen3',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 4,
  },
  {
    id: 'cat-amahirwe',
    title: 'Amahirwe Yambere (LP)',
    year: '2009',
    type: 'Album / LP',
    milestone: 'Breakout album · Salax Best Afro R&B & Best Male Artist',
    youtubeUrl: 'https://www.youtube.com/@TheBen3',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 9,
  },
  {
    id: 'cat-newbeginning',
    title: 'New Beginning & Amaso Ku Maso',
    year: '2007',
    type: 'Album / LP',
    featuredArtists: 'With Green P (Nyumvira) · Kamichi (Zoubeda)',
    milestone: 'Debut studio project launching his Kigali rise',
    youtubeUrl: 'https://www.youtube.com/@TheBen3',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    digitalPriceUsd: 8,
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: 'EARLY YEARS',
    title: 'Kampala Roots & Kigali Choirs',
    location: 'Kampala · Kigali',
    detail:
      'Born on Jan 9 to Rwandan parents John Mbonimpa and Esther Mbabazi (second of six children), Benjamin Mugisha developed his soulful falsetto in Kigali church choirs alongside childhood friend Meddy and producer Lick Lick, while his younger brother Elia Rukundo (Green P) forged a career in Tuff Gang.',
  },
  {
    year: '2007 – 2009',
    title: 'Breakout & Salax Awards Sweep',
    location: 'Kigali, Rwanda',
    detail:
      'Following debut New Beginning (2007) and Amahirwe Yambere (2009), tracks like "Amaso Ku Maso" and "Ese Nibyo" swept the Salax Music Awards for Best Afro R&B Singer, Best Male Artist, and Song of the Year.',
  },
  {
    year: '2010 – 2014',
    title: 'PressOne Diaspora & United Nations Stage',
    location: 'Chicago & New York, USA',
    detail:
      'Relocated to the United States in 2010, co-founded PressOne Entertainment, won the historic 2012 Salax Best Diaspora Artist honor with "I’m in Love", and performed at UN Headquarters in NYC (2014).',
  },
  {
    year: '2016 – 2023',
    title: 'Habibi, Family & Continental Crowns',
    location: 'East Africa & Global',
    detail:
      'Delivered timeless hits "Habibi" (prod. Pastor P), "Lose Control" (ft. Meddy), and "Why" (ft. Diamond Platnumz) en route to HiPipo East Africa Best Artist. Married Pamela Uwicyeza in Kigali in August 2022 and welcomed daughter Icyeza Luna Mugisha Ora.',
  },
  {
    year: '2025 – 2026',
    title: 'Plenty Love LP, BK Arena & Inshallah Record',
    location: 'BK Arena, Kigali',
    detail:
      'Headlined sold-out Jan 1 New Year Groove shows at BK Arena (launching Plenty Love in 2025 and co-headlining with Bruce Melodie in 2026), took on Mission 2027 Health Ambassadorship, and broke Rwandan streaming records in Aug 2026 with "Inshallah" (1M+ views in 48 hours).',
  },
];

export const VENTURES: VentureItem[] = [
  {
    id: 'pressone',
    title: 'PressOne',
    subtitle: 'Label & Collective · Est. 2012',
    year: '2012 — PRESENT',
    description:
      'Co-founded by The Ben alongside Meddy, K8 Kavuyo, and director Cedru, PressOne Entertainment transformed Rwandan music in the diaspora—releasing classics like I Can See, Ko Nahindutse, Ntacyadutanya, and Habibi.',
    isCutout: true,
    primaryImage: '/images/theben-cutout.webp',
    highlights: [
      'Independent artist collective bridging Chicago, Kigali & East Africa',
      'Pioneered high-concept Rwandan music video production with Cedru',
      'Catalyst for The Ben’s historic Salax Diaspora Award run',
    ],
  },
  {
    id: 'new-year-groove',
    title: 'New Year Groove',
    subtitle: 'BK Arena Flagship · Kigali',
    year: '2025 — 2026',
    description:
      'The Ben’s signature January 1st live showcase at Kigali’s iconic 10,000-seat BK Arena—doubling as his Plenty Love album launch and uniting thousands with Otile Brown and Bruce Melodie.',
    primaryImage: '/images/stage-arena-gold.webp',
    secondaryImage: '/images/crowd-hands-glow.webp',
    highlights: [
      'Jan 1, 2025: Sold-out Plenty Love album launch at BK Arena',
      'Jan 1, 2026: Blockbuster Nu-Year Groove co-headline with Bruce Melodie',
      'Full live band arrangements with brass, acoustic guitar & choir harmonies',
    ],
  },
  {
    id: 'mission-2027',
    title: 'Mission 2027',
    subtitle: 'National Health Ambassador',
    year: 'ADVOCACY',
    description:
      'Appointed official goodwill ambassador for Mission 2027—led by Rwanda’s Ministry of Health and the Elekta Foundation to champion awareness and elimination of cervical and breast cancer.',
    primaryImage: '/images/kigali-night-lights.webp',
    secondaryImage: '/images/mic-stand-spotlight.webp',
    highlights: [
      'Partnering with Rwanda Ministry of Health & Elekta Foundation',
      'Amplifying early-screening awareness across Rwanda & Great Lakes region',
      'Using stadium platforms for community-wide public health outreach',
    ],
  },
  {
    id: 'un-headquarters',
    title: 'United Nations',
    subtitle: 'New York City Stage · 2014',
    year: 'GLOBAL DIPLOMACY',
    description:
      'Invited to perform at the United Nations Headquarters in New York during the 20th commemoration of the 1994 Genocide against the Tutsi—carrying Rwanda’s voice of healing to global diplomats.',
    primaryImage: '/images/backstage-corridor.webp',
    secondaryImage: '/images/stage-silhouette-smoke.webp',
    highlights: [
      'Performed live at UN General Assembly / Headquarters in New York',
      'Represented Rwandan youth resilience on the international stage',
      'Bridge-builder between cultural artistry and national remembrance',
    ],
  },
  {
    id: 'east-africa-collaborations',
    title: 'East Africa Link',
    subtitle: 'Cross-Border Sound',
    year: '2016 — 2026',
    description:
      'From Diamond Platnumz and Marioo in Tanzania to Sheebah, Rema Namakula, and B2C in Uganda, and Otile Brown in Kenya—The Ben engineered an East African R&B-Afropop blueprint.',
    primaryImage: '/images/guitar-studio-warm.webp',
    secondaryImage: '/images/vinyl-gold-edition.webp',
    highlights: [
      'HiPipo Music Awards winner for East Africa Best Artist',
      'Hits with Diamond Platnumz ("Why"), Marioo ("Baby"), Sheebah ("Binkolera")',
      'Celebrated duets with Meddy ("Lose Control") and Kivumbi King ("My Name")',
    ],
  },
  {
    id: 'world-diaspora',
    title: 'Global Stages',
    subtitle: 'Rwanda to Dallas & Brussels',
    year: 'WORLD TOURING',
    description:
      'Whether commanding stadium crowds in Nyagatare and Kigali or headline convention halls in Dallas, Brussels, London, and across North America, The Ben carries home into every venue.',
    primaryImage: '/images/stage-silhouette-smoke.webp',
    secondaryImage: '/images/stage-arena-gold.webp',
    highlights: [
      'Headlined Rwanda Convention diaspora showcases in Dallas, Texas',
      'Regional Rwandan concert runs from Kigali to Nyagatare',
      'Uniting global diaspora communities through Kinyarwanda & English soul',
    ],
  },
];

export const GIVING_STRIPS: GivingStrip[] = [
  {
    id: 'crowd',
    title: 'Light My Candle',
    caption: 'Supporting vulnerable students & youth with school supplies and direct care.',
    image: '/images/crowd-hands-glow.webp',
  },
  {
    id: 'mission',
    title: 'Mission 2027',
    caption: 'National ambassador advancing cancer screening awareness across Rwanda.',
    image: '/images/stage-arena-gold.webp',
  },
  {
    id: 'arena',
    title: 'Kigali Unity',
    caption: 'Bringing families and generations together each New Year at BK Arena.',
    image: '/images/kigali-night-lights.webp',
  },
  {
    id: 'un-stage',
    title: 'United Nations',
    caption: 'Carrying hope, remembrance, and Rwandan heritage to NYC headquarters.',
    image: '/images/backstage-corridor.webp',
  },
  {
    id: 'craft',
    title: 'Next Generation',
    caption: 'Mentoring emerging East African producers, songwriters, and vocalists.',
    image: '/images/guitar-studio-warm.webp',
  },
];

export const POLAROIDS: PolaroidItem[] = [
  {
    id: 'p1',
    caption: 'BK Arena · New Year Groove',
    image: '/images/stage-arena-gold.webp',
    rotation: -2.5,
    widthScale: 0.92,
    topOffset: 0.05,
  },
  {
    id: 'p2',
    caption: 'Kigali studio · Plenty Love',
    image: '/images/theben-portrait.webp',
    rotation: 3.1,
    widthScale: 1.0,
    topOffset: 0.1,
  },
  {
    id: 'p3',
    caption: 'Hands up for Habibi',
    image: '/images/crowd-hands-glow.webp',
    rotation: -3.3,
    widthScale: 1.13,
    topOffset: 0.28,
  },
  {
    id: 'p4',
    caption: 'Acoustic strings & gold mic',
    image: '/images/guitar-studio-warm.webp',
    rotation: 4.2,
    widthScale: 0.92,
    topOffset: 0,
  },
  {
    id: 'p5',
    caption: 'Soundcheck in Kigali',
    image: '/images/mic-stand-spotlight.webp',
    rotation: -2.2,
    widthScale: 1.0,
    topOffset: 0.12,
  },
  {
    id: 'p6',
    caption: 'Tunnel walkout before encore',
    image: '/images/backstage-corridor.webp',
    rotation: 4.4,
    widthScale: 1.17,
    topOffset: 0.22,
  },
  {
    id: 'p7',
    caption: 'City lights over Remera',
    image: '/images/kigali-night-lights.webp',
    rotation: -3.0,
    widthScale: 0.95,
    topOffset: 0.06,
  },
  {
    id: 'p8',
    caption: 'Gold pressing · 2025 LP',
    image: '/images/vinyl-gold-edition.webp',
    rotation: 2.6,
    widthScale: 1.05,
    topOffset: 0.18,
  },
  {
    id: 'p9',
    caption: 'Spotlights through stage mist',
    image: '/images/stage-silhouette-smoke.webp',
    rotation: -1.8,
    widthScale: 1.08,
    topOffset: 0.08,
  },
];

export const TOUR_EVENTS: TourEvent[] = [
  {
    id: 'nu-year-groove-2026',
    date: 'JAN 01',
    title: 'The Nu-Year Groove (Flagship Arena Edition)',
    venue: 'BK Arena',
    city: 'Kigali, Rwanda',
    region: 'East Africa',
    status: 'Landmark Headline',
    note: '10,000-capacity Kigali flagship concert uniting East African R&B & Afropop icons.',
    image: '/images/stage-arena-gold.webp',
    ticketTiers: [
      { id: 'ga', label: 'General Arena', priceUsd: 25, perks: 'Main arena seated/standing admission' },
      { id: 'gold', label: 'Golden Circle', priceUsd: 65, perks: 'Front-of-stage pit + fast-lane entry' },
      { id: 'vip', label: 'VIP Meet & Greet', priceUsd: 180, perks: 'Soundcheck access, signed poster & photo with The Ben' },
    ],
  },
  {
    id: 'plenty-love-east-africa',
    date: 'SPRING 2027',
    title: 'Plenty Love Live — Regional Tour',
    venue: 'Kigali · Kampala · Dar es Salaam',
    city: 'East Africa Circuit',
    region: 'East Africa',
    status: 'Upcoming',
    note: 'Full live band showcase featuring album classics, Why, Habibi, and Inshallah.',
    image: '/images/crowd-hands-glow.webp',
    ticketTiers: [
      { id: 'ga', label: 'General Admission', priceUsd: 30, perks: 'Standard festival pass' },
      { id: 'gold', label: 'Golden Circle', priceUsd: 75, perks: 'Front stage access + commemorative wristband' },
      { id: 'vip', label: 'VIP Lounge & Soundcheck', priceUsd: 195, perks: 'VIP terrace, hospitality & meet-and-greet' },
    ],
  },
  {
    id: 'rwanda-diaspora-dallas',
    date: 'SUMMER 2027',
    title: 'Diaspora Convention Headline',
    venue: 'Convention Center Stage',
    city: 'Dallas, TX · North America',
    region: 'Diaspora',
    status: 'Special Showcase',
    note: 'Celebrating Rwandan heritage with the North American diaspora community.',
    image: '/images/kigali-night-lights.webp',
    ticketTiers: [
      { id: 'ga', label: 'General Pass', priceUsd: 45, perks: 'Evening concert hall admission' },
      { id: 'gold', label: 'Front Orchestra', priceUsd: 95, perks: 'Reserved front rows + tour program' },
      { id: 'vip', label: 'Patron VIP Table', priceUsd: 240, perks: 'VIP lounge, early entry & backstage photo' },
    ],
  },
  {
    id: 'brussels-europe-night',
    date: 'AUTUMN 2027',
    title: 'Afro-R&B Acoustic & Arena Night',
    venue: 'Brussels · London Stages',
    city: 'Europe Diaspora Circuit',
    region: 'Diaspora',
    status: 'Upcoming',
    note: 'Intimate acoustic rearrangements alongside high-energy Afrobeats anthems.',
    image: '/images/stage-silhouette-smoke.webp',
    ticketTiers: [
      { id: 'ga', label: 'Standard Balcony', priceUsd: 40, perks: 'Main hall concert admission' },
      { id: 'gold', label: 'Golden Floor', priceUsd: 85, perks: 'Close stage floor view' },
      { id: 'vip', label: 'VIP Soundcheck Experience', priceUsd: 210, perks: 'Acoustic rehearsal viewing + signed vinyl' },
    ],
  },
];

export const PREVIEW_TRACKS: PreviewTrack[] = [
  {
    id: 'inshallah',
    title: 'Inshallah',
    era: '2026 Single · 1M in 48h',
    year: '2026',
    tempoBpm: 96,
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 349.23],
    ],
    youtubeId: 'dlVQH8URpLQ',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    youtubeUrl: 'https://www.youtube.com/watch?v=dlVQH8URpLQ',
  },
  {
    id: 'plenty',
    title: 'Plenty',
    era: 'Plenty Love LP',
    year: '2025',
    tempoBpm: 102,
    chords: [
      [293.66, 349.23, 440.0, 523.25],
      [196.0, 246.94, 293.66, 349.23],
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 277.18, 329.63, 392.0],
    ],
    youtubeId: 'Tr4RjTFwjLc',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    youtubeUrl: 'https://www.youtube.com/watch?v=Tr4RjTFwjLc',
  },
  {
    id: 'why',
    title: 'Why (ft. Diamond Platnumz)',
    era: 'East Africa Wave',
    year: '2022',
    tempoBpm: 94,
    chords: [
      [233.08, 293.66, 349.23, 440.0],
      [196.0, 233.08, 293.66, 349.23],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 392.0],
    ],
    youtubeId: '10tGnm2h9qQ',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    youtubeUrl: 'https://www.youtube.com/watch?v=10tGnm2h9qQ',
  },
  {
    id: 'habibi',
    title: 'Habibi',
    era: 'Global Crossover · Prod. Pastor P',
    year: '2016',
    tempoBpm: 88,
    chords: [
      [246.94, 293.66, 369.99, 440.0],
      [164.81, 196.0, 246.94, 293.66],
      [220.0, 277.18, 329.63, 392.0],
      [293.66, 369.99, 440.0, 554.37],
    ],
    youtubeId: 'Fslmc3EVt-4',
    spotifyUrl: 'https://open.spotify.com/artist/3qZ21W2wW49m8u3jH0BwRz',
    youtubeUrl: 'https://www.youtube.com/watch?v=Fslmc3EVt-4',
  },
];

export const AWARDS: AwardItem[] = [
  {
    year: '2026',
    title: '1M+ YouTube Views in 48 Hours',
    category: 'Rwandan Streaming Record ("Inshallah")',
    detail: 'Fastest Rwandan music video to reach one million views, surpassing the previous record.',
  },
  {
    year: '2025–26',
    title: 'BK Arena Flagship Headliner',
    category: 'Live Milestones',
    detail: 'Sold-out Plenty Love album launch & The Nu-Year Groove at Kigali’s 10,000-seat arena.',
  },
  {
    year: '2023',
    title: 'HiPipo Music Awards',
    category: 'East Africa Best Artist',
    detail: 'Recognized for uniting Rwandan, Ugandan, Kenyan, and Tanzanian airwaves.',
  },
  {
    year: '2012',
    title: 'Salax Music Awards',
    category: 'Best Artist in the Diaspora',
    detail: 'Historic inaugural recipient following the breakout anthem "I’m in Love".',
  },
  {
    year: '2008–11',
    title: 'Salax Music Awards (3×)',
    category: 'Best Afro R&B · Best Male · Song of the Year',
    detail: 'Dominated consecutive Rwandan music award cycles from Amahirwe Yambere onward.',
  },
];

export const INITIAL_FAN_NOTES: FanNote[] = [
  {
    id: 'fn-1',
    author: 'Aline U.',
    city: 'Kigali, Rwanda',
    favoriteSong: 'Inshallah',
    message: 'BK Arena singing every lyric back to you on January 1st is a memory Kigali will never forget.',
    date: 'BK Arena Crowd',
  },
  {
    id: 'fn-2',
    author: 'Moses K.',
    city: 'Kampala, Uganda',
    favoriteSong: 'Binkolera / Habibi',
    message: 'From Habibi to Why and Plenty Love — your melodies soundtrack every wedding in East Africa.',
    date: 'East Africa Fan',
  },
  {
    id: 'fn-3',
    author: 'Diane N.',
    city: 'Brussels, Belgium',
    favoriteSong: "I'm in Love",
    message: 'PressOne era kept all of us in the diaspora connected to home. Pure timeless R&B.',
    date: 'Diaspora Circle',
  },
];
