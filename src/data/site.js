/* ------------------------------------------------------------------
   EDIT THIS FILE FIRST.
   All brand details, copy and product info live here so your team
   can customise the site without touching component code.
------------------------------------------------------------------ */

export const BRAND = {
  name: 'WellZED',
  legalName: 'WellZED Pty Ltd',
  logoMark: '/logo-mark.png',     // circular Z icon, transparent background
  logoLockup: '/logo-lockup.png', // icon + wordmark + tagline, transparent background
  email: 'hello@wellzed.com.au',
  phone: '+61 (0)0 0000 0000',    // ← replace with the real number
  phoneHref: 'tel:+61000000000',  // ← replace with the real number
  abn: 'ABN 00 000 000 000',      // ← replace with the real ABN
  address: 'PO Box 4357, Harrisdale WA 6112',
  strapline: 'Intelligent. Integrated. Impactful.',
  tagline:
    'A Western Australian software and IT services company building NDIS technology, cloud, AI and enterprise solutions for organisations across the sector and beyond.',
}

export const NAV_LINKS = [
  { to: '/products', label: 'Products' },
  { to: '/why-us', label: 'Why us' },
  { to: '/custom-software', label: 'Services' },
  { to: '/updates', label: 'Updates' },
  { to: '/contact', label: 'Contact' },
]

export const CONSOLE_ROWS = [
  ['01_011_0107_1_1', 'Assistance with self-care activities', 'MMM 1', '✓ within cap'],
  ['15_056_0128_1_3', 'Support coordination — Level 2', 'MMM 3', '✓ within cap'],
  ['04_104_0125_6_1', 'Community participation activities', 'MMM 5', '✓ loading applied'],
  ['07_002_0106_8_3', 'Psychosocial recovery coaching', 'MMM 2', '✓ within cap'],
  ['03_092_0103_1_1', 'Low-cost AT — personal care', 'MMM 1', '✓ within cap'],
  ['01_020_0120_1_1', 'Household tasks', 'MMM 6', '⚠ cap review'],
  ['14_034_0127_8_3', 'Plan management — monthly fee', 'MMM 1', '✓ within cap'],
  ['09_009_0117_6_3', 'Life skills development', 'MMM 4', '✓ within cap'],
]

/* Each product: `url` is where "Open the app" should go — point these
   at the live product subdomains when ready. */
