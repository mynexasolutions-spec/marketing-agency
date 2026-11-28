import type {
  BrandTile,
  CaseStudyItem,
  JournalArticleItem,
  NavMenuItem,
  ProcessStepItem,
  ServiceItem,
  StatItem,
  TeamMemberItem,
} from '@/types/site';

export const HERO_PILLARS: string[] = [
  '[ Conversion-focused ]',
  '[ Data-driven ]',
  '[ Built for scale ]',
  '[ User-centric ]',
  '[Future-proof]',
];

export const HERO_AVATARS: string[] = [
  '/assets/imgs/template/avatar/avatar-15.webp',
  '/assets/imgs/template/avatar/avatar-16.webp',
  '/assets/imgs/template/avatar/avatar-17.webp',
  '/assets/imgs/template/avatar/avatar-18.webp',
  '/assets/imgs/template/avatar/avatar-19.webp',
];

export const OFFCANVAS_AVATARS: string[] = [
  '/assets/imgs/template/avatar/avatar-10.webp',
  '/assets/imgs/template/avatar/avatar-11.webp',
  '/assets/imgs/template/avatar/avatar-12.webp',
  '/assets/imgs/template/avatar/avatar-13.webp',
  '/assets/imgs/template/avatar/avatar-14.webp',
];

export const MARQUEE_TOPICS: string[] = [
  'Digital Strategy',
  'SEO Optimization',
  'Paid Advertising',
  'Social Media Marketing',
  'Lead Generation',
  'Conversion Optimization',
  'Brand Growth',
];
export const BRAND_TILES: BrandTile[] = [
  {
    delay: '.4',
    slides: [
      { logo: '01', name: 'Google Ads', src: '/assets/imgs/Trusted_sec/01_google_ads.png' },
      { logo: '02', name: 'Meta', src: '/assets/imgs/Trusted_sec/02_meta.png' },
      { logo: '03', name: 'HubSpot', src: '/assets/imgs/Trusted_sec/03_hubspot.png' },
    ],
  },
  {
    delay: '.4',
    slides: [
      { logo: '05', name: 'Semrush', src: '/assets/imgs/Trusted_sec/05_semrush.png' },
      { logo: '06', name: 'Ahrefs', src: '/assets/imgs/Trusted_sec/06_ahrefs.png' },
      { logo: '07', name: 'Mailchimp', src: '/assets/imgs/Trusted_sec/07_mailchimp.png' },
    ],
  },
  {
    delay: '.6',
    slides: [
      { logo: '03', name: 'HubSpot', src: '/assets/imgs/Trusted_sec/03_hubspot.png' },
      { logo: '04', name: 'Shopify', src: '/assets/imgs/Trusted_sec/04_shopify.png' },
      { logo: '05', name: 'Semrush', src: '/assets/imgs/Trusted_sec/05_semrush.png' },
    ],
  },
  {
    delay: '.7',
    slides: [
      { logo: '04', name: 'Shopify', src: '/assets/imgs/Trusted_sec/04_shopify.png' },
      { logo: '05', name: 'Semrush', src: '/assets/imgs/Trusted_sec/05_semrush.png' },
      { logo: '06', name: 'Ahrefs', src: '/assets/imgs/Trusted_sec/06_ahrefs.png' },
    ],
  },
  {
    delay: '.5',
    slides: [
      { logo: '06', name: 'Ahrefs', src: '/assets/imgs/Trusted_sec/06_ahrefs.png' },
      { logo: '07', name: 'Mailchimp', src: '/assets/imgs/Trusted_sec/07_mailchimp.png' },
      { logo: '08', name: 'Canva', src: '/assets/imgs/Trusted_sec/08_canva.png' },
    ],
  },
  {
    delay: '.6',
    slides: [
      { logo: '07', name: 'Mailchimp', src: '/assets/imgs/Trusted_sec/07_mailchimp.png' },
      { logo: '08', name: 'Canva', src: '/assets/imgs/Trusted_sec/08_canva.png' },
      { logo: '09', name: 'Amazon', src: '/assets/imgs/Trusted_sec/09_amazon.png' },
    ],
  },
  {
    delay: '.7',
    slides: [
      { logo: '08', name: 'Canva', src: '/assets/imgs/Trusted_sec/08_canva.png' },
      { logo: '09', name: 'Amazon', src: '/assets/imgs/Trusted_sec/09_amazon.png' },
      { logo: '10', name: 'Adobe', src: '/assets/imgs/Trusted_sec/10_adobe.png' },
    ],
  },
  {
    delay: '.5',
    slides: [
      { logo: '02', name: 'Meta', src: '/assets/imgs/Trusted_sec/02_meta.png' },
      { logo: '03', name: 'HubSpot', src: '/assets/imgs/Trusted_sec/03_hubspot.png' },
      { logo: '04', name: 'Shopify', src: '/assets/imgs/Trusted_sec/04_shopify.png' },
    ],
  },
];

