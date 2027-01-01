import { Project, ServiceItem, LifecycleStep, TeamMemberRole, EngagementPackage, FaqItem } from '../types';

export const projectsData: Project[] = [
  {
    id: 'ai-home-decorator',
    title: 'AI Home Decorator',
    tagline: 'AI Interior Styling App',
    category: 'ai',
    categoryLabel: 'AI & Mobile',
    iconLetter: 'AI',
    iconGradient: 'from-blue-500 to-cyan-400',
    description:
      'Snap a room photo, pick a style, and generate realistic interior redesigns while keeping walls and lighting natural.',
    highlights: ['5,000+ installs on Google Play'],
    tags: ['Gemini AI', 'React', 'Supabase', 'Mobile'],
    image: '/images/portfolio/hde-hero.png',
    appLogo: '/images/ai-home-decorator-logo.jpg',
    webLink: 'https://aihomedecorator.com/',
    playStoreLink: 'https://play.google.com/store/apps/details?id=com.aihomedecorator.twa',
    orderType: 'ai-mobile',
    caseStudy: {
      problem: 'Homeowners struggled to visualize room redesigns before spending on furniture or paint.',
      solution: 'Built a web and Android TWA app with Gemini image-to-image styling, user auth, and galleries.',
      result: 'Live on Google Play with 5,000+ installs and active global usage.',
    },
  },
  {
    id: 'hde-directory-estimator',
    title: 'HDE Estimator & Directory',
    tagline: 'Multi-Region Construction & Real Estate Hub',
    category: 'saas',
    categoryLabel: 'Multi-Region SaaS',
    iconLetter: 'HDE',
    iconGradient: 'from-blue-600 to-indigo-500',
    description:
      'Domain-separated web apps tailored to each region—local costs, real estate calculators, and verified directories for India, USA, and Dubai.',
    highlights: ['3 domain-separated regional web apps + Play Store'],
    tags: ['Multi-Domain', 'React', 'Supabase', 'PWA'],
    image: '/images/portfolio/hde-banner.png',
    appLogo: '/images/hde-directory-logo.png',
    webLink: 'https://www.homedesignenglish.com/',
    playStoreLink: 'https://play.google.com/store/apps/details?id=in.toolwebsite.twa',
    regionLinks: [
      { label: 'India / Global', url: 'https://www.homedesignenglish.com/' },
      { label: 'USA', url: 'https://us.homedesignenglish.com/' },
      { label: 'Dubai / UAE', url: 'https://dubai.homedesignenglish.com/' },
    ],
    orderType: 'saas',
    caseStudy: {
      problem: 'Construction costs, units, and real estate rules differ completely across countries.',
      solution: 'Built dedicated subdomain web apps (main, us., dubai.) tailored to each regional market.',
      result: 'Focused calculators and directories served cleanly per region, plus a Google Play PWA.',
    },
  },
  {
    id: 'desipdf',
    title: 'DesiPDF',
    tagline: 'Private PDF & Exam Image Tools',
    category: 'saas',
    categoryLabel: 'Web Tool',
    iconLetter: 'PDF',
    iconGradient: 'from-blue-600 to-indigo-600',
    description:
      'Convert PDF to JPG, compress PDFs, resize SSC/UPSC/IBPS exam photos, and unlock e-Aadhaar PDFs—100% privately in the browser.',
    highlights: ['100% private client-side processing'],
    tags: ['PDF Tools', 'Image Resize', 'Browser App'],
    image: '/images/desipdf-icon.svg',
    appLogo: '/images/desipdf-icon.svg',
    webLink: 'https://www.convertpdftojpg.in/',
    playStoreLink: null,
    orderType: 'saas',
    caseStudy: {
      problem: 'Students and citizens had to upload sensitive IDs and exam photos to untrusted PDF sites.',
      solution: 'Engineered browser-based PDF conversion, compression, photo resizing, and e-Aadhaar tools.',
      result: 'Fast, free tools that process files 100% locally with zero server uploads.',
    },
  },
  {
    id: 'hde-studio-cad',
    title: 'HDE Studio CAD',
    tagline: '2D/3D Floor Plan Tool',
    category: 'desktop',
    categoryLabel: 'Desktop & CAD',
    iconLetter: 'CAD',
    iconGradient: 'from-cyan-500 to-blue-600',
    description:
      'Desktop drafting software with custom furniture blocks, live dimensions, layers, and print-ready PDF blueprints.',
    highlights: ['High-resolution vector PDF exports'],
    tags: ['Desktop', 'Canvas 2D', 'PDF Engine'],
    image: '/images/portfolio/workspace.webp',
    appLogo: '/images/hde-icon.png',
    gallery: [
      '/images/portfolio/workspace.webp',
      '/images/portfolio/cad blocks.webp',
      '/images/portfolio/Dimension.webp',
      '/images/portfolio/wall drafting.webp',
      '/images/portfolio/flooring.webp',
      '/images/portfolio/Doors and windows.webp',
      '/images/portfolio/pdf.webp',
    ],
    webLink: null,
    playStoreLink: null,
    orderType: 'desktop-cad',
    caseStudy: {
      problem: 'General CAD tools felt heavy for quick architectural floor plans and working sheets.',
      solution: 'Built a lightweight Canvas 2D drafting workspace with custom furniture blocks and snapping.',
      result: 'Exports crisp, print-ready monochrome vector PDF blueprints in seconds.',
    },
  },
  {
    id: 'hde-cloud-r2',
    title: 'Cloud Asset & PDF Hub',
    tagline: 'Fast File Storage Backend',
    category: 'backend',
    categoryLabel: 'Backend & Cloud',
    iconLetter: 'R2',
    iconGradient: 'from-emerald-500 to-teal-600',
    description:
      'Encrypted storage built on Cloudflare R2 with automated PDF generation and zero-egress asset delivery.',
    highlights: ['Zero-egress Cloudflare R2 storage'],
    tags: ['Cloudflare R2', 'Node.js', 'S3 API'],
    image: '/images/portfolio/pdf.webp',
    webLink: null,
    playStoreLink: null,
    orderType: 'backend',
  },
  {
    id: 'hde-cli-toolchain',
    title: 'Automation & CLI Suite',
    tagline: 'Cross-Platform Dev Tools',
    category: 'cli',
    categoryLabel: 'CLI & DevOps',
    iconLetter: 'CLI',
    iconGradient: 'from-slate-600 to-slate-800',
    description:
      'Command-line tools that scaffold modules, sync database schemas, convert assets, and streamline deployments.',
    highlights: ['Works on macOS, Windows & Linux'],
    tags: ['Node.js', 'CLI', 'CI/CD'],
    image: '/images/portfolio/Layers.webp',
    webLink: null,
    playStoreLink: null,
    orderType: 'cli',
  },
];