export const PRODUCT_GROUPS = [
  {
    label: 'Billing & claims',
    items: [
      {
        slug: 'invoicing-app',
        name: 'NDIS Invoicing App',
        desc: 'Create compliant provider invoices in minutes. Support items, GST treatment and claim references pre-filled from the live catalogue — nothing bounces at the plan manager.',
        icon: 'M7 3h10a1 1 0 0 1 1 1v17l-3-2-3 2-3-2-3 2V4a1 1 0 0 1 1-1zM9 8h6M9 12h6',
        url: '#',
        audience: 'For providers and sole traders',
        features: [
          'Support item search with current price caps built into every line',
          'Correct GST treatment applied automatically per item type',
          'Participant, plan manager and claim reference details remembered',
          'PDF invoices formatted the way plan managers expect them',
          'Duplicate and over-cap warnings before you send, not after',
        ],
      },
      {
        slug: 'invoice-processor',
        name: 'NDIS Invoice Processor',
        desc: 'Drop in a PDF or an inbox feed and get structured, validated line items out — codes matched, caps checked, exceptions flagged for a human, everything else straight through.',
        icon: 'M4 7h16M4 12h16M4 17h10',
        url: '#',
        audience: 'For plan managers',
        features: [
          'OCR-backed extraction from PDFs, scans and email attachments',
          'Line items matched to support item codes automatically',
          'Price caps validated with MMM loadings applied per address',
          'Exception queue: only unclear invoices need human eyes',
          'Export to your claiming and accounting workflow',
        ],
      },
    ],
  },
  {
    label: 'Budgets & funding',
    items: [
      {
        slug: 'budget-calculator',
        name: 'NDIS Budget Calculator',
        desc: "Model a plan before it's spent. Break funding across Core, Capacity Building and Capital, test support schedules, and see exactly how long the money lasts at real prices.",
        icon: 'M4 4h16v16H4zM8 15v-3M12 15V9M16 15v-5',
        url: '#',
        audience: 'For participants, coordinators and planners',
        features: [
          'Budgets split across Core, Capacity Building and Capital',
          'Real price limits per support item — not estimates',
          'Weekly, fortnightly or ad-hoc support schedules',
          'Instant view of plan duration at the chosen level of support',
          'Shareable summaries for planning meetings',
        ],
      },
      {
        slug: 'budget-health-check',
        name: 'NDIS Budget Health Check',
        desc: 'A traffic-light view of plan utilisation. Spot over- and under-spend early, project run-out dates, and give participants clarity before review time — not after.',
        icon: 'M20.8 12.5a9 9 0 1 0-1.6 4.2M12 7v5l3 3',
        url: '#',
        audience: 'For participants and plan managers',
        features: [
          'Traffic-light status per budget category at a glance',
          'Projected run-out date based on actual spending pace',
          'Over- and under-utilisation flags before they become problems',
          'Plain-language summaries participants actually understand',
          'Evidence-ready utilisation view for plan reviews',
        ],
      },
    ],
  },
  {
    label: 'Lookup & pricing',
    items: [
      {
        slug: 'support-item-finder',
        name: 'NDIS Support Item Finder',
        desc: 'Search the full support catalogue by keyword, category or code. Every result shows current price limits, claim rules and unit types — no more scrolling a 200-page PDF.',
        icon: 'M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM21 21l-4.3-4.3',
        url: '#',
        audience: 'For everyone in the sector',
        features: [
          'Full-text search across the entire support catalogue',
          'Current price limits by state and MMM region',
          'Claim rules, unit types and category shown per item',
          'Updated within a day of new Pricing Arrangements',
          'Copy-ready codes for invoices and claims',
        ],
      },
      {
        slug: 'mmm-finder',
        name: 'NDIS MMM Finder',
        desc: 'Enter any Australian address and instantly get its Modified Monash Model classification — with remote and very-remote price loadings applied for you.',
        icon: 'M12 21s-7-5.1-7-11a7 7 0 0 1 14 0c0 5.9-7 11-7 11z',
        url: '#',
        audience: 'For providers and plan managers',
        features: [
          'Address-level MMM 1–7 classification in seconds',
          'Remote and very-remote price loadings calculated for you',
          'Works for any Australian address or locality',
          'Clear guidance on when loadings can be claimed',
          'Built on the current Modified Monash Model dataset',
        ],
      },
    ],
  },
]

export const STATS = [
  { value: '6', label: 'purpose-built NDIS tools, one shared price catalogue' },
  { value: '< 1 day', label: 'for price-guide updates to reach every product' },
  { value: '99.9%', label: 'uptime target on Australian-hosted infrastructure' },
  { value: 'MMM 1–7', label: 'region-aware pricing across every postcode' },
]

export const BENEFITS = [
  {
    title: 'Built by sector people',
    desc: 'Our team has worked alongside plan managers and providers. We know what a rejected claim costs you — in time, cash flow and trust.',
  },
  {
    title: 'Always current',
    desc: 'When the NDIA releases new Pricing Arrangements, our catalogue updates once and flows to every tool. You never quote from an old PDF.',
  },
  {
    title: 'Accessible by default',
    desc: 'WCAG 2.2 AA is our floor, not a feature request. Products built for the disability sector should be usable by everyone in it.',
  },
  {
    title: 'Data stays onshore',
    desc: 'Australian hosting, role-based access and full audit trails. Privacy Act and APP compliance is designed in from day one.',
  },
]

/* Why Us page — story & values (edit freely) */
export const STORY = [
  'We started building NDIS software after watching people we know spend evenings wrestling with invoices, price guides and spreadsheets — time that should have gone to supports, not admin.',
  'The pattern was always the same: the rules live in long PDFs, the data lives in portals, and the people in the middle carry the gap. So we built tools that carry it instead — a shared, always-current support catalogue with purpose-built apps on top.',
  'Today our suite helps plan managers process invoices faster, providers get paid without rework, and participants see their budgets clearly. We remain a proudly independent Australian software company.',
]