export const BRAND_TILES_AFTER_REVENUE: BrandTile[] = [
  {
    delay: '.6',
    slides: [
      { logo: '09', name: 'Amazon', src: '/assets/imgs/Trusted_sec/09_amazon.png' },
      { logo: '10', name: 'Adobe', src: '/assets/imgs/Trusted_sec/10_adobe.png' },
      { logo: '01', name: 'Google Ads', src: '/assets/imgs/Trusted_sec/01_google_ads.png' },
    ],
  },
  {
    delay: '.7',
    hideOnMd: true,
    slides: [
      { logo: '10', name: 'Adobe', src: '/assets/imgs/Trusted_sec/10_adobe.png' },
      { logo: '01', name: 'Google Ads', src: '/assets/imgs/Trusted_sec/01_google_ads.png' },
      { logo: '02', name: 'Meta', src: '/assets/imgs/Trusted_sec/02_meta.png' },
    ],
  },
];


export const SERVICES: ServiceItem[] = [
  {
    id: 'performance-marketing',
    number: '[01]',
    navTitle: 'Performance Marketing',
    headline: 'Turn paid campaigns into measurable business growth',
    bullets: [
      'Google, Meta & LinkedIn advertising',
      'Campaign strategy & creative development',
      'Audience targeting & retargeting',
      'Ad budget optimization & scaling',
      'ROAS, CPA & conversion tracking',
    ],
    image: '/assets/imgs/services_img/performance-marketing-dashboard.png',
    imageAlt: 'Performance Marketing Dashboard',
    iconKey: 'paid-ads',
  },
  {
    id: 'seo-content-growth',
    number: '[02]',
    navTitle: 'SEO & Content Growth',
    headline: 'Build search visibility that drives consistent organic growth',
    bullets: [
      'Keyword research & search intent',
      'On-page and technical SEO',
      'SEO-focused content strategy',
      'High-quality link building',
      'Organic traffic & ranking growth',
    ],
    image: '/assets/imgs/services_img/seo-and-content-growth-dashboard.png',
    imageAlt: 'SEO and Content Growth Dashboard',
    iconKey: 'seo',
  },
  {
    id: 'rate-optimization',
    number: '[03]',
    navTitle: 'Conversion Rate Optimization',
    headline: 'Turn more visitors into customers with smarter conversion optimization',
    bullets: [
      'Funnel analysis & user behavior tracking',
      'Landing page optimization',
      'A/B testing & experimentation',
      'UX and messaging improvements',
      'Conversion tracking & performance insights',
    ],
    image: '/assets/imgs/services_img/conversion-rate-optimisation-dashboard.png',
    imageAlt: 'Conversion Rate Optimisation Dashboard',
    iconKey: 'cro',
  },
  {
    id: 'marketing-automation',
    number: '[04]',
    navTitle: 'Marketing Automation',
    headline: 'Automate customer journeys with intelligent marketing workflows',
    bullets: [
      'Email & customer lifecycle automation',
      'CRM integration & management',
      'Lead scoring & audience segmentation',
      'Automated lead nurturing campaigns',
      'Workflow optimization & tracking',
    ],
    image: '/assets/imgs/services_img/marketing-automation-workflow-dashboard.png',
    imageAlt: 'Marketing Automation Workflow Dashboard',
    iconKey: 'automation',
  },
  {
    id: 'analytics-attribution',
    number: '[05]',
    navTitle: 'Analytics & Attribution',
    headline: 'Track, measure and optimize marketing performance with data-driven insights',
    bullets: [
      'Campaign & event tracking setup',
      'Multi-touch attribution modeling',
      'Custom dashboards & reporting',
      'Funnel & customer journey analysis',
      'Data-driven optimization & ROI insights',
    ],
    image: '/assets/imgs/services_img/dark-analytics-dashboard-with-growth-metrics.png',
    imageAlt: 'Analytics and Attribution Growth Metrics Dashboard',
    iconKey: 'analytics',
  },
];