export const servicesData: ServiceItem[] = [
  {
    id: 'web-saas',
    title: 'Web Apps & SaaS',
    category: 'Web',
    badge: 'Most requested',
    color: 'text-blue-600',
    iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-300',
    description: 'Fast, responsive websites, client portals, and full-stack SaaS products built with React and Next.js.',
    capabilities: [
      'React, Next.js & TypeScript',
      'User login, dashboards & billing',
      'SEO-friendly & mobile-first',
      'Progressive Web Apps (PWA)',
    ],
  },
  {
    id: 'backend-api',
    title: 'Backend, Databases & APIs',
    category: 'Backend',
    badge: 'Secure & scalable',
    color: 'text-emerald-600',
    iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300',
    description: 'Reliable APIs, database design, payments, and cloud storage built to stay fast as you grow.',
    capabilities: [
      'Node.js, FastAPI & PostgreSQL / Supabase',
      'Stripe, Razorpay & PayPal integrations',
      'Cloudflare R2 & AWS S3 file storage',
      'Auth, permissions & webhooks',
    ],
  },
  {
    id: 'ai-integration',
    title: 'AI & Smart Automation',
    category: 'AI',
    badge: 'Practical AI',
    color: 'text-purple-600',
    iconBg: 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300',
    description: 'Add useful AI features to your app—image generation, chat assistants, search, or workflow automation.',
    capabilities: [
      'Gemini / Google AI Studio & OpenAI',
      'Image-to-image & vision workflows',
      'Document parsing & semantic search',
      'Automated background tasks',
    ],
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    category: 'Mobile',
    badge: 'Android & iOS',
    color: 'text-rose-600',
    iconBg: 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300',
    description: 'Smooth Android and iOS apps that work offline and ship directly to Google Play and the App Store.',
    capabilities: [
      'React Native, Flutter & TWA',
      'Google Play Store publishing',
      'Offline sync & push notifications',
      'Camera & native device features',
    ],
  },
  {
    id: 'desktop-apps',
    title: 'Desktop & CAD Tools',
    category: 'Desktop',
    badge: 'High precision',
    color: 'text-amber-600',
    iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300',
    description: 'Custom desktop tools, 2D/3D floor planners, and vector editors with clean PDF exports.',
    capabilities: [
      'Electron & Tauri desktop apps',
      'Canvas 2D / 3D drafting engines',
      'Dynamic dimensioning & layers',
      'Print-ready PDF export pipelines',
    ],
  },
  {
    id: 'lifecycle-support',
    title: 'CLI, Fixes & Cloud Hosting',
    category: 'Support',
    badge: 'Ongoing care',
    color: 'text-cyan-600',
    iconBg: 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300',
    description: 'Command-line tools, bug fixes for existing apps, performance tuning, and managed hosting.',
    capabilities: [
      'Bug fixing & codebase cleanup',
      'CLI tools & deployment scripts',
      'Managed cloud hosting & backups',
      'Security updates & monitoring',
    ],
  },
];

