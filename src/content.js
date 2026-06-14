// ============================================================
// CONTENT.JS — Central content file for Elle Ullmann website
// Edit ALL text here. Components import from this file.
// ============================================================

export const SITE = {
  name: 'Elle Ullmann',
  tagline: 'AI Expert & Consultant',
  email: 'elle@elleverse.xyz',
  phone: '+1 (555) 000-0000',
  location: 'San Francisco, CA',
  social: {
    twitter: 'https://twitter.com/elleullmann',
    linkedin: 'https://linkedin.com/in/elleullmann',
    instagram: 'https://instagram.com/elleullmann',
  },
}

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export const HERO = {
  tag: '✦ AI Consultant & Creator',
  headline: 'Build Smarter.\nGrow Faster.\nWith AI.',
  subheadline:
    'I help forward-thinking businesses and leaders harness artificial intelligence to multiply revenue, automate what slows them down, and build real competitive advantage.',
  cta_primary: { label: 'Work With Me', to: '/contact' },
  cta_secondary: { label: 'View Services', to: '/services' },
}

export const STATS = [
  { value: '50+', label: 'AI Projects Delivered' },
  { value: '10x', label: 'Average Client ROI' },
  { value: '200+', label: 'Clients Transformed' },
]

export const PRESS = {
  label: 'As Seen In',
  outlets: [
    'Forbes',
    'TechCrunch',
    'Fast Company',
    'Wired',
    'MIT Technology Review',
    'The New York Times',
    'Harvard Business Review',
    'Bloomberg',
  ],
}

export const SERVICES_PREVIEW = {
  tag: '✦ What I Do',
  headline: 'AI Solutions That Actually Move the Needle',
  subheadline:
    'From strategy to implementation, I deliver end-to-end AI transformation — built around your business goals, not buzzwords.',
}

export const SERVICES = [
  {
    icon: '⚡',
    title: 'AI Strategy & Consulting',
    shortDesc: 'Roadmaps that align AI investment with real business outcomes.',
    description:
      'I work with executives and founders to identify the highest-leverage AI opportunities in your business, build a phased roadmap, and ensure every investment ties directly to measurable outcomes. No jargon, no fluff — just clear direction.',
    features: [
      'AI readiness assessment',
      'Custom roadmap & prioritization',
      'ROI modeling & business cases',
      'Board & stakeholder presentations',
    ],
    tag: 'Most Popular',
  },
  {
    icon: '🛠️',
    title: 'AI Implementation',
    shortDesc: 'End-to-end build and deployment of AI systems that work.',
    description:
      'From prototype to production, I lead the hands-on implementation of AI tools, automations, and custom models. I bridge the gap between technical teams and business leaders to ship solutions that actually get used.',
    features: [
      'Custom AI workflow automation',
      'LLM integration & fine-tuning',
      'Data pipeline architecture',
      'Team handoff & documentation',
    ],
    tag: 'High Impact',
  },
  {
    icon: '🎓',
    title: 'AI Education & Workshops',
    shortDesc: 'Hands-on training that turns your team into AI power users.',
    description:
      'I run immersive workshops and training programs for leadership teams, marketing departments, and operations staff — turning AI skeptics into confident practitioners who generate real value from day one.',
    features: [
      'Executive AI literacy programs',
      'Hands-on tool training',
      'Custom curriculum development',
      'Ongoing coaching & office hours',
    ],
    tag: 'Transform Your Team',
  },
  {
    icon: '📈',
    title: 'AI-Powered Growth Marketing',
    shortDesc: 'AI-native campaigns that acquire, convert, and retain.',
    description:
      'I combine deep marketing expertise with AI tooling to build campaigns, content engines, and personalization systems that outperform traditional approaches — at a fraction of the cost.',
    features: [
      'AI content & SEO systems',
      'Personalization at scale',
      'Automated campaign management',
      'Conversion rate optimization',
    ],
    tag: 'Revenue Driver',
  },
]