export const STATS_STRIP: StatItem[] = [
  { count: '120', suffix: '%', label: 'ROI increase' },
  { prefix: '$', count: '25', suffix: 'M+', label: 'Ad spend managed' },
  { count: '300', suffix: '+', label: 'Campaigns launched' },
  { count: '18', suffix: 'K+', label: 'Audience reached' },
  { count: '500', suffix: 'K+', label: 'Leads generated' },
];


export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'saas-marketplace',
    title: 'SaaS MRKT',
    category: 'B2B SaaS Marketplace',
    metric: 'B2B SaaS & Cloud Marketplace Platform',
    description:
      'Designed a modern B2B SaaS marketplace that helps businesses discover, compare, and acquire verified software solutions through a clean interface, intuitive navigation, and conversion-focused user experience.',
    image: '/assets/imgs/our_work/SaaS-MRKT-—-B2B-SaaS-Marketplace-Platform-Software-Discovery-.png',
    featured: true,
    outcomes: [
      'Modern SaaS Marketplace Experience',
      'Product Discovery & Comparison',
      'Conversion-Focused Interface',
    ],
    channels: [
      'UI/UX Design',
      'SaaS Marketplace',
      'Responsive Web Design',
    ],
  },
  {
    id: 'tint-studio',
    title: 'Tint Studio LDN',
    category: 'Automotive',
    metric: 'Premium Automotive Detailing Website',
    description:
      'Created a bold digital presence for an automotive detailing studio, highlighting professional vehicle services, premium packages, appointment booking, and high-quality visual storytelling.',
    image: '/assets/imgs/our_work/Tint-Studio-specialises-in-professional-window-tinting-vinyl-wrapping.png',
    outcomes: [
      'Premium Automotive Brand Identity',
      'Service & Package Showcase',
      'Appointment-Focused Experience',
    ],
    channels: [
      'Website Design',
      'Service Presentation',
      'Booking Experience',
    ],
  },
  {
    id: 'binoy-fashion',
    title: 'BINOY',
    category: 'Fashion & Ecommerce',
    metric: 'Premium Ethnic Fashion Ecommerce',
    description:
      'Developed an elegant ecommerce experience for a premium ethnic fashion brand, combining editorial-style visuals, sophisticated typography, product storytelling, and seamless shopping navigation.',
    image: '/assets/imgs/our_work/BINOY-Tradition-in-Style-Premium-Ethnic-.png',
    outcomes: [
      'Premium Fashion Presentation',
      'Elegant Product Discovery',
      'Modern Shopping Experience',
    ],
    channels: [
      'Ecommerce Design',
      'Fashion Branding',
      'Product Experience',
    ],
  },
  {
    id: 'blue-stars',
    title: 'Blue Stars Admissions',
    category: 'Education & Consulting',
    metric: 'College Admissions Consulting Platform',
    description:
      'Designed a professional website for an admissions consulting firm, communicating expertise, personalized student guidance, success stories, and consultation services through a trustworthy digital experience.',
    image: '/assets/imgs/our_work/Blue-Stars-Admissions-Consulting-College-Admissions-Counselors.png',
    outcomes: [
      'Professional Brand Presentation',
      'Consultation-Focused Layout',
      'Student Success Story Showcase',
    ],
    channels: [
      'Corporate Web Design',
      'Education Branding',
      'Lead Generation',
    ],
  },
  {
    id: 'country-bee',
    title: 'Country Bee',
    category: 'Food & Beverage',
    metric: 'Natural & Organic Honey Ecommerce',
    description:
      'Built a vibrant ecommerce brand experience for a natural honey business, using warm product visuals, nature-inspired styling, clear product benefits, and customer-focused shopping sections.',
    image: '/assets/imgs/our_work/Country-Bee-100-Pure-Natural-Forest-Honey-.png',
    outcomes: [
      'Nature-Inspired Brand Experience',
      'Product-Focused Homepage',
      'Trust & Quality Messaging',
    ],
    channels: [
      'Ecommerce Design',
      'Product Branding',
      'Conversion-Focused UI',
    ],
  },
  {
    id: 'west-camp-jaisalmer',
    title: 'West Camp Jaisalmer',
    category: 'Travel & Hospitality',
    metric: 'Luxury Desert Travel & Experiences',
    description:
      'Designed an immersive travel website showcasing Jaisalmer heritage stays, luxury desert camps, guided tours, and curated travel packages with an integrated booking discovery experience.',
    image: '/assets/imgs/our_work/Jaisalmer-Travel-Experiences-A-Land-of-Golden-Stories.png',
    outcomes: [
      'Destination-Focused Visual Storytelling',
      'Hotel & Desert Camp Discovery',
      'Travel Package Search Experience',
    ],
    channels: [
      'Travel Website Design',
      'Booking Experience',
      'Hospitality Branding',
    ],
  },
];