export const VALUES = [
  { title: 'Clarity over jargon', desc: 'If a participant can\u2019t understand the screen, the screen is wrong. We write and design in plain language.' },
  { title: 'Accuracy is non-negotiable', desc: 'A wrong price cap is not a bug, it\u2019s a broken promise. Our catalogue is tested against every release of the Pricing Arrangements.' },
  { title: 'Accessibility first', desc: 'We build for screen readers, keyboards, low vision and cognitive load — because our sector is the reason those standards exist.' },
  { title: 'Independence', desc: 'We\u2019re not owned by a plan manager or provider. Our only interest is software that works for everyone in the scheme.' },
]

export const DEV_SERVICES = [
  ['DevOps & platform engineering', 'CI/CD pipelines, automated testing and continuous delivery that let your team ship safely and often, without babysitting a release.'],
  ['Web & mobile app development', 'Scalable web platforms and cross-platform React Native apps, built on one codebase for iOS and Android.'],
  ['Cloud migration', 'Servers, databases, applications and email migrated to cloud, dedicated or virtual environments with minimal disruption.'],
  ['AI solution development', 'AI and machine learning applications that automate manual work and turn messy data into structured, usable output.'],
  ['Enterprise application development', 'Enterprise-grade platforms for finance, supply chain, HR and banking, built to scale as the business does.'],
  ['Tax technology services', 'Digital tax transformation and automated compliance reporting, built for real-time reporting requirements.'],
]

/* Custom Software page — expanded service detail */
export const DEV_SERVICES_DETAIL = [
  {
    title: 'DevOps & platform engineering',
    desc: 'We build CI/CD pipelines that turn deployment from an event into a routine — automated testing, continuous integration, continuous security scanning and continuous delivery, tuned to how your team actually works. Less manual gatekeeping, fewer late-night releases, more confidence in every push.',
  },
  {
    title: 'Web application development',
    desc: 'From line-of-business portals to public-facing platforms, we build web applications on modern, well-supported frameworks — architected to stay reliable and fast as your user base and feature set grow, not just at launch.',
  },
  {
    title: 'Mobile application development',
    desc: 'We build cross-platform mobile apps with React Native, so you ship one codebase to iOS and Android without doubling your development cost or your ongoing maintenance burden — backed by one of the most active open-source communities in mobile.',
  },
  {
    title: 'Cloud migration',
    desc: "Servers, databases, applications and email — we plan and execute migrations to cloud, dedicated and virtual environments with minimal disruption to the business running on them. If you know you need to move but aren't sure where to start, that first conversation is ours to have.",
  },
  {
    title: 'Plugin development',
    desc: 'Custom plugins built around the tools your business already runs on. We work extensively across the Atlassian ecosystem — Jira, Confluence, Bitbucket, Jenkins and SonarQube — plus governance and compliance tooling, so if there\u2019s a workflow gap a plugin could close, we can likely build it.',
  },
  {
    title: 'AI solution development',
    desc: 'We design and build AI and machine learning-backed applications that take over the manual, repetitive work sitting between your team and their actual jobs — document extraction, data classification, decision support — turning scattered inputs into structured, usable output. It\u2019s the same class of engine behind our own Invoice Processor, applied to your business.',
  },
  {
    title: 'Tax technology services',
    desc: 'Our tax technology practice designs digital tax structures and modernises existing ones — automating compliance reporting, reducing manual reconciliation and preparing you for real-time and digital tax reporting obligations as they roll out across jurisdictions. We support both day-to-day reporting and longer-term strategic transformation.',
  },
  {
    title: 'Enterprise application development',
    desc: "We build and modernise enterprise applications that automate complex business processes — finance and accounting, supply chain, HR, banking and beyond — designed to hold up under real operational load and scale as the business does. Inherited a legacy system that's overdue for a rebuild? We'll map it, stabilise it and migrate it in stages without stopping the business mid-flight.",
  },
]

