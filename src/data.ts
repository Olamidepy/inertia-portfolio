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
  image?: string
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
  cv: '',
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
  { value: '2,600+', label: 'Views on Behance case studies' },
  { value: '240+', label: 'Appreciations on Behance' },
]

export const projects: Project[] = [
  {
    slug: 'spotlight',
    title: 'Spotlight',
    tagline: 'Campus event discovery, from identity to app',
    client: 'Campus event platform',
    year: '2025',
    role: 'Brand & Product Designer',
    categories: ['Brand', 'Product'],
    summary:
      'Identity and mobile product for a platform that helps students discover campus events and communities.',
    challenge:
      'Students miss most of what happens on campus because events are scattered across group chats, posters and word of mouth. Spotlight needed a brand students would recognise and an app that made finding the right event feel effortless.',
    approach: [
      'Ran user research with students and built personas around how they actually hear about events.',
      'Mapped user flows for discovery, saving and RSVP, then moved from low to high fidelity wireframes.',
      'Designed a scalable design system and personalised recommendations to keep students coming back.',
    ],
    deliverables: ['Visual identity', 'User research', 'Personas and flows', 'Wireframes', 'High fidelity UI', 'Design system'],
    outcome:
      'A clear, energetic brand and a product that turns a noisy campus calendar into a short list of things worth showing up for.',
    cover: { bg: '#ff5a1f', fg: '#0b0b0b', mark: 'Spotlight' },
    featured: true,
  },
  {
    slug: 'asa-tech',
    title: 'ASA Tech System',
    tagline: 'Making infrastructure feel approachable',
    client: 'System architecture & IT infrastructure',
    year: '2025',
    role: 'Brand Designer',
    categories: ['Brand'],
    summary:
      'Logo, visual identity, brand voice and guidelines for a system architecture and IT infrastructure company.',
    challenge:
      'ASA sells complex technical services to two very different audiences: engineers who want depth and decision makers who want confidence. The old presentation spoke to neither.',
    approach: [
      'Distilled ASA’s services into a few plain ideas the brand could carry.',
      'Built a mark and visual language that reads as precise without feeling cold.',
      'Wrote a brand voice and guidelines so the team could stay consistent on their own.',
    ],
    deliverables: ['Logo', 'Visual identity', 'Brand voice', 'Brand guidelines'],
    outcome:
      'An identity that helps ASA speak to technical and non technical audiences alike, and positions it as a credible, forward thinking technology partner.',
    cover: { bg: '#1d3cf5', fg: '#f2efe9', mark: 'ASA' },
    featured: true,
  },
  {
    slug: 'zymdata',
    title: 'ZymData',
    tagline: 'A trustworthy face for data analytics',
    client: 'Data analytics company',
    year: '2024',
    role: 'Creative Director',
    categories: ['Brand'],
    summary:
      'Creative direction for a data driven logotype, colour system, stationery, pitch decks and a full brand style guide.',
    challenge:
      'The analytics market is crowded with brands that look alike. ZymData needed to look modern and precise while still feeling trustworthy to the businesses handing over their data.',
    approach: [
      'Led creative direction from positioning through to the final system.',
      'Designed a logotype built on data patterns and a restrained colour system.',
      'Extended the identity across business cards, stationery and pitch decks.',
    ],
    deliverables: ['Logotype', 'Colour system', 'Business cards', 'Stationery', 'Pitch decks', 'Brand style guide'],
    outcome: 'A modern, trustworthy presence that stands apart in a competitive analytics market.',
    cover: { bg: '#d9f99d', fg: '#0b0b0b', mark: 'ZymData' },
    featured: true,
  },
  {
    slug: 'owl',
    title: 'Owl',
    tagline: 'Any crypto wallet, explained in plain English',
    client: 'AI wallet explainer',
    year: '2026',
    role: 'Brand, UI/UX & Frontend',
    categories: ['Brand', 'Product', 'Web'],
    summary:
      'A web app that explains any crypto wallet in plain English, with risk flags, charts, an activity heatmap and decoded transactions.',
    challenge:
      'Wallet data is public but almost unreadable. Owl had to turn raw transactions into something a curious newcomer could understand in seconds, without talking down to experienced users.',
    approach: [
      'Designed a calm, friendly brand to counter the noise of crypto tooling.',
      'Structured the interface around a plain English summary first, detail second.',
      'Built the frontend, including charts, risk flags and the activity heatmap.',
    ],
    deliverables: ['Brand identity', 'UI/UX', 'Data visualisation', 'Frontend build'],
    outcome: 'A product that makes wallet activity legible at a glance.',
    cover: { bg: '#f2efe9', fg: '#0b0b0b', mark: 'Owl' },
    featured: true,
  },
  {
    slug: 'hastro',
    title: 'Hastro',
    tagline: 'A sharper identity for a web studio',
    client: 'Website design company',
    year: '2024',
    role: 'Brand Designer',
    categories: ['Brand'],
    summary:
      'Rebrand for a website design company, from market research to a sleek, minimal logo and a full style guide.',
    challenge:
      'Hastro’s identity no longer matched the quality of its work and blended in with competitors.',
    approach: [
      'Researched Hastro’s market, audience and competitors.',
      'Designed a sleek, minimal logo.',
      'Built a style guide covering colour, typography and visual elements.',
    ],
    deliverables: ['Research', 'Logo', 'Colour', 'Typography', 'Style guide'],
    outcome: 'A refreshed, cohesive identity that strengthened Hastro’s market presence.',
    cover: { bg: '#161616', fg: '#f2efe9', mark: 'Hastro' },
  },
  {
    slug: 'bevelbrium',
    title: 'Bevelbrium',
    tagline: 'Premium identity for custom ironwork',
    client: 'Custom ironwork company',
    year: '2024',
    role: 'Brand Designer',
    categories: ['Brand'],
    summary: 'Identity, brochures, catalogues and signage for a custom ironwork business.',
    challenge:
      'A craft business with premium work but an inconsistent presence across print and physical touchpoints.',
    approach: [
      'Designed an identity rooted in the precision of metalwork.',
      'Carried it across brochures, catalogues and signage.',
    ],
    deliverables: ['Identity', 'Brochures', 'Catalogues', 'Signage'],
    outcome: 'A premium, consistent look across print and physical touchpoints.',
    cover: { bg: '#8a8578', fg: '#0b0b0b', mark: 'Bevelbrium' },
  },
  {
    slug: 'keplerr',
    title: 'Keplerr',
    tagline: 'Leaderboard for AI trading agents',
    client: 'AI agent performance leaderboard',
    year: '2026',
    role: 'Brand, Website Design & Build',
    categories: ['Brand', 'Web'],
    summary:
      'A public leaderboard that ranks AI trading agents by verified performance. Logo, electric blue brand, website design and build.',
    challenge: 'Make verified performance data feel credible, competitive and easy to scan.',
    approach: [
      'Created the logo and an electric blue brand.',
      'Designed the leaderboard and site, then built it.',
    ],
    deliverables: ['Logo', 'Brand', 'Website design', 'Frontend build'],
    outcome: 'A clear public ranking with a brand that feels fast and precise.',
    cover: { bg: '#2563ff', fg: '#0b0b0b', mark: 'Keplerr' },
  },
  {
    slug: 'lorentz',
    title: 'Lorentz Protocol',
    tagline: 'A safety layer for AI agents',
    client: 'AI agent safety tooling',
    year: '2026',
    role: 'Brand, Website Design & Build',
    categories: ['Brand', 'Web'],
    summary:
      'Product site for a tool that puts spending limits and safety checks on AI trading agents. Brand, website and launch.',
    challenge: 'Explain a technical safety product so that builders trust it on first read.',
    approach: ['Designed the brand and messaging.', 'Designed and built the website for launch.'],
    deliverables: ['Brand', 'Website', 'Launch'],
    outcome: 'A focused launch site that makes the product’s value clear.',
    cover: { bg: '#0f2e24', fg: '#d9f99d', mark: 'Lorentz' },
  },
  {
    slug: 'yohaku',
    title: 'Yohaku',
    tagline: 'Minimal brand with a points based waitlist',
    client: 'Early stage product',
    year: '2026',
    role: 'Brand, Website & Waitlist',
    categories: ['Brand', 'Web'],
    summary: 'A black and white, minimal brand and website with a points based waitlist for early users.',
    challenge: 'Build anticipation before launch with almost nothing but type and space.',
    approach: ['Designed a strict black and white identity.', 'Built the site and a points based waitlist.'],
    deliverables: ['Brand', 'Website', 'Waitlist system'],
    outcome: 'A quiet brand that rewards early users for spreading the word.',
    cover: { bg: '#f2efe9', fg: '#0b0b0b', mark: 'Yohaku' },
  },
  {
    slug: 'wronskian',
    title: 'Wronskian',
    tagline: 'Time locked savings, made simple',
    client: 'Token & savings vault',
    year: '2026',
    role: 'Product Design & Full Web App',
    categories: ['Product', 'Web'],
    summary:
      'The full web experience for a time locked savings vault: lock planner, vault dashboard and on site swap.',
    challenge: 'Make locking funds for a fixed time feel safe and understandable.',
    approach: ['Designed the lock planner, dashboard and swap flows.', 'Built the full web app.'],
    deliverables: ['Product design', 'Lock planner', 'Vault dashboard', 'Swap', 'Web app build'],
    outcome: 'A complete savings product, designed and shipped end to end.',
    cover: { bg: '#3b1d5e', fg: '#f2efe9', mark: 'Wronskian' },
  },
  {
    slug: 'resonax',
    title: 'Resonax',
    tagline: 'Early fault warning for industrial equipment',
    client: 'Research product',
    year: '2026',
    role: 'Web Design & Build',
    categories: ['Web', 'Product'],
    summary: 'Website and live dashboard presenting an early fault warning system for industrial equipment.',
    challenge: 'Present research and live sensor data in a way that non specialists can follow.',
    approach: ['Designed the site and dashboard.', 'Built both, including the live data views.'],
    deliverables: ['Website', 'Live dashboard', 'Frontend build'],
    outcome: 'A clear window into a working research system.',
    cover: { bg: '#ffb020', fg: '#0b0b0b', mark: 'Resonax' },
  },
]