export const SOLUTION_PILLARS: string[] = [
  'Strategy-led digital marketing built around your goals',
  'Creative campaigns that capture attention and drive action',
  'Data-driven decisions for measurable business growth',
  'Long-term partnerships focused on sustainable results',
];

export const TEAM_MEMBERS: TeamMemberItem[] = [
  {
    id: 'darrell-steward',
    name: 'Darrell Steward',
    role: 'UI/UX Designer',
    image: '/assets/imgs/pages/img-17.webp',
    bio: 'Designs high-converting landing systems and brand experiences focused on clarity, velocity, and measurable customer action.',
    specialties: ['Conversion UI Systems', 'Design Architecture', 'Rapid Prototyping'],
  },
  {
    id: 'amelia-courtney',
    name: 'Amelia Courtney',
    role: 'Project Manager',
    image: '/assets/imgs/pages/img-18.webp',
    bio: 'Leads cross-channel campaign delivery, experimentation sprints, and transparent client reporting across growth engagements.',
    specialties: ['Growth Operations', 'Experimentation Sprints', 'Client Delivery'],
  },
  {
    id: 'esther-howard',
    name: 'Esther Howard',
    role: 'Software Developer',
    image: '/assets/imgs/pages/img-19.webp',
    bio: 'Builds fast web experiences, server-side tracking pipelines, and automated CRM integrations that power attribution accuracy.',
    specialties: ['Performance Engineering', 'GA4 & Event Tracking', 'CRM Integrations'],
  },
  {
    id: 'jacob-jones',
    name: 'Jacob Jones',
    role: 'Marketing CEO',
    image: '/assets/imgs/pages/img-20.webp',
    bio: 'Guides full-funnel media strategy and revenue architecture for high-growth SaaS, ecommerce, and enterprise brands.',
    specialties: ['Full-Funnel Strategy', 'Capital Allocation', 'Executive Advisory'],
  },
];


export const GROWTH_PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: '01',
    title: 'Research & Discover',
    description:
      'We understand your business, target audience, competitors, and market to identify the best opportunities for growth.',
    avatar: '/assets/imgs/template/avatar/avatar-10.webp',
  },
  {
    number: '02',
    title: 'Strategy & Planning',
    description:
      'We build a tailored marketing strategy with the right channels, clear goals, and measurable performance targets.',
    avatar: '/assets/imgs/template/avatar/avatar-11.webp',
  },
  {
    number: '03',
    title: 'Create & Launch',
    description:
      'From compelling creatives to targeted campaigns, we launch marketing experiences designed to attract and convert.',
    avatar: '/assets/imgs/template/avatar/avatar-12.webp',
  },
  {
    number: '04',
    title: 'Optimize & Scale',
    description:
      'We analyze campaign performance, test new opportunities, and optimize every channel to maximize your return on investment.',
    avatar: '/assets/imgs/template/avatar/avatar-13.webp',
  },
  {
    number: '05',
    title: 'Track & Grow',
    description:
      'We measure real results, share actionable insights, and continuously improve your marketing for sustainable business growth.',
    avatar: '/assets/imgs/template/avatar/avatar-14.webp',
  },
];