export const ENGAGEMENT_MODELS = [
  {
    title: 'Fixed-scope build',
    desc: 'A defined product with a defined budget. We scope it together, prototype it, then deliver in fortnightly sprints with working software at every step.',
    fit: 'Best for: a portal, an integration, or a v1 product.',
  },
  {
    title: 'Embedded squad',
    desc: 'A dedicated team — developer, designer, delivery lead — working as an extension of yours, with a roadmap you control and priorities you can change.',
    fit: 'Best for: ongoing product development.',
  },
  {
    title: 'Support & evolve',
    desc: 'We take responsibility for an existing system: monitoring, uptime, security patches, price-guide updates and a steady stream of improvements.',
    fit: 'Best for: keeping a live system healthy.',
  },
]

export const TECH_STACK = [
  'React', 'React Native', 'TypeScript', '.NET', 'Node.js', 'Python', 'PostgreSQL',
  'Azure (AU regions)', 'AWS (Sydney)', 'Atlassian suite', 'Jenkins / CI-CD',
  'AI / ML', 'Xero API', 'WCAG 2.2 AA',
]

export const STEPS = [
  { title: 'Discover', desc: 'We map your workflow, the NDIS rules that constrain it, and the admin worth automating first.' },
  { title: 'Design', desc: 'Clickable prototypes with your real support items and real invoices — not lorem ipsum.' },
  { title: 'Build', desc: 'Short sprints, working software every fortnight, price-guide updates handled as they land.' },
  { title: 'Support', desc: 'Local support, monitored uptime, and a roadmap shaped by the people using it daily.' },
]

/* Updates page — newest first. `date` is display text. */
export const NEWS = [
  {
    tag: 'Product update',
    date: 'August 2026',
    title: 'Invoice Processor now reads scanned PDFs',
    desc: 'OCR-backed extraction means scanned and photographed invoices flow through the same validation pipeline as digital PDFs — codes matched, caps checked, exceptions queued for review.',
  },
  {
    tag: 'Pricing',
    date: 'July 2026',
    title: '2025–26 Pricing Arrangements live across the suite',
    desc: 'All six tools now validate against the current NDIS Pricing Arrangements and Price Limits, including updated MMM loadings — live within a day of the NDIA release.',
  },
  {
    tag: 'Guide',
    date: 'July 2026',
    title: 'PACE claiming: what providers need to know',
    desc: 'A practical walkthrough of how PACE changes claim references and remittance, and how our tools keep your invoices compliant through the transition.',
  },
  {
    tag: 'Product update',
    date: 'June 2026',
    title: 'Budget Health Check adds run-out projections',
    desc: 'The Health Check now projects a run-out date per budget category based on actual spending pace, so under- and over-utilisation is visible months before a plan review.',
  },
  {
    tag: 'Guide',
    date: 'May 2026',
    title: 'MMM loadings explained (with examples)',
    desc: 'When can remote and very-remote loadings be claimed, and at what rate? A plain-language guide with worked examples from MMM 5, 6 and 7 addresses.',
  },
  {
    tag: 'Company',
    date: 'April 2026',
    title: 'Support Item Finder passes independent accessibility audit',
    desc: 'The Finder was audited against WCAG 2.2 AA by an external assessor — and passed. Screen reader, keyboard and low-vision journeys all verified.',
  },
]

/* Contact page */
export const CONTACT_REASONS = [
  'Book a product demo',
  'Custom software enquiry',
  'Support for an existing product',
  'Partnership or reseller',
  'Something else',
]

export const FAQS = [
  {
    q: 'Do your tools work with PACE?',
    a: 'Yes. Claim references, remittance formats and the current Pricing Arrangements are all aligned to PACE. When the NDIA changes something, our shared catalogue updates once and every tool follows.',
  },
  {
    q: 'Where is our data stored?',
    a: 'In Australian regions (AWS Sydney / Azure Australia). Access is role-based, actions are audit-logged, and we design to the Privacy Act and the Australian Privacy Principles.',
  },
  {
    q: 'Can you integrate with our existing systems?',
    a: 'Usually, yes — Xero, common CRMs, rostering tools and email inboxes are the ones we see most. Tell us what you run and we\u2019ll map the integration in the first call.',
  },
  {
    q: 'Do you build for organisations outside the NDIS?',
    a: 'Yes. NDIS is our specialty, but our custom development practice serves Australian businesses generally — the same team, the same standards.',
  },
]