export const services = [
  {
    title: 'Brand identity',
    body: 'Strategy, logo, colour, type and the guidelines that keep it all consistent.',
    items: ['Brand strategy', 'Visual identity', 'Logo design', 'Brand guidelines', 'Packaging', 'Marketing materials'],
  },
  {
    title: 'Product design',
    body: 'Research led UI/UX for apps and platforms, from the first flow to a design system your team can grow.',
    items: ['User research', 'Personas', 'User flows', 'Wireframes', 'Prototypes', 'Design systems'],
  },
  {
    title: 'Websites & web apps',
    body: 'I design the site and build it too, so what you approve is what goes live.',
    items: ['Website design', 'Landing pages', 'Web apps', 'React & Next.js', 'TypeScript', 'Tailwind CSS'],
  },
]

export const process = [
  {
    step: 'Discover',
    time: 'Week 1',
    body: 'We talk through the business, the audience and the competition. I research until the problem is clear.',
  },
  {
    step: 'Define',
    time: 'Week 1 to 2',
    body: 'Positioning, direction and scope, agreed in writing so there are no surprises later.',
  },
  {
    step: 'Design',
    time: 'Week 2 to 4',
    body: 'Concepts, refinement and a complete system. You see work early and often.',
  },
  {
    step: 'Deliver',
    time: 'Week 4 onward',
    body: 'Final files, guidelines and, for web work, a live and responsive build.',
  },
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

export const tools = ['Figma', 'Illustrator', 'Photoshop', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel', 'GitHub']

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
