import type { MotionGridSpec } from './components/MotionGrid'
import type { LaptopSpec } from './components/LaptopScroll'
import noxusConstruct from './constructs/noxus'

export type Category = 'Brand' | 'Product' | 'Web'

export type Project = {
  slug: string
  title: string
  tagline: string
  client: string
  year: string
  role: string
  categories: Category[]
  summary: string
  challenge: string
  approach: string[]
  deliverables: string[]
  outcome: string
  cover: { bg: string; fg: string; mark: string }
  /** Cloudinary public ID or full image link for the cover */
  image?: string
  /** Extra images shown in the case study gallery */
  gallery?: string[]
  /** Cover built as a moving grid of the project's visuals */
  grid?: MotionGridSpec
  /** Cover that cuts quickly through these images (used instead of a grid) */
  slides?: string[]
  /** Cover: a still laptop mockup with the site scrolling on its screen */
  laptop?: LaptopSpec
  /** Short looping motion clip for the hero card stack (Cloudinary video ID or .mp4 link) */
  motion?: string
  link?: { label: string; href: string }
  featured?: boolean
}

export const profile = {
  name: 'Olamide',
  fullName: 'Opeoluwa Mustapha Olamide',
  title: 'Brand Identity & Product Designer',
  location: 'Lagos, Nigeria',
  studio: 'Inertia Studio',
  email: 'inertia.stdio@gmail.com',
  whatsapp: '2348106139399',
  cv: '/Olamide-CV.pdf',
  /** Your Cal.com event path, e.g. 'olamide/30min'. Leave empty to use the built-in request form. */
  calLink: 'inertiastudios/30min',
  /** Cloudinary public ID or link for your portrait */
  portrait: '/olamide.webp',
  /** Cloudinary public IDs or links for the About page reel */
  reels: [] as string[],
  role: 'Brand & Product Designer',
  years: '4+ Yrs',
  base: 'Lagos · Remote',
}

export const socials = [
  { label: 'Behance', handle: '/inertiastdio', href: 'https://www.behance.net/inertiastdio' },
  { label: 'LinkedIn', handle: '/in/inertiastdio', href: 'https://www.linkedin.com/in/inertiastdio' },
  { label: 'Instagram', handle: '@inertiastudio_ng', href: 'https://www.instagram.com/inertiastudio_ng' },
  { label: 'X', handle: '@Inertiastudiong', href: 'https://x.com/Inertiastudiong' },
  { label: 'GitHub', handle: '/Olamidepy', href: 'https://github.com/Olamidepy' },
  { label: 'Facebook', handle: '/opeoluwa.mustapha.2025', href: 'https://www.facebook.com/opeoluwa.mustapha.2025' },
]

export const stats = [
  { value: '4+', label: 'Years designing brands and products' },
  { value: '10+', label: 'Products and websites shipped' },
  { value: '110+', label: 'Pull requests merged in open source' },
  { value: '50+', label: 'Open source repositories contributed to' },
]

/** Open source work on GitHub (merged pull requests, counted from GitHub in Dec 2026). */
export const openSource = {
  profile: 'https://github.com/Olamidepy',
  merged: 117,
  repos: 51,
  since: 'April 2026',
  top: [
    { repo: 'ceejaylaboratory/AnchorPoint', prs: 10 },
    { repo: 'SoroLabs/soroscope', prs: 9 },
    { repo: 'Sorokit/ui', prs: 7 },
    { repo: 'benelabs/pulsar', prs: 4 },
    { repo: 'soroventures/SoroMint', prs: 4 },
    { repo: 'Obiajulu-gif/vaultquest-archive', prs: 4 },
  ],
}

/** Brand grids shown in the hero card stack. `motion` plays instead of the image when set. */
export type Showcase = {
  title: string
  tag: string
  image: string
  /** Short looping clip that plays instead of the image */
  motion?: string
  /** Tall UI screen that scrolls up inside the card */
  scroll?: boolean
  /** Seconds the card stays on top (default 1.8, clips 4) */
  hold?: number
  slug?: string
}

export const showcase: Showcase[] = [
  { title: 'Selected work', tag: 'Brand reel', image: '/work/reel.jpg', motion: '/work/reel.mp4' },
  { title: 'Spotlight', tag: 'UI design', image: '/work/spotlight-ui.webp', scroll: true, hold: 5.5, slug: 'spotlight' },
  { title: 'Spotlight', tag: 'Brand · Product', image: '/work/spotlight.webp', slug: 'spotlight' },
  { title: 'Stackwise', tag: 'Brand · Product', image: '/work/stackwise-cover.webp' },
  { title: 'Stackwise', tag: 'App screens', image: '/work/stackwise-screens.webp', motion: '/work/stackwise-screens.mp4', hold: 4.5 },
  { title: 'Stackwise', tag: 'The problem', image: '/work/stackwise-problem.jpg' },
  { title: 'Stackwise', tag: 'The approach', image: '/work/stackwise-approach.webp' },
  { title: 'Stackwise', tag: 'Social', image: '/work/stackwise-stories.jpg' },
  { title: 'Neon Noir', tag: 'Brand identity', image: '/work/neon-noir.webp' },
  { title: 'Titó', tag: 'Brand identity', image: '/work/tito.jpg' },
  { title: 'Àṣàkẹ́', tag: 'Brand identity', image: '/work/asake.jpg' },
  { title: 'Silo', tag: 'Brand identity', image: '/work/silo.jpg' },
  { title: 'Lumin', tag: 'Brand identity', image: '/work/lumin.webp' },
  { title: 'Fold', tag: 'Brand identity', image: '/work/fold.webp' },
  { title: 'Aayu', tag: 'Brand identity', image: '/work/aayu.jpg' },
  { title: 'SevisPNG', tag: 'Brand identity', image: '/work/sevispng.jpg' },
]