export const TESTIMONIALS = {
  tag: '✦ Client Stories',
  headline: 'Real Results from Real Businesses',
  items: [
    {
      quote:
        'Elle transformed how our entire company thinks about AI. Within 90 days, we had automated 40% of our manual workflows and tripled our content output.',
      name: 'Sarah Chen',
      title: 'VP of Operations',
      company: 'NovaTech Solutions',
      avatar: 'SC',
    },
    {
      quote:
        'The ROI was almost immediate. Elle\'s strategy led to a 12x return on our AI investment in the first year. I wish we\'d engaged her sooner.',
      name: 'Marcus Rodriguez',
      title: 'CEO',
      company: 'Meridian Capital',
      avatar: 'MR',
    },
    {
      quote:
        'Our workshop with Elle completely changed how our marketing team operates. We went from dreading AI to genuinely excited about what\'s possible.',
      name: 'Priya Kapoor',
      title: 'CMO',
      company: 'Bloom Digital',
      avatar: 'PK',
    },
    {
      quote:
        'Elle has an incredible ability to cut through the hype and focus on what actually matters for your specific business. Game-changing advisor.',
      name: 'James Whitfield',
      title: 'Founder',
      company: 'Basecamp Ventures',
      avatar: 'JW',
    },
  ],
}

export const BLOG = {
  tag: '✦ Latest Thinking',
  headline: 'Ideas & Insights on AI',
  subheadline: 'Practical guides, strategic frameworks, and honest takes on what\'s actually working in AI right now.',
  cta: { label: 'View All Posts', to: '/blog' },
}

export const BLOG_POSTS = [
  {
    id: 1,
    slug: 'ai-roi-framework-2025',
    tag: 'Strategy',
    title: 'The AI ROI Framework Every Executive Needs in 2025',
    excerpt:
      'Most companies are measuring AI impact wrong. Here\'s the framework I use with Fortune 500 clients to quantify value, build business cases, and justify ongoing investment.',
    fullExcerpt:
      'Most companies measure AI by the number of tools they\'ve bought. That\'s the wrong metric. The right question is: what\'s the measurable business impact? I\'ve developed a three-layer ROI framework — efficiency gains, revenue uplift, and risk reduction — that gives executives a rigorous, defensible way to quantify AI value and make smarter investment decisions. In this post, I break down each layer with real client examples.',
    date: 'June 10, 2025',
    readTime: '8 min read',
  },
  {
    id: 2,
    slug: 'prompt-engineering-for-business',
    tag: 'Practical AI',
    title: 'Prompt Engineering Is a Business Skill Now — Here\'s How to Master It',
    excerpt:
      'The teams getting 10x results from AI tools aren\'t using fancier models. They\'re writing better prompts. This is the practical guide I give every client I onboard.',
    fullExcerpt:
      'I\'ve reviewed how hundreds of business professionals use AI tools. The gap between mediocre and exceptional output almost never comes down to the tool — it comes down to the prompt. In this guide, I share the exact prompting frameworks my clients use: the TASK method, role-priming for consistency, iterative refinement loops, and how to build prompt libraries your whole team can share and improve over time.',
    date: 'May 28, 2025',
    readTime: '6 min read',
  },
  {
    id: 3,
    slug: 'ai-automation-without-job-loss',
    tag: 'Leadership',
    title: 'How to Automate with AI Without Destroying Employee Morale',
    excerpt:
      'The #1 mistake I see companies make when rolling out AI automation. Here\'s how to do it right — getting the efficiency gains while keeping your best people energized.',
    fullExcerpt:
      'Every time a company announces an AI automation initiative, the best employees start polishing their resumes. This doesn\'t have to happen. The companies seeing the biggest long-term gains from AI are the ones that involve their teams early, reframe automation as augmentation, and build clear upskilling pathways. I\'ve helped 30+ companies navigate this transition — here\'s the playbook that actually works.',
    date: 'May 14, 2025',
    readTime: '7 min read',
  },
  {
    id: 4,
    slug: 'custom-ai-tools-vs-off-shelf',
    tag: 'Technology',
    title: 'Custom AI vs. Off-the-Shelf Tools: When to Build and When to Buy',
    excerpt:
      'Should your company build custom AI, or buy existing solutions? The answer isn\'t what most vendors will tell you. Here\'s the decision framework I use with clients.',
    fullExcerpt:
      'Vendors want you to buy their platform. Your engineering team wants to build. The truth? Most businesses should start with off-the-shelf tools and build custom only when they\'ve clearly outgrown them. I outline the exact criteria that should inform the build-vs-buy decision: data sensitivity, differentiation value, integration complexity, and total cost of ownership over a 3-year horizon.',
    date: 'April 30, 2025',
    readTime: '9 min read',
  },
  {
    id: 5,
    slug: 'ai-content-engine',
    tag: 'Marketing',
    title: 'How I Built an AI Content Engine That Produces 30 Pieces a Week',
    excerpt:
      'Inside the exact AI-powered content workflow I built for a client that scaled from 4 blog posts a month to 30+ pieces per week — without adding headcount.',
    fullExcerpt:
      'Content is still king, but producing it at scale used to require large teams. I\'ll walk you through the exact workflow I\'ve deployed for multiple clients: topic research automation, AI-assisted drafting with brand voice calibration, human editing checkpoints, SEO optimization, and multi-channel repurposing. The result: 7x content output, dramatically lower per-piece costs, and measurably better SEO performance.',
    date: 'April 15, 2025',
    readTime: '11 min read',
  },
  {
    id: 6,
    slug: 'ai-strategy-mistakes',
    tag: 'Strategy',
    title: '7 AI Strategy Mistakes I See Companies Make (And How to Avoid Them)',
    excerpt:
      'After consulting with 200+ businesses on their AI strategies, I\'ve seen the same mistakes over and over. Here\'s the field guide to avoiding them.',
    fullExcerpt:
      'Mistake #1: Treating AI as an IT project. Mistake #2: Starting with technology instead of problems. Mistake #3: Underinvesting in data quality. Mistake #4: Skipping change management. Mistakes #5-7 are the subtle ones that kill otherwise solid initiatives. I\'ve seen each of these derail multi-million-dollar AI investments. This post breaks down each mistake, why it happens, and what to do instead.',
    date: 'March 28, 2025',
    readTime: '10 min read',
  },
]