export const lifecycleSteps: LifecycleStep[] = [
  {
    step: '1',
    title: 'Scope Check',
    subtitle: 'Honest Yes or No',
    description: 'We review your idea and tell you clearly if we can build it well.',
    badge: 'Step 1',
  },
  {
    step: '2',
    title: 'Design',
    subtitle: 'Simple wireframes',
    description: 'We map out clean screens, user flows, and data structure before coding.',
    badge: 'Step 2',
  },
  {
    step: '3',
    title: 'Build',
    subtitle: 'Weekly progress',
    description: 'We engineer the frontend, backend, AI, or mobile pieces with regular demos.',
    badge: 'Step 3',
  },
  {
    step: '4',
    title: 'Launch',
    subtitle: 'Live deployment',
    description: 'We deploy to the cloud or Google Play with domains, SSL, and analytics.',
    badge: 'Step 4',
  },
  {
    step: '5',
    title: 'Support',
    subtitle: 'Fixes & hosting',
    description: 'We handle bugs, updates, backups, and ongoing maintenance after launch.',
    badge: 'Step 5',
  },
];

export const teamRolesData: TeamMemberRole[] = [
  {
    role: 'Frontend Developers',
    focus: 'UI & speed',
    description: 'Responsive React, Next.js, and TypeScript interfaces built for clarity.',
  },
  {
    role: 'Backend Engineers',
    focus: 'APIs & databases',
    description: 'Secure PostgreSQL, Supabase, and cloud storage systems.',
  },
  {
    role: 'Full Stack Developers',
    focus: 'End-to-end apps',
    description: 'Complete products combining UI, login, payments, and business logic.',
  },
  {
    role: 'UI/UX & Graphic Designers',
    focus: 'Design & branding',
    description: 'Clean layouts, icons, and design systems users understand immediately.',
  },
  {
    role: 'SEO & Growth Researchers',
    focus: 'Visibility',
    description: 'Search readiness and Play Store optimization so customers find you.',
  },
  {
    role: 'Translators',
    focus: 'Localization',
    description: 'Clear multi-language copy for apps reaching global audiences.',
  },
];

export const industriesData: string[] = [
  'Architecture & CAD',
  'Construction & Estimation',
  'SaaS & Client Portals',
  'E-Commerce',
  'Interior Design',
  'Real Estate',
  'Developer Tools',
  'Operations',
];

export const engagementPackagesData: EngagementPackage[] = [
  {
    id: 'audit-fix',
    title: 'Bug Fix or Audit',
    tagline: 'Fixed scope · Fast turnaround',
    badge: 'Start small',
    description: 'Best when you already have an app with bugs, slow pages, or deployment trouble.',
    bullets: [
      'Codebase review & clear fix list',
      'Resolve stubborn bugs & broken flows',
      'Speed, SEO & hosting cleanup',
    ],
    ctaLabel: 'Request an audit',
    scopes: ['Existing Code Refactoring & Audit', 'Bug Fixing & Performance Optimization'],
  },
  {
    id: 'custom-mvp',
    title: 'Custom App Build',
    tagline: 'Milestone-based quote',
    badge: 'Most popular',
    description: 'Go from an idea to a launched web app, mobile app, AI feature, or desktop tool.',
    bullets: [
      'Simple wireframes before coding',
      'Weekly working demos you can test',
      'Live deployment with full code ownership',
    ],
    ctaLabel: 'Plan your app',
    appType: 'Full Stack SaaS',
    scopes: ['From Scratch to Production'],
  },
  {
    id: 'care-hosting',
    title: 'Support & Hosting',
    tagline: 'Flexible monthly plan',
    badge: 'Ongoing care',
    description: 'Keep your live app healthy, updated, backed up, and ready for real customers.',
    bullets: [
      'Managed cloud hosting & SSL',
      'Security & dependency updates',
      'Priority fixes & small enhancements',
    ],
    ctaLabel: 'Ask about support',
    scopes: ['Cloud Hosting & Maintenance (24/7)', 'Bug Fixing & Performance Optimization'],
  },
];

export const faqData: FaqItem[] = [
  {
    question: 'Who owns the source code?',
    answer:
      'You do. Once the agreed work is complete and settled, we hand over the full repository, credentials, and deployment access.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'Bug fixes and audits usually take a few days to two weeks. A focused custom web or mobile MVP typically ships in 3 to 6 weeks depending on scope.',
  },
  {
    question: 'How much does a custom app cost?',
    answer:
      'Every project is scoped honestly after a short chat. Smaller fixes use a fixed price, full builds use milestone pricing, and support is a simple monthly plan—no hidden retainers.',
  },
  {
    question: 'How do we communicate during the build?',
    answer:
      'You talk directly with the engineer building your app over WhatsApp, email, or a quick call, with regular live preview links so there are no surprises.',
  },
];
