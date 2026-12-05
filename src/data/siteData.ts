export type PageRoute =
  | 'home'
  | 'services'
  | 'about'
  | 'approach'
  | 'insights'
  | 'article'
  | 'contact';

export interface ArticleData {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  authorRole: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaway: string;
}

export const BUSINESS = {
  shortName: 'Oraganti',
  fullName: 'Oraganti Overseas Educational Services',
  category: 'Educational & Visa Consultant',
  rating: '5.0',
  reviewCount: 6,
  city: 'Hyderabad',
  neighborhood: 'Moosarambagh · Dilsukhnagar',
  addressLine1: 'East, SBI Officers Colony Rd, Moosarambagh',
  addressLine2: 'Pragathi Nagar, Dilsukhnagar, Hyderabad, Telangana 500036',
  fullAddress:
    'East, SBI Officers Colony Rd, Moosarambagh, Pragathi Nagar, Dilsukhnagar, Hyderabad, Telangana 500036',
  plusCode: '9GC9+56 Hyderabad, Telangana',
  mapsUrl:
    'https://www.google.com/maps/place/Oraganti+Overseas+Educational+Services/@17.3704359,78.5154389,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb9959a7fdb501:0x2b70a7581fb0e7cd!8m2!3d17.3704308!4d78.5180138!16s%2Fg%2F11x5fm71pp',
  email: 'hello@oragantioverseas.com',
  hoursSummary: 'Mon – Sat · 10:00 AM – 6:00 PM',
  hoursTable: [
    { day: 'Monday', hours: '10:00 AM – 6:00 PM' },
    { day: 'Tuesday', hours: '10:00 AM – 6:00 PM' },
    { day: 'Wednesday', hours: '10:00 AM – 6:00 PM' },
    { day: 'Thursday', hours: '10:00 AM – 6:00 PM' },
    { day: 'Friday', hours: '10:00 AM – 6:00 PM' },
    { day: 'Saturday', hours: '10:00 AM – 6:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ],
};

export const REVIEWS = [
  {
    id: 'sai-sai',
    author: 'Sai Sai',
    meta: '6 reviews · Google Verified',
    rating: 5,
    highlight: 'UK Youth Mobility Scheme (Ballot) Visa',
    quote:
      'I had a wonderful experience with Oraganti Overseas. They handled my entire UK Youth Mobility Scheme (Ballot) visa process from start to finish without any complications. The team was very supportive, professional, and helpful throughout the process. They guided me at every step, clarified all my doubts, and made the entire visa process smooth and stress-free.',
  },
  {
    id: 'rakshith-chintu',
    author: 'Rakshith Chintu',
    meta: '2 reviews · Google Verified',
    rating: 5,
    highlight: 'Placement within 1 Week',
    quote:
      "It's a very good consultancy I got placement within a week.",
  },
];

export const DESTINATIONS = [
  'United Kingdom',
  'Ireland',
  'Australia',
  'Canada',
  'Germany',
  'United States',
  'New Zealand',
  'Europe',
];

export const SERVICES_CARDS = [
  {
    number: '01.',
    id: 'admissions',
    title: 'Study Abroad & Admissions',
    description:
      'University shortlisting, SOP & LOR craft, and scholarship strategy grounded in your academic profile — not generic lists.',
    tags: ['University shortlist', 'SOP & LOR', 'Scholarships'],
    theme: 'stone' as const,
  },
  {
    number: '02.',
    id: 'visa',
    title: 'UK & Global Visa Advisory',
    description:
      'End-to-end handling for UK Youth Mobility Scheme (Ballot) visas, student routes, and financial documentation support with clear checklists.',
    tags: ['UK YMS Ballot', 'Student visas', 'Documentation'],
    theme: 'forest' as const,
  },
  {
    number: '03.',
    id: 'placement',
    title: 'Career & Overseas Placement',
    description:
      'Fast-track interview preparation, employer matching, and pre-departure readiness to help candidates prepare for overseas opportunities.',
    tags: ['Employer matching', 'Interview prep', 'Pre-departure'],
    theme: 'pine' as const,
  },
];

export const PRACTICES_DETAIL = [
  {
    sectionCode: '(02) PRACTICE 01',
    id: 'admissions',
    titlePrefix: 'Study Abroad &',
    titleItalic: 'Admissions',
    description:
      'We help students choose the right universities and intakes — with shortlists grounded in admissions data, ROI, and career outcomes.',
    image: '/images/practice-admissions.jpg',
    statValue: '6+',
    statCaption: 'Major global study destinations supported',
    dark: false,
    items: [
      {
        num: '01',
        title: 'Profile evaluation & university shortlisting',
        detail:
          'We benchmark your academics, IELTS/PTE scores, work history, and budget against admission thresholds across the UK, Ireland, Australia, Canada, Germany, and the US.',
      },
      {
        num: '02',
        title: 'SOP, LOR & application crafting',
        detail:
          'Structured, authentic Statements of Purpose and recommendation briefs tailored to each department rather than recycled templates.',
      },
      {
        num: '03',
        title: 'Offer tracking & tuition scholarships',
        detail:
          'Early-bird fee waivers, merit bursaries, and conditional-to-unconditional offer conversion managed on tight timelines.',
      },
      {
        num: '04',
        title: 'Education loan & financial guidance',
        detail:
          'Clear breakdown of living-cost proofs, bank letter formatting, and sanctioned-loan timelines required before CAS or I-20 issuance.',
      },
    ],
    outcomes: ['Tailored university shortlist', 'Offer letters on time', 'Scholarship readiness'],
  },
  {
    sectionCode: '(03) PRACTICE 02',
    id: 'visa',
    titlePrefix: 'UK & Global',
    titleItalic: 'Visa Advisory',
    description:
      'From UK Youth Mobility Scheme (Ballot) filings to Tier-4 / Student Route documentation, we handle every step so nothing is left to chance.',
    image: '/images/practice-visa.jpg',
    statValue: '5.0★',
    statCaption: 'Client satisfaction across complex visa filings',
    dark: true,
    items: [
      {
        num: '01',
        title: 'UK Youth Mobility Scheme (Ballot) end-to-end',
        detail:
          'Ballot entry readiness, post-selection invitation verification, IHS fee & application filing, TB test checklist, and VFS biometric scheduling from start to stamp.',
      },
      {
        num: '02',
        title: 'Financial & maintenance-fund verification',
        detail:
          'Exact 28-day rule checks, bank statement formatting, and sponsor affidavits audited line-by-line before submission.',
      },
      {
        num: '03',
        title: 'Credibility & visa interview preparation',
        detail:
          'Mock one-on-one credibility interviews covering course rationale, post-study plans, and financial clarity until every doubt is resolved.',
      },
      {
        num: '04',
        title: 'Biometrics, tracking & post-decision support',
        detail:
          'VFS Global appointment booking in Hyderabad, passport dispatch tracking, and eVisa / BRP setup instructions.',
      },
    ],
    outcomes: ['Zero missing documents', 'Stress-free ballot & filing', 'Clear step-by-step updates'],
  },
  {
    sectionCode: '(04) PRACTICE 03',
    id: 'placement',
    titlePrefix: 'Career &',
    titleItalic: 'Placement',
    description:
      'We bridge education and employment — preparing resumes, coaching interviews, and connecting qualified candidates to rapid placement tracks.',
    image: '/images/practice-placement.jpg',
    statValue: '7 Days',
    statCaption: 'Fast-track candidate placement turnaround',
    dark: false,
    items: [
      {
        num: '01',
        title: 'Fast-track placement matching',
        detail:
          'Direct role matching and active interview coordination designed to turn readiness into confirmed offers without months of waiting.',
      },
      {
        num: '02',
        title: 'International CV & portfolio alignment',
        detail:
          'Rewriting resumes to UK, European, and global ATS standards with clear impact metrics and role-specific framing.',
      },
      {
        num: '03',
        title: 'Technical & HR interview drills',
        detail:
          'Focused mock rounds and feedback loops addressing communication clarity, domain confidence, and salary expectations.',
      },
      {
        num: '04',
        title: 'Pre-departure & onboarding briefing',
        detail:
          'Accommodation checklists, NI/tax registration guidance, banking setup, and local arrival support before you fly.',
      },
    ],
    outcomes: ['Rapid interview pipeline', 'UK/global ready CV', 'Smooth arrival checklist'],
  },
];

export const ENGAGEMENT_MODELS = [
  {
    badge: '1–2 Days',
    title: 'Profile & Eligibility Audit',
    description:
      'A focused diagnostic of your academics, visa route eligibility, or UK Ballot readiness — with an honest, clear recommendation.',
    features: [
      'Academic & work history evaluation',
      'Country & visa pathway comparison',
      'Document & funds gap checklist',
    ],
    cta: 'Book an audit',
    featured: false,
  },
  {
    badge: 'Start to Finish',
    pill: 'MOST CHOSEN',
    title: 'Full Visa & Admissions Track',
    description:
      'End-to-end management from university shortlisting or UK Youth Mobility Ballot filing all the way through passport stamp and departure.',
    features: [
      'Everything in Profile Audit',
      'Complete SOP, LOR & application filing',
      'Line-by-line visa & VFS documentation',
      'Dedicated advisor support in Hyderabad',
    ],
    cta: 'Start full process',
    featured: true,
  },
  {
    badge: 'Rapid Track',
    title: 'Placement & Career Advisory',
    description:
      'Dedicated placement preparation, CV restructuring, and direct interview scheduling for candidates targeting fast career outcomes.',
    features: [
      'Global-standard CV & LinkedIn rebuild',
      'Mock interview & communication drills',
      'Active placement & offer coordination',
    ],
    cta: 'Discuss placement',
    featured: false,
  },
];

export const FAQS = [
  {
    q: 'Do you handle the complete UK Youth Mobility Scheme (Ballot) visa process?',
    a: 'Yes. We guide you from initial eligibility and ballot registration through invitation verification, 28-day financial evidence checks, IHS & visa fee filing, TB screening checklist, and VFS Hyderabad biometrics — start to finish without complications.',
  },
  {
    q: 'Where is Oraganti Overseas located and what are your office hours?',
    a: 'We are located at East, SBI Officers Colony Rd, Moosarambagh, Pragathi Nagar, Dilsukhnagar, Hyderabad, Telangana 500036 (Plus Code: 9GC9+56). Our office is open Monday to Saturday from 10:00 AM to 6:00 PM (closed Sundays).',
  },
  {
    q: 'How fast can I get started with admissions or placement support?',
    a: 'You can walk into our Dilsukhnagar office or send an inquiry online to schedule a profile review within 24 hours. Fast-track placement candidates regularly enter active interviews within the first week.',
  },
  {
    q: 'Who actually handles my application and documentation?',
    a: 'Our core advisory team in Hyderabad works with you directly at every stage — reviewing documents personally, answering every doubt promptly, and ensuring zero hand-offs to unverified third parties.',
  },
  {
    q: 'Which countries do you support for higher studies and visas?',
    a: 'We primarily advise on the United Kingdom (including Youth Mobility Scheme Ballot & Student Route), Ireland, Australia, Canada, Germany, and the United States.',
  },
];

export const ARTICLES: ArticleData[] = [
  {
    slug: 'uk-youth-mobility-scheme-ballot-complete-guide',
    category: 'UK Visas',
    date: 'Nov 2026',
    readTime: '6 min read',
    title: 'Navigating the UK Youth Mobility Scheme (Ballot) from India without complications',
    excerpt:
      'How the India Young Professionals / Youth Mobility Ballot works, the exact financial timelines that trip applicants up, and how to move from selection to visa stamp smoothly.',
    image: '/images/main-image.webp',
    author: 'Oraganti Advisory Desk',
    authorRole: 'UK & Global Visas · Hyderabad',
    keyTakeaway:
      'Most UK Ballot visa delays happen after selection — usually due to imprecise 28-day savings statements, late TB certificates, or rushed VFS slots. Preparing your document pack before ballot week removes all friction.',
    sections: [
      {
        heading: 'Why preparation before ballot week matters',
        paragraphs: [
          'The UK Youth Mobility Scheme (Ballot) opens a narrow window after an invitation to apply. Applicants who wait until they receive the invitation email to gather bank letters, qualification proofs, and police clearance often lose precious days.',
          'At our Moosarambagh office, we verify eligibility, passport validity, and financial structure upfront so that once your ballot entry succeeds, the formal visa filing happens cleanly within days.',
        ],
      },
      {
        heading: 'The 28-day financial rule & document audit',
        paragraphs: [
          'UKVI checks not just your closing balance, but continuous minimum funds held across a full consecutive 28-day period ending no more than 31 days before application.',
          'Every bank statement, cover letter, and TB test booking from an approved clinic in Hyderabad is cross-checked line by line before you pay the Immigration Health Surcharge and visa fee.',
        ],
      },
    ],
  },
  {
    slug: 'fast-track-placement-readiness-in-seven-days',
    category: 'Placements',
    date: 'Oct 2026',
    readTime: '5 min read',
    title: 'How structured preparation turns job seekers into placed candidates within a week',
    excerpt:
      'Why most capable graduates stall in generic portals — and the focused CV, interview drill, and employer-matching sequence that drives fast offers.',
    image: '/images/placements.webp',
    author: 'Oraganti Placement Team',
    authorRole: 'Career Advisory · Dilsukhnagar',
    keyTakeaway:
      'Fast placement is rarely about sending 100 random applications. It comes from aligning a sharp 1-page CV with active hiring pipelines and rehearsing the first 10 minutes of the interview.',
    sections: [
      {
        heading: 'Replacing volume with precision',
        paragraphs: [
          'Candidates often spend weeks applying across broad job boards without tailoring their resumes to how recruiters screen in the first 30 seconds.',
          'Our placement desk restructures your CV around measurable skills, runs targeted mock interviews, and matches you directly to open roles suited to your profile.',
        ],
      },
      {
        heading: 'From first call to confirmed offer',
        paragraphs: [
          'When documentation, communication, and role alignment are handled together, candidates consistently move from initial consultation to confirmed placement in as little as seven days.',
        ],
      },
    ],
  },
  {
    slug: 'choosing-the-right-intake-and-university-shortlist',
    category: 'Admissions',
    date: 'Sep 2026',
    readTime: '7 min read',
    title: 'Building a university shortlist based on career ROI, not rankings alone',
    excerpt:
      'A practical framework for comparing UK, Irish, Australian, and German programmes by tuition, post-study work rights, and real graduate outcomes.',
    image: '/images/admissions.webp',
    author: 'Oraganti Admissions Desk',
    authorRole: 'Study Abroad · Hyderabad',
    keyTakeaway:
      'A balanced shortlist pairs 2 ambitious targets, 2 strong matches, and 1 safe scholarship-backed option — timed 6 to 8 months ahead of your target intake.',
    sections: [
      {
        heading: 'Beyond headline league tables',
        paragraphs: [
          'A university ranking rarely tells you how strong a specific department is, whether a placement year is included, or how regional living costs affect your total investment.',
          'We evaluate curriculum fit, accreditation, scholarship availability, and post-study work duration side by side so families make decisions with total financial clarity.',
        ],
      },
      {
        heading: 'Timeline discipline from shortlist to departure',
        paragraphs: [
          'Starting early unlocks priority scholarship deadlines, relaxed education loan sanctions, and stress-free accommodation booking long before orientation week.',
        ],
      },
    ],
  },
];