export const projects: Project[] = [
  {
    slug: 'stackwise',
    title: 'Stackwise',
    tagline: "Savings app for personal and shared goals",
    client: 'Stackwise',
    year: '2026',
    role: 'Brand & Product Designer',
    categories: ['Brand', 'Product'],
    summary: "Identity and mobile app for Stackwise, a savings app where every goal is a stack that grows on its own, alone or with friends.",
    challenge: "Most savings apps feel like a bank statement, so people open them once and forget them. Stackwise had to make putting money away feel like progress you want to check, and want to show off.",
    approach: [
      "Turned the name into the mark: three stacked bars that read as layers of savings, set in lime on a deep green.",
      "Put the goal at the centre of every screen, with weekly auto save, a clear progress number and shared goals friends can join.",
      "Designed story templates so users post the moment a goal is reached, which turns each win into a referral.",
    ],
    deliverables: ['Visual identity', 'Mobile app UI', 'Design system', 'Social templates'],
    outcome: "A brand loud enough for a crowded app store and an app built around one habit: watching the stack grow.",
    cover: { bg: '#0f2b27', fg: '#d9f99d', mark: 'Stackwise' },
    image: '/work/stackwise-cover.webp',
    grid: {
      bg: '#0f2b27',
      tiles: [
        { area: [1, 1, 7, 4], kind: 'image', src: '/work/stackwise/cover.webp', move: 'pan-left' },
        { area: [8, 1, 12, 7], kind: 'carousel', bg: '#d6f20f', items: ['/work/stackwise/story-1.webp', '/work/stackwise/story-2.webp', '/work/stackwise/story-3.webp'] },
        { area: [1, 5, 4, 12], kind: 'image', src: '/work/stackwise/girls.webp', move: 'pan-up' },
        { area: [5, 5, 7, 9], kind: 'image', src: '/work/stackwise/phone-hand.webp', move: 'float' },
        { area: [5, 10, 7, 12], kind: 'image', src: '/work/stackwise/brand-panel.webp', move: 'zoom' },
        { area: [8, 8, 12, 12], kind: 'video', src: '/work/stackwise-screens.mp4' },
      ],
    },
    featured: true,
  },
  {
    slug: 'spotlight',
    title: 'Spotlight',
    tagline: "Campus event finder app for students",
    client: 'Campus event platform',
    year: '2026',
    role: 'Brand & Product Designer',
    categories: ['Brand', 'Product'],
    summary: "Identity and mobile app for Spotlight, an event finder that shows students what is happening around campus, matched to what they care about.",
    challenge: "On campus, events live in group chats, flyers and word of mouth, so most students hear about them the day after. Spotlight needed a name students would remember and an app that answers one question fast: what is on tonight?",
    approach: [
      "Interviewed students about how they actually hear about events, then built personas from what they said.",
      "Mapped discovery, saving and RSVP flows, and tested them in wireframes before any colour went on.",
      "Drew a spotlight beam into the logo and gave each event type its own colour tag, so the feed scans at a glance.",
      "Wrapped it in a design system that scales from the app to merch, posters and the hat.",
    ],
    deliverables: ['Visual identity', 'User research', 'Personas and flows', 'Wireframes', 'High fidelity UI', 'Design system'],
    outcome: "A campus calendar that fits in a pocket, and a brand bright enough to be seen on a noticeboard.",
    cover: { bg: '#ff5a1f', fg: '#0b0b0b', mark: 'Spotlight' },
    image: '/work/spotlight.webp',
    grid: {
      bg: '#ffffff',
      tiles: [
        {
          area: [1, 1, 7, 5],
          kind: 'layers',
          src: '/work/spotlight/layers/logo-bg.webp',
          size: [2000, 1328],
          layers: [
            { x: 380, y: 600, w: 1220, h: 340, src: '/work/spotlight/layers/logo-word.webp', anim: 'breathe' },
            { x: 733, y: 689, w: 184, h: 184, src: '/work/spotlight/layers/logo-sun.webp', anim: 'spin' },
            { x: 1662, y: 171, w: 263, h: 72, rot: 20, pill: { text: 'Meetups', color: '#f64f36' }, anim: 'bob' },
            { x: -150, y: 250, w: 240, h: 72, rot: 20, pill: { text: 'Workshops', color: '#4b58fc' }, anim: 'bob2', delay: 0.6 },
            { x: -110, y: 1030, w: 260, h: 72, rot: -20, pill: { text: 'Hackathon', color: '#13b86b' }, anim: 'bob', delay: 1.1 },
            { x: 1800, y: 1100, w: 260, h: 72, rot: -20, pill: { text: 'Seminar', color: '#ffa51e' }, anim: 'bob2', delay: 0.3 },
          ],
        },
        { area: [8, 1, 12, 12], kind: 'scroll', src: '/work/spotlight/ui.webp' },
        { area: [1, 6, 7, 9], kind: 'image', src: '/work/spotlight/tablet.webp', move: 'zoom' },
        { area: [1, 10, 3, 12], kind: 'layers', src: '/work/spotlight/layers/hat-bg.webp', size: [1000, 738], layers: [
          { x: 773, y: 107, w: 177, h: 81, src: '/work/spotlight/layers/hat-seminar-purple.webp', anim: 'bob' },
          { x: 55, y: 181, w: 162, h: 93, src: '/work/spotlight/layers/hat-seminar-yellow.webp', anim: 'bob2', delay: 0.5 },
          { x: 536, y: 572, w: 213, h: 110, src: '/work/spotlight/layers/hat-hackathon.webp', anim: 'bob', delay: 0.9 },
          { x: 828, y: 585, w: 172, h: 90, src: '/work/spotlight/layers/hat-meetups.webp', anim: 'bob2', delay: 0.2 },
          { x: 315, y: 646, w: 176, h: 91, src: '/work/spotlight/layers/hat-parties.webp', anim: 'drift', delay: 1.3 },
        ] },
        { area: [4, 10, 5, 12], kind: 'image', src: '/work/spotlight/phone.webp', move: 'pan-up' },
        { area: [6, 10, 7, 12], kind: 'sunburst' },
      ],
    },
    link: { label: 'See the full project on Behance', href: 'https://www.behance.net/gallery/250661099/Spotlight-Visual-Identity-UIUx-Design' },
    featured: true,
  },
  {
    slug: 'owl',
    title: 'Owl',
    tagline: "Web app that explains any crypto wallet",
    client: 'AI wallet explainer',
    year: '2026',
    role: 'Brand, UI/UX & Frontend',
    categories: ['Brand', 'Product', 'Web'],
    summary: "Brand, interface and build for Owl, a web app that reads any crypto wallet and explains it in plain English, with risk flags, charts, an activity heatmap and decoded transactions.",
    challenge: "Wallet data is public, but it is a wall of hashes and numbers. Owl had to make a stranger’s wallet readable in seconds for a newcomer, without boring the people who trade every day.",
    approach: [
      "Gave it a calm, warm look on purpose, because crypto tools usually shout.",
      "Led every result with a short plain English summary, and kept the raw detail one tap below it.",
      "Built the frontend myself, including the charts, the risk flags and the activity heatmap.",
    ],
    deliverables: ['Brand identity', 'UI/UX', 'Data visualisation', 'Frontend build'],
    outcome: "Paste an address and you know who you are dealing with before you finish your coffee.",
    cover: { bg: '#f2efe9', fg: '#0b0b0b', mark: 'Owl' },
    image: '/work/owl/laptop.webp',
    laptop: {
      mock: '/work/owl/laptop.webp',
      size: [1200, 800],
      quad: [[174, 155], [684, 17], [790, 431], [278, 590]],
      page: '/work/owl/page.webp',
      pageSize: [1366, 5040],
      duration: 40,
    },
    link: { label: 'Visit the live site', href: 'https://www.owlxyz.site/' },
    featured: true,
  },
  {
    slug: 'asa-tech',
    title: 'ASA Tech System',
    tagline: "Identity for an IT infrastructure company",
    client: 'System architecture & IT infrastructure',
    year: '2025',
    role: 'Brand Designer',
    categories: ['Brand'],
    summary: "Logo, identity, voice and guidelines for ASA Tech System, a company that designs system architecture, automation, software and IT infrastructure.",
    challenge: "ASA sells to engineers who want depth and to business leaders who want confidence. The brand had to look exact enough for the first group and plain enough for the second.",
    approach: [
      'Built the mark on symmetry: an upright A and an inverted A, with an S formed between them, a picture of systems connecting and holding each other in balance.',
      'Paired Nasalization, a sleek geometric display face, with Poppins for clean, readable text across screen and print.',
      'Set a palette of deep blues (Nox Blue and Caelum) lifted by Azure and Aether accents, with Cloud White and Obsidian Mist for contrast.',
      'Wrote a voice that is confident, clear and human, so technical ideas land without losing their depth.',
    ],
    deliverables: ['Logo and rationale', 'Visual identity', 'Typography', 'Colour palette', 'Brand voice', 'Brand guidelines'],
    outcome:
      'An identity that speaks to technical and non technical audiences alike, and presents ASA as a credible, forward thinking technology partner.',
    cover: { bg: '#1d3cf5', fg: '#f2efe9', mark: 'ASA' },
    image: '/work/asa/office.webp',
    grid: {
      bg: '#0a0d33',
      tiles: [
        { area: [1, 1, 5, 6], kind: 'layers', src: '/work/asa/layers/office-bg.webp', size: [2000, 1286], layers: [
          { x: 719, y: 423, w: 82, h: 91, src: '/work/asa/layers/office-mark-l.webp', anim: 'split-l' },
          { x: 771, y: 423, w: 83, h: 91, src: '/work/asa/layers/office-mark-r.webp', anim: 'split-r' },
          { x: 852, y: 430, w: 326, h: 78, src: '/work/asa/layers/office-word.webp', anim: 'breathe' },
        ] },
        { area: [6, 1, 12, 6], kind: 'construct', construct: {
          viewBox: '90 60 1010 650',
          pieces: [
            { pts: [[155, 322], [155, 367], [352, 372], [480, 268], [480, 116], [423, 116]] },
            { pts: [[511, 116], [566, 116], [836, 318], [836, 372], [637, 367], [511, 268]] },
            { pts: [[352, 372], [548, 376], [678, 483], [678, 660], [622, 660], [352, 430]] },
            { pts: [[708, 487], [836, 372], [1034, 376], [1034, 427], [764, 660], [708, 657]] },
          ],
          labels: [
            { x: 262, y: 200, text: '99.28mm', rot: -38 },
            { x: 735, y: 200, text: '99.28mm', rot: 38 },
            { x: 440, y: 560, text: '99.28mm', rot: 40 },
            { x: 950, y: 560, text: '99.28mm', rot: -40 },
            { x: 450, y: 96, text: '16.66mm' },
            { x: 540, y: 96, text: '16.66mm' },
            { x: 255, y: 400, text: '57.32mm' },
            { x: 940, y: 350, text: '57.32mm' },
          ],
        } },
        { area: [1, 7, 4, 12], kind: 'image', src: '/work/asa/social.webp', move: 'float' },
        { area: [5, 7, 7, 9], kind: 'layers', src: '/work/asa/layers/stickers-bg.webp', size: [2000, 1286], layers: [
          { x: 1006, y: 335, w: 192, h: 80, src: '/work/asa/layers/sticker-top.webp', anim: 'bob' },
          { x: 710, y: 527, w: 718, h: 270, src: '/work/asa/layers/sticker-word.webp', anim: 'drift', delay: 0.4 },
          { x: 1070, y: 898, w: 248, h: 116, src: '/work/asa/layers/sticker-bottom.webp', anim: 'bob2', delay: 0.8 },
        ] },
        { area: [5, 10, 7, 12], kind: 'layers', src: '/work/asa/layers/jacket-bg.webp', size: [2000, 1286], layers: [
          { x: 971, y: 824, w: 60, h: 44, src: '/work/asa/layers/jacket-tl.webp', anim: 'split-tl' },
          { x: 1030, y: 825, w: 56, h: 48, src: '/work/asa/layers/jacket-tr.webp', anim: 'split-tr' },
          { x: 1003, y: 866, w: 55, h: 53, src: '/work/asa/layers/jacket-bl.webp', anim: 'split-bl' },
          { x: 1058, y: 871, w: 59, h: 49, src: '/work/asa/layers/jacket-br.webp', anim: 'split-br' },
          { x: 1115, y: 841, w: 357, h: 98, src: '/work/asa/layers/jacket-word.webp', anim: 'breathe' },
        ] },
        { area: [8, 7, 10, 9], kind: 'image', src: '/work/asa/stationery.webp', move: 'pan-left' },
        { area: [8, 10, 10, 12], kind: 'image', src: '/work/asa/notebook.webp', move: 'zoom' },
        { area: [11, 7, 12, 12], kind: 'image', src: '/work/asa/tape.webp', move: 'pan-up' },
      ],
    },
    link: { label: 'See the full project on Behance', href: 'https://www.behance.net/gallery/229260985/ASA-Brand-Visual-Identity-Design' },
    featured: true,
  },
  {
    slug: 'noxus',
    title: 'Noxus',
    tagline: "Identity for a gym and fitness brand",
    client: 'Gym and fitness brand',
    year: '2024',
    role: 'Brand Designer',
    categories: ['Brand'],
    summary: "Identity for Noxus, a gym brand named after the Latin \"nox\", built for people who come to push past their limits.",
    challenge: "Gym brands all shout in the same red and black. Noxus needed the same intensity with more discipline, and a mark that works on a dumbbell, a billboard and an app icon.",
    approach: [
      'Took the name from the Latin root "nox", a nod to power and intensity.',
      'Fused the letter N with two dumbbells, so the mark reads as both the name and what the brand is for.',
      'Paired it with Neuropol XG, a geometric face with a sharp, forward feel.',
      'Kept the palette to yellow for energy, black for power and white for clarity.',
      'Carried the system across signage, billboards, apparel, merchandise, stationery and the app.',
    ],
    deliverables: ['Logo', 'Visual identity', 'Colour system', 'Signage', 'Apparel', 'Merchandise', 'App icon'],
    outcome: "One mark that does both jobs: you read the name and see the gym in the same glance.",
    cover: { bg: '#070707', fg: '#ffb600', mark: 'Noxus' },
    image: '/work/noxus/billboard.webp',
    grid: {
      bg: '#070707',
      tiles: [
        { area: [1, 1, 7, 5], kind: 'layers', src: '/work/noxus/layers/bb-bg.webp', size: [2000, 1354], layers: [
          { x: 155, y: 347, w: 821, h: 360, src: '/work/noxus/layers/bb-line-top.webp', anim: 'wipe' },
          { x: 155, y: 645, w: 782, h: 279, src: '/work/noxus/layers/bb-line-bottom.webp', anim: 'wipe', delay: 0.35 },
          { x: 1586, y: 468, w: 73, h: 46, src: '/work/noxus/layers/bb-mark-a.webp', anim: 'split-tl' },
          { x: 1592, y: 494, w: 73, h: 46, src: '/work/noxus/layers/bb-mark-b.webp', anim: 'split-br' },
        ] },
        { area: [8, 1, 12, 5], kind: 'construct', construct: noxusConstruct },
        { area: [1, 6, 3, 12], kind: 'image', src: '/work/noxus/bottle.webp', move: 'float' },
        { area: [4, 6, 9, 8], kind: 'layers', src: '/work/noxus/layers/gym-bg.webp', size: [2000, 816], layers: [
          { x: 189, y: 316, w: 503, h: 92, src: '/work/noxus/layers/gym-word.webp', anim: 'breathe' },
          { x: 702, y: 310, w: 109, h: 67, src: '/work/noxus/layers/gym-mark-a.webp', anim: 'split-tr' },
          { x: 711, y: 349, w: 109, h: 66, src: '/work/noxus/layers/gym-mark-b.webp', anim: 'split-bl' },
        ] },
        { area: [10, 6, 12, 12], kind: 'image', src: '/work/noxus/watch.webp', move: 'pan-up' },
        { area: [4, 9, 6, 12], kind: 'image', src: '/work/noxus/caps.webp', move: 'zoom' },
        { area: [7, 9, 9, 12], kind: 'image', src: '/work/noxus/tape.webp', move: 'pan-left' },
      ],
    },
    gallery: ['/work/noxus/gym.webp', '/work/noxus/palette.webp', '/work/noxus/poster.webp', '/work/noxus/banner.webp', '/work/noxus/stationery.webp', '/work/noxus/app.webp', '/work/noxus/woman.webp', '/work/noxus/jacket.webp', '/work/noxus/lanyard.webp', '/work/noxus/phone.webp'],
    featured: true,
    link: { label: 'See the full project on Behance', href: 'https://www.behance.net/gallery/214308993/Noxus-Visual-Identity' },
  },
  {
    slug: 'lumin',
    title: 'Lumin',
    tagline: "Identity for a modern furniture brand",
    client: 'Furniture brand',
    year: '2026',
    role: 'Brand Designer',
    categories: ['Brand'],
    summary: 'Brand and visual identity for Lumin, a modern furniture brand where form is intentional, structure is deliberate and every object feels calm in its space.',
    challenge: "Furniture brands usually land on one side: cold and technical, or soft and forgettable. Lumin had to feel as carefully built as its pieces, and still feel at home in a living room.",
    approach: [
      'Borrowed from architecture: proportion, balance, material honesty and the quiet confidence of well considered design.',
      'Drew a logotype with controlled curves on a solid geometry, built to sit comfortably on physical products and in digital spaces.',
      'Kept this first execution deliberately minimal, focused on a clear visual direction that turns the brand philosophy into form.',
      'Paired warm wood tones and a deep brown with olive and off white for a calm, natural palette.',
    ],
    deliverables: ['Logotype', 'Visual direction', 'Colour system', 'Brand applications'],
    outcome: "A first chapter that sets the direction. The full system, with product applications and wider visuals, comes next.",
    cover: { bg: '#3a3b38', fg: '#f2efe9', mark: 'Lumin' },
    image: '/work/lumin/board.webp',
    laptop: {
      mock: '/work/lumin/laptop.webp',
      size: [1200, 800],
      quad: [[270.8, 82.7], [944.1, 81.7], [945.6, 514.6], [270.4, 516.1]],
      screen: 1.556,
      view: [230, 50, 756, 567],
      overlay: { src: '/work/lumin/notch.webp', x: 560, y: 76, w: 95, h: 28 },
      grid: {
        bg: '#3a3b38',
        tiles: [
          { area: [1, 1, 6, 7], kind: 'layers', src: '/work/lumin/layers/hero-logo-bg.webp', size: [853, 560], layers: [
            { x: 215, y: 246, w: 415, h: 100, src: '/work/lumin/layers/hero-logo.webp', anim: 'breathe' },
          ] },
          { area: [7, 1, 9, 4], kind: 'layers', src: '/work/lumin/layers/paper-logo-bg.webp', size: [349, 253], layers: [
            { x: 92, y: 110, w: 169, h: 43, src: '/work/lumin/layers/paper-logo.webp', anim: 'drift' },
          ] },
          { area: [7, 5, 9, 7], kind: 'image', src: '/work/lumin/panel.webp', move: 'pan-up' },
          { area: [10, 1, 12, 9], kind: 'image', src: '/work/lumin/tote.webp', move: 'float' },
          { area: [1, 8, 3, 12], kind: 'image', src: '/work/lumin/door.webp', move: 'zoom' },
          { area: [4, 8, 9, 12], kind: 'image', src: '/work/lumin/cards.webp', move: 'pan-left' },
          { area: [10, 10, 12, 12], kind: 'image', src: '/work/lumin/construct.webp', move: 'zoom' },
        ],
      },
    },
    gallery: ['/work/lumin/board.webp', '/work/lumin/hero.webp', '/work/lumin/tote.webp', '/work/lumin/cards.webp'],
    featured: true,
    link: { label: 'See the project on LinkedIn', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7421810364956413953/' },
  },
  {
    slug: 'zymdata',
    title: 'ZymData',
    tagline: "Identity for a data management platform",
    client: 'Data management platform',
    year: '2024',
    role: 'Brand Designer',
    categories: ['Brand'],
    summary: "Identity for ZymData, a data management platform that helps companies turn messy data into decisions.",
    challenge:
      'ZymData speaks to startups and large enterprises, to data analysts and scientists, to IT teams and to data heavy industries such as healthcare, finance and retail. The brand had to feel innovative and efficient while earning the trust that comes with handling sensitive data.',
    approach: [
      'Built the logo around the letter Z as a sign of structure, organisation and growth.',
      'Worked the > and < comparison operators into the mark, a nod to how the platform compares, filters, sorts and transforms data.',
      'Set a palette of Cyberpulse Green, Quantum Blue, Obsidian Black, Circuit Silver and Binary Frost, with Helvetica Neue for type.',
      'Carried the system across business cards, stationery, merchandise, posters, signage and the website.',
    ],
    deliverables: ['Logo', 'Visual identity', 'Colour system', 'Typography', 'Stationery', 'Merchandise', 'Advertising'],
    outcome: "A mark that explains the product before anyone reads the tagline, and a system that holds up from a business card to a billboard.",
    cover: { bg: '#d9f99d', fg: '#0b0b0b', mark: 'ZymData' },
    image: '/work/zymdata/01.webp',
    slides: Array.from({ length: 13 }, (_, n) => `/work/zymdata/${String(n + 1).padStart(2, '0')}.webp`),
    gallery: Array.from({ length: 12 }, (_, n) => `/work/zymdata/${String(n + 2).padStart(2, '0')}.webp`),
    link: { label: 'See the full project on Behance', href: 'https://www.behance.net/gallery/210927711/Zymdata-Brand-Visual-Identity' },
    featured: true,
  },
  {
    slug: 'yohaku',
    title: 'Yohaku',
    tagline: "Minimal brand, website and waitlist",
    client: 'Early stage product',
    year: '2026',
    role: 'Brand, Website & Waitlist',
    categories: ['Brand', 'Web'],
    summary: "Brand, website and waitlist for Yohaku, an early stage product. The name is Japanese for blank space, and the brand takes it literally.",
    challenge: "Build anticipation before there is a product to show, using little more than type and space.",
    approach: ['Designed a strict black and white identity.', 'Built the site and a points based waitlist.'],
    deliverables: ['Brand', 'Website', 'Waitlist system'],
    outcome: "Early users climb the list by sharing it, so the brand grows before launch day.",
    cover: { bg: '#f2efe9', fg: '#0b0b0b', mark: 'Yohaku' },
    image: '/work/yohaku/laptop.webp',
    laptop: {
      mock: '/work/yohaku/laptop.webp',
      size: [1200, 800],
      quad: [[398.0, 178.4], [879.9, 114.2], [905.6, 480.4], [414.4, 527.1]],
      page: '/work/yohaku/page.webp',
      view: [115, 85, 860, 645],
      pageSize: [1366, 7109],
      screen: 1.55,
      duration: 50,
    },
  },
  {
    slug: 'hastro',
    title: 'Hastro',
    tagline: "Identity for a web development studio",
    client: 'Web development studio',
    year: '2023',
    role: 'Brand Designer',
    categories: ['Brand'],
    summary: "Identity for Hastro, a studio that builds websites, online stores and web apps.",
    challenge:
      'Hastro competes on quality, user experience and technical depth. The brand needed to say "web development" at a glance while still feeling trustworthy, modern and premium.',
    approach: [
      'Fused the letter H into the opening and closing tags of HTML, so the mark speaks the language Hastro works in.',
      'Built a palette of Royal Blue for trust, Deep Navy for depth, Silver for a modern edge and Snow White for clarity.',
      'Paired the mark with a clean, contemporary sans serif that stays legible at every size.',
      'Carried the system across signage, billboards, stationery, merchandise and digital.',
    ],
    deliverables: ['Logo', 'Visual identity', 'Colour system', 'Typography', 'Stationery', 'Merchandise', 'Advertising'],
    outcome: "Developers recognise the tags straight away, and clients remember the H.",
    cover: { bg: '#161616', fg: '#f2efe9', mark: 'Hastro' },
    image: '/work/hastro/01.webp',
    slides: Array.from({ length: 11 }, (_, n) => `/work/hastro/${String(n + 1).padStart(2, '0')}.webp`),
    gallery: Array.from({ length: 10 }, (_, n) => `/work/hastro/${String(n + 2).padStart(2, '0')}.webp`),
    link: { label: 'See the full project on Behance', href: 'https://www.behance.net/gallery/176481853/Brand-Visual-Identity-Hastro' },
    featured: true,
  },
  {
    slug: 'adesoba',
    title: 'Engr. O. C. Adesoba',
    tagline: "Portfolio website for a university lecturer",
    client: 'University lecturer',
    year: '2026',
    role: 'Web Design & Build',
    categories: ['Web'],
    summary: "Design and build of a multi page site for Engr. O. C. Adesoba, a computer engineering lecturer and co-inventor of a patented smart solar system. It covers research, publications, innovation, events and a gallery, plus an admin panel.",
    challenge: "Papers, patents, conferences and photos were spread across ResearchGate, Scholar and old documents. The site had to gather them in a calm, scholarly way, and it had to stay easy to update without a developer.",
    approach: [
      'Designed a dark, understated layout with a single blue accent and clear typography.',
      'Organised the work into research, publications, innovation, events and gallery pages.',
      'Built it in React and TypeScript, with an admin panel for editing text and uploading photos.',
    ],
    deliverables: ['Web design', 'Frontend build', 'Admin panel', 'Deployment'],
    outcome: "One link for students, colleagues and funders, kept current from a simple admin panel.",
    cover: { bg: '#0b0b0b', fg: '#f2efe9', mark: 'Adesoba' },
    image: '/work/adesoba/laptop.webp',
    laptop: {
      mock: '/work/adesoba/laptop.webp',
      size: [1200, 800],
      quad: [[100.8, 268.9], [624.2, 127.5], [736.4, 472.0], [213.9, 624.5]],
      page: '/work/adesoba/page.webp',
      view: [45, 90, 900, 675],
      pageSize: [1366, 7473],
      screen: 1.55,
      duration: 50,
      overlay: { src: '/work/adesoba/notch.webp', x: 328, y: 182, w: 72, h: 42 },
    },
    link: { label: 'Visit the live site', href: 'https://www.layiadesoba.com/' },
  },
  {
    slug: 'bevelbrium',
    title: 'Bevelbrium',
    tagline: "Identity for a custom ironwork company",
    client: 'Custom ironwork company',
    year: '2024',
    role: 'Brand Designer',
    categories: ['Brand'],
    summary: "Identity, brochures, catalogues and signage for Bevelbrium, a custom ironwork company.",
    challenge: "The ironwork was precise and premium. The brand had to carry the same precision onto every brochure, catalogue and sign.",
    approach: [
      'Built the logo from a stylised B formed by symmetrical rectangles, a nod to the precision and balance of good metalwork.',
      'Chose bold, contrasting colours so the geometric mark holds up on screens, print and physical products.',
      'Carried the identity across brochures, catalogues and signage.',
    ],
    deliverables: ['Identity', 'Brochures', 'Catalogues', 'Signage'],
    outcome: "Print and signage that look as exact as the welds.",
    cover: { bg: '#8a8578', fg: '#0b0b0b', mark: 'Bevelbrium' },
    image: '/work/bevelbrium/board.webp',
    grid: {
      bg: '#eef0f0',
      tiles: [
        { area: [1, 1, 4, 5], kind: 'image', src: '/work/bevelbrium/stationery.webp', move: 'float' },
        { area: [5, 1, 8, 3], kind: 'image', src: '/work/bevelbrium/box.webp', move: 'pan-left' },
        { area: [9, 1, 12, 6], kind: 'image', src: '/work/bevelbrium/laptop.webp', move: 'zoom' },
        { area: [5, 4, 8, 9], kind: 'image', src: '/work/bevelbrium/cards.webp', move: 'pan-up' },
        { area: [1, 6, 4, 12], kind: 'image', src: '/work/bevelbrium/sticker.webp', move: 'zoom' },
        { area: [9, 7, 12, 9], kind: 'image', src: '/work/bevelbrium/palette.webp', move: 'pan-left' },
        { area: [5, 10, 12, 12], kind: 'layers', src: '/work/bevelbrium/layers/logo-bg.webp', size: [1869, 530], layers: [
          { x: 276, y: 147, w: 96, h: 236, src: '/work/bevelbrium/layers/spine.webp', anim: 'rise' },
          { x: 372, y: 147, w: 224, h: 57, src: '/work/bevelbrium/layers/band1.webp', anim: 'grow', delay: 0.1 },
          { x: 372, y: 204, w: 223, h: 63, src: '/work/bevelbrium/layers/band2.webp', anim: 'grow', delay: 0.2 },
          { x: 372, y: 267, w: 223, h: 60, src: '/work/bevelbrium/layers/band3.webp', anim: 'grow', delay: 0.3 },
          { x: 372, y: 327, w: 224, h: 56, src: '/work/bevelbrium/layers/band4.webp', anim: 'grow', delay: 0.4 },
          { x: 623, y: 208, w: 115, h: 133, src: '/work/bevelbrium/layers/l00.webp', anim: 'rise', delay: 0.50 },
          { x: 747, y: 236, w: 106, h: 105, src: '/work/bevelbrium/layers/l01.webp', anim: 'rise', delay: 0.56 },
          { x: 860, y: 233, w: 125, h: 108, src: '/work/bevelbrium/layers/l02.webp', anim: 'rise', delay: 0.62 },
          { x: 995, y: 234, w: 107, h: 106, src: '/work/bevelbrium/layers/l03.webp', anim: 'rise', delay: 0.68 },
          { x: 1107, y: 191, w: 26, h: 149, src: '/work/bevelbrium/layers/l04.webp', anim: 'rise', delay: 0.74 },
          { x: 1143, y: 191, w: 113, h: 149, src: '/work/bevelbrium/layers/l05.webp', anim: 'rise', delay: 0.80 },
          { x: 1264, y: 234, w: 75, h: 106, src: '/work/bevelbrium/layers/l06.webp', anim: 'rise', delay: 0.86 },
          { x: 1347, y: 197, w: 27, h: 143, src: '/work/bevelbrium/layers/l07.webp', anim: 'rise', delay: 0.92 },
          { x: 1382, y: 236, w: 111, h: 105, src: '/work/bevelbrium/layers/l08.webp', anim: 'rise', delay: 0.98 },
          { x: 1502, y: 236, w: 173, h: 105, src: '/work/bevelbrium/layers/l09.webp', anim: 'rise', delay: 1.04 },
        ] },
      ],
    },
    link: { label: 'See the full project on Behance', href: 'https://www.behance.net/gallery/201261495/Bevelbrium-Brand-Identity' },
  },
]

export const services = [
  {
    title: 'Brand strategy',
    body: 'Positioning, audience and voice, worked out before anything is drawn.',
  },
  {
    title: 'Visual identity',
    body: 'Logos, colour, type and the full system that makes a brand recognisable.',
  },
  {
    title: 'Brand guidelines & collateral',
    body: 'Style guides, stationery, packaging, decks and marketing materials.',
  },
  {
    title: 'Product & UI/UX design',
    body: 'Research, flows, wireframes and high fidelity interfaces for apps and platforms.',
  },
  {
    title: 'Websites & landing pages',
    body: 'Sites designed around the brand, built to load fast and convert.',
  },
  {
    title: 'Development',
    body: 'React, Next.js and TypeScript builds, so the design you approve is what ships.',
  },
]

export const process = [
  { step: 'Discover', body: 'Conversations, research and a look at the competition.', tags: ['Client interviews', 'Market review', 'Problem statement'] },
  { step: 'Define', body: 'Positioning, priorities and scope, agreed in writing.', tags: ['Brand strategy', 'User flows', 'Scope'] },
  { step: 'Explore', body: 'Many directions, quickly, before committing to one.', tags: ['Sketches', 'Moodboards', 'Concepts'] },
  { step: 'Design', body: 'The chosen direction becomes a complete system.', tags: ['Identity system', 'UI screens', 'Prototypes'] },
  { step: 'Refine', body: 'Feedback rounds until every detail holds up.', tags: ['Reviews', 'Testing', 'Iterations'] },
  { step: 'Deliver & build', body: 'Final files, guidelines and, for web work, the live build.', tags: ['Brand guidelines', 'Frontend code', 'Handover'] },
]

export const experience = [
  {
    org: 'Inertia Studio',
    role: 'Founder, Brand & Product Designer',
    period: 'Dec 2023 to present',
    body: 'Brand identities, websites and web apps for startups and established businesses, from brand system to live frontend.',
  },
  {
    org: 'Fabulous Branding Agency, Wyoming USA',
    role: 'Remote Brand Identity Designer',
    period: 'Jul 2023 to Dec 2024',
    body: 'Complete identities for clients in fashion, finance, technology and cosmetics, delivered remotely across time zones.',
  },
]

export const education = [
  { org: 'Federal University of Technology, Akure', detail: 'B.Eng. Computer Engineering' },
  { org: 'Web3nova', detail: 'UI/UX Design' },
  { org: 'Coursera', detail: 'Brand Identity Design' },
]

export const tools = [
  { name: 'Figma', use: 'Product & UI design' },
  { name: 'Illustrator', use: 'Logos & identity' },
  { name: 'Photoshop', use: 'Imagery & mockups' },
  { name: 'React', use: 'Frontend builds' },
  { name: 'Next.js', use: 'Websites & apps' },
  { name: 'Vercel', use: 'Shipping' },
]

export const faqs = [
  {
    q: 'What does a typical project cost?',
    a: 'It depends on scope. A focused logo and identity costs less than a full brand system with a website. Send a brief with your budget range and I will reply with a clear quote.',
  },
  {
    q: 'How long does a project take?',
    a: 'Most identities take three to five weeks. Websites and products depend on size, and I will give you a timeline before we start.',
  },
  {
    q: 'Do you work with clients outside Nigeria?',
    a: 'Yes. I have worked remotely with clients in the United States and elsewhere, across time zones.',
  },
  {
    q: 'Can you build the website as well as design it?',
    a: 'Yes. I design and build in React, Next.js and TypeScript, so the design you approve is the site that ships.',
  },
  {
    q: 'What do I receive at the end?',
    a: 'All final files in the formats you need, brand guidelines, and for web work a live site with the source code.',
  },
]