export const JOURNAL_ARTICLES: JournalArticleItem[] = [
  {
    id: 'scaling-paid-ads-roas',
    category: 'Paid Media',
    title: 'Scaling Meta & Google Ads Without Losing ROAS Efficiency',
    author: 'Jacob Jones',
    date: 'Nov 18, 2026',
    image: '/assets/imgs/pages/img-71.webp',
    excerpt:
      'How structured creative testing, budget pacing, and audience consolidation keep acquisition costs predictable as spend scales.',
    keyTakeaways: [
      'Separate high-intent capture campaigns from broad prospecting tests.',
      'Rotate fresh creative hooks every two weeks to prevent ad fatigue.',
      'Optimize bidding around qualified pipeline value rather than raw clicks.',
    ],
  },
  {
    id: 'search-intent-organic-pipeline',
    category: 'SEO Growth',
    title: 'Search Intent Mapping: Turning Organic Traffic Into Pipeline',
    author: 'Amelia Courtney',
    date: 'Nov 11, 2026',
    image: '/assets/imgs/pages/img-72.webp',
    excerpt:
      'A practical framework for prioritizing commercial-intent keywords, comparison pages, and technical SEO wins that convert.',
    keyTakeaways: [
      'Prioritize bottom-of-funnel solution and comparison queries first.',
      'Align internal linking and CTAs with the visitor’s buying stage.',
      'Track organic assisted conversions alongside keyword rankings.',
    ],
  },
  {
    id: 'landing-page-cro-fixes',
    category: 'CRO',
    title: 'Landing Page Psychology: 5 Friction Fixes That Lift Conversions',
    author: 'Darrell Steward',
    date: 'Nov 4, 2026',
    image: '/assets/imgs/pages/img-73.webp',
    excerpt:
      'Small hierarchy, messaging, and form-flow improvements that turn existing ad clicks into measurable revenue gains.',
    keyTakeaways: [
      'Match above-the-fold headlines directly to the referring campaign promise.',
      'Place verifiable proof and client metrics right before primary CTAs.',
      'Simplify lead forms to capture high-intent inquiries without drop-off.',
    ],
  },
  {
    id: 'server-side-attribution-funnels',
    category: 'Attribution',
    title: 'Server-Side Tracking & Multi-Touch Attribution for Modern Funnels',
    author: 'Esther Howard',
    date: 'Oct 26, 2026',
    image: '/assets/imgs/pages/img-51.webp',
    excerpt:
      'Closing signal gaps across GA4, Meta CAPI, and CRM events so marketing teams allocate spend with complete clarity.',
    keyTakeaways: [
      'Pair browser pixels with first-party server-side conversion events.',
      'Connect CRM deal stages back to ad platforms for smarter bidding.',
      'Evaluate channel contribution across first-touch and assisted journeys.',
    ],
  },
  {
    id: 'lifecycle-email-automation',
    category: 'Automation',
    title: 'Lifecycle Email Workflows That Recover Lost Leads Automatically',
    author: 'Amelia Courtney',
    date: 'Oct 18, 2026',
    image: '/assets/imgs/pages/img-52.webp',
    excerpt:
      'Building behavior-triggered nurture sequences that re-engage prospects, shorten sales cycles, and increase customer LTV.',
    keyTakeaways: [
      'Trigger personalized follow-ups from page depth and form abandonment.',
      'Score leads by engagement signals before routing to sales teams.',
      'Test plain-text founder notes alongside visual product proof.',
    ],
  },
  {
    id: 'high-converting-ad-creative',
    category: 'Creative',
    title: 'Why High-Converting Ad Creative Starts With Positioning Clarity',
    author: 'Jacob Jones',
    date: 'Oct 9, 2026',
    image: '/assets/imgs/pages/img-53.webp',
    excerpt:
      'How sharp value framing, contrast-led art direction, and clear proof points lower blended acquisition costs in crowded feeds.',
    keyTakeaways: [
      'Hook viewers in the first three seconds with a concrete outcome.',
      'Keep visual tone consistent from paid social ads to landing pages.',
      'Build modular creative templates for rapid weekly A/B iteration.',
    ],
  },
];