export const CONTACT = {
  tag: '✦ Get In Touch',
  headline: 'Ready to Build Something Remarkable?',
  subheadline:
    'Whether you\'re just starting your AI journey or ready to scale, I\'d love to hear about your goals. Send me a message and I\'ll get back to you within 24 hours.',
  info: [
    { icon: '✉️', label: 'Email', value: 'elle@elleverse.xyz', href: 'mailto:elle@elleverse.xyz' },
    { icon: '📍', label: 'Location', value: 'San Francisco, CA (Available Worldwide)', href: null },
    { icon: '⏱️', label: 'Response Time', value: 'Within 24 hours', href: null },
  ],
  form: {
    namePlaceholder: 'Your full name',
    emailPlaceholder: 'your@email.com',
    companyPlaceholder: 'Your company (optional)',
    subjectOptions: [
      'Select a topic...',
      'AI Strategy & Consulting',
      'AI Implementation',
      'AI Education & Workshops',
      'Speaking Engagement',
      'Media / Press Inquiry',
      'Other',
    ],
    messagePlaceholder: 'Tell me about your project, goals, or questions...',
    submitLabel: 'Send Message',
    successMessage:
      'Message received! I\'ll be in touch within 24 hours.',
  },
}

export const CTA_SECTION = {
  headline: 'The Best Time to Start Your AI Transformation Is Now.',
  subheadline:
    'Companies that move early on AI gain compounding advantages. Let\'s make sure yours is one of them.',
  cta_primary: { label: 'Book a Free Discovery Call', to: '/contact' },
  cta_secondary: { label: 'View Case Studies', to: '/blog' },
}

export const FOOTER = {
  tagline:
    'AI expert, consultant, and creator helping businesses unlock the transformative power of artificial intelligence. Building the future, one strategy at a time.',
  copyright: 'Elle Ullmann. All rights reserved.',
}