export const POPULAR_SEARCHES: string[] = [
  'UI / UX Design',
  'Photography',
  'Digital Marketing',
  'Creative',
  'Innovative',
  'Visionary',
  'Disruptive',
  'Adaptive',
  'Reliable',
  'Scalable',
  'Impactful',
  'Dynamic',
];

export const HEADER_MENU_ITEMS: NavMenuItem[] = [
  {
    label: 'Home',
    href: '/#hero',
  },
  {
    label: 'Services',
    href: '/#services',
    isMegaMenu: true,
    columns: [
      {
        title: 'Core Capabilities',
        items: [
          { label: 'Performance Marketing', href: '/#services' },
          { label: 'SEO & Content Growth', href: '/#services' },
          { label: 'Conversion Optimization', href: '/#services' },
          { label: 'Marketing Automation', href: '/#services' },
          { label: 'Analytics & Attribution', href: '/#services' },
        ],
      },
      {
        title: 'Growth System',
        items: [
          { label: 'Our Growth Process', href: '/#process' },
          { label: 'Why Nexa Solutions', href: '/#solutions' },
          { label: 'Trusted Platforms', href: '/#brands' },
          { label: 'Free Growth Audit', href: '/#growth-audit', action: 'open-audit' },
        ],
      },
    ],
  },
  {
    label: 'Work',
    href: '/#case-studies',
    isMegaMenu: true,
    columns: [
      {
        title: 'Featured Projects',
        items: [
          { label: 'SaaS MRKT — B2B Marketplace', href: '/#case-studies', action: 'open-case', targetId: 'saas-marketplace' },
          { label: 'Tint Studio LDN — Automotive', href: '/#case-studies', action: 'open-case', targetId: 'tint-studio' },
          { label: 'BINOY — Fashion Ecommerce', href: '/#case-studies', action: 'open-case', targetId: 'binoy-fashion' },
        ],
      },
      {
        title: 'Client Case Studies',
        items: [
          { label: 'Blue Stars — Education', href: '/#case-studies', action: 'open-case', targetId: 'blue-stars' },
          { label: 'Country Bee — Organic D2C', href: '/#case-studies', action: 'open-case', targetId: 'country-bee' },
          { label: 'West Camp — Hospitality', href: '/#case-studies', action: 'open-case', targetId: 'west-camp-jaisalmer' },
        ],
      },
    ],
  },
  {
    label: 'About',
    href: '/#solutions',
    items: [
      { label: 'Agency Overview', href: '/#solutions' },
      { label: 'Growth Process', href: '/#process' },
      { label: 'Leadership Team', href: '/#team' },
      { label: 'Trusted Brands', href: '/#brands' },
    ],
  },
  {
    label: 'Journal',
    href: '/#journal',
    items: [
      { label: 'All Growth Articles', href: '/#journal' },
      { label: 'Scaling Paid Ads & ROAS', href: '/#journal', action: 'open-article', targetId: 'scaling-paid-ads-roas' },
      { label: 'Search Intent & SEO Pipeline', href: '/#journal', action: 'open-article', targetId: 'search-intent-organic-pipeline' },
      { label: 'Landing Page CRO Fixes', href: '/#journal', action: 'open-article', targetId: 'landing-page-cro-fixes' },
      { label: 'Monthly Newsletter', href: '/#newsletter' },
    ],
  },
  {
    label: 'Contact',
    href: '/#contact',
    items: [
      { label: 'Contact & Office', href: '/#contact' },
      { label: 'Request Growth Audit', href: '/#growth-audit', action: 'open-audit' },
    ],
  },
];
