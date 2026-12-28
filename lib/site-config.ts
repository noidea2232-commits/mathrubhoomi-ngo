export interface NavLink {
  label: string;
  href: string;
}

export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface OfficeLocation {
  id: string;
  badge: string;
  title: string;
  addressLines: string[];
  phone: string;
  email: string;
  timings: string;
  mapQuery: string;
}

export const siteConfig = {
  organization: {
    name: "Mathrubhoomi Samagra Samajhabhivruddhi Samsthe (R)",
    shortName: "Mathrubhoomi",
    tagline: "A safe roof today. A self-reliant future tomorrow.",
    registrationNumber: "326/2017-18",
    registrationAct: "Karnataka Societies Registration Act, 1960",
    foundedDate: "August 2017",
    boysHomeInaugurated: "August 20, 2021",
    legacyDomain: "mathrubhoomiorg.com",
    logoPath: "/images/logo.jpg",
    compliance12A: "12A Registered Nonprofit (Certificate No. Placeholder)",
    compliance80G: "80G Tax-Exempt Donations (Certificate No. Placeholder)",
  },

  navigation: [
    { label: "About", href: "/about" },
    { label: "Programs", href: "/programs" },
    { label: "Gallery", href: "/gallery" },
    { label: "Updates", href: "/updates" },
    { label: "Reports", href: "/reports" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],

  heroSlides: [
    {
      id: "slide-mindfulness",
      tag: "Singasandra Boys' Home · Ages 6–14",
      headline: "A safe roof today. A self-reliant future tomorrow.",
      subtext:
        "Every morning opens with calm meditation, warm meals, and patient mentoring—helping 20 vulnerable boys in Bengaluru step forward with dignity.",
      image: "/images/real-meditation-yoga.jpg",
      imageAlt:
        "Boys in bright saffron t-shirts practicing morning meditation in lotus pose",
      ctaLabel: "Sponsor a Child",
      ctaHref: "/donate?tier=school-year",
      accentColor: "#EA580C",
      glimpseTitle: "Morning Meditation",
    },
    {
      id: "slide-brotherhood",
      tag: "Brotherhood & Belonging",
      headline: "Twenty young hearts bound by care, not charity.",
      subtext:
        "From Raksha Bandhan unity circles to shared study tables, every child grows up surrounded by brothers and trusted caretakers.",
      image: "/images/real-rakhi-unity.jpg",
      imageAlt:
        "Circle of boys' wrists wearing colorful Raksha Bandhan threads in unity",
      ctaLabel: "See Our Impact",
      ctaHref: "/about",
      accentColor: "#86198F",
      glimpseTitle: "Rakhi Brotherhood",
    },
    {
      id: "slide-festivals",
      tag: "Joyful Childhoods · Deepawali & Holi",
      headline: "Warm lights, shared laughter, and a true sense of home.",
      subtext:
        "Festivals at Singasandra Home feel just like an extended family—celebrated together with diyas, new clothes, and safe warmth.",
      image: "/images/real-diwali-celebration.jpg",
      imageAlt:
        "Five boys in matching orange kurtas celebrating Deepawali with sparklers and diyas",
      ctaLabel: "Gift Festive Clothes",
      ctaHref: "/donate?tier=clothes",
      accentColor: "#D97706",
      glimpseTitle: "Deepawali Lights",
    },
    {
      id: "slide-digital",
      tag: "Computer Lab & Practical Skills",
      headline: "From first words in English to their first line of code.",
      subtext:
        "Guided computer lab sessions, evening remedial coaching, and daily reading habits bridge classroom gaps for every student.",
      image: "/images/real-dasara-computer.jpg",
      imageAlt:
        "Boys celebrating Dasara Ayudha Puja around their desktop computer learning station",
      ctaLabel: "Explore Programs",
      ctaHref: "/programs",
      accentColor: "#0284C7",
      glimpseTitle: "Computer Lab",
    },
    {
      id: "slide-outreach",
      tag: "Bengaluru & North Karnataka Outreach",
      headline: "₹2,000 gifts a child school books and kits for a whole year.",
      subtext:
        "Beyond our residential home, Mathrubhoomi supports 500+ students across Kudligi and Bengaluru with backpacks, notebooks, and care.",
      image: "/images/real-schoolbags.jpg",
      imageAlt:
        "Government primary school students holding newly distributed Mathrubhoomi backpacks",
      ctaLabel: "Gift a ₹2,000 Kit",
      ctaHref: "/donate?tier=stationery-craft",
      accentColor: "#15803D",
      glimpseTitle: "500+ School Kits",
    },
  ],

  glimpsesStrip: [
    {
      id: "glimpse-meditation",
      title: "Morning Meditation",
      subtitle: "Calm focus before school",
      image: "/images/real-meditation-yoga.jpg",
      slideIndex: 0,
      badgeColor: "#EA580C",
    },
    {
      id: "glimpse-rakhi",
      title: "Rakhi Brotherhood",
      subtitle: "Growing up as one family",
      image: "/images/real-rakhi-unity.jpg",
      slideIndex: 1,
      badgeColor: "#86198F",
    },
    {
      id: "glimpse-diwali",
      title: "Deepawali Lights",
      subtitle: "Festive joy at home",
      image: "/images/real-diwali-celebration.jpg",
      slideIndex: 2,
      badgeColor: "#D97706",
    },
    {
      id: "glimpse-dasara",
      title: "Computer Lab & Dasara",
      subtitle: "Hands-on digital literacy",
      image: "/images/real-dasara-computer.jpg",
      slideIndex: 3,
      badgeColor: "#0284C7",
    },
    {
      id: "glimpse-handwash",
      title: "Handwash & Hygiene",
      subtitle: "Daily health routines",
      image: "/images/real-handwash-hygiene.jpg",
      href: "/programs?category=Health%20%26%20Hygiene",
      badgeColor: "#15803D",
    },
    {
      id: "glimpse-nail",
      title: "Grooming & Care",
      subtitle: "Weekly hygiene circles",
      image: "/images/real-nail-hygiene.jpg",
      href: "/programs?category=Health%20%26%20Hygiene",
      badgeColor: "#143D2B",
    },
    {
      id: "glimpse-committee",
      title: "Mentor Guidance",
      subtitle: "Trustees & educators",
      image: "/images/real-committee-session.jpg",
      href: "/about",
      badgeColor: "#0369A1",
    },
    {
      id: "glimpse-outreach",
      title: "Community Visits",
      subtitle: "On-ground Bengaluru outreach",
      image: "/images/real-home-visit.jpg",
      href: "/gallery",
      badgeColor: "#C2410C",
    },
  ],

  hero: {
    eyebrow: "Reg. No. 326/2017-18 · Bengaluru & North Karnataka",
    headline: "A safe roof today. A self-reliant future tomorrow.",
    subheadline:
      "Since 2017, Mathrubhoomi has sheltered, educated, and mentored vulnerable children across Bengaluru and North Karnataka—turning fragile starts into lasting dignity.",
    primaryCta: { label: "Sponsor a Child", href: "/donate" },
    secondaryCta: { label: "See Our Impact", href: "/about" },
    image: "/images/real-classroom.jpg",
    imageAlt:
      "Mentor teaching young boys at the green chalkboard inside Mathrubhoomi's Singasandra Home",
    caption:
      "Evening classroom & remedial coaching inside our Singasandra Boys' Home.",
    secondaryImages: [
      {
        src: "/images/real-schoolbags.jpg",
        alt: "School children receiving Mathrubhoomi backpacks and kits in Karnataka",
        label: "500+ School Kits",
      },
      {
        src: "/images/real-holi-joy.jpg",
        alt: "Smiling boys celebrating Holi festival together at Mathrubhoomi",
        label: "Joyful Childhood",
      },
    ],
  },

  impactMetrics: [
    {
      value: "2017",
      label: "Serving Since",
      detail: "Founded in Aug 2017 under Karnataka Societies Act, 1960",
    },
    {
      value: "20 Boys",
      label: "Singasandra Home",
      detail: "Safe residential care for boys aged 6–14 in Bengaluru",
    },
    {
      value: "500+",
      label: "Children Supported",
      detail: "Reached across school kits & outreach drives in FY 2024–25",
    },
    {
      value: "12A & 80G",
      label: "Registered Nonprofit",
      detail: "Reg. No. 326/2017-18 · Transparent tax-deductible giving",
    },
  ] satisfies ImpactMetric[],

  emotionalAppeals: [
    {
      badge: "Urgent & Direct Impact",
      tagline:
        "For the cost of one family dinner (₹2,000), a child carries books for an entire year.",
      ctaLabel: "Gift a ₹2,000 School Kit",
      href: "/donate?tier=stationery-craft",
    },
    {
      badge: "₹22 a Day Changes a Life",
      tagline:
        "₹8,000 keeps one boy sheltered, nourished, and enrolled in school for 365 days.",
      ctaLabel: "Sponsor a Child's Year",
      href: "/donate?tier=school-year",
    },
    {
      badge: "20 Resilient Young Hearts",
      tagline:
        "Every small act of kindness today helps a child step into tomorrow with dignity.",
      ctaLabel: "Support Singasandra Home",
      href: "/donate?tier=residential-home",
    },
  ],

  supporters: [
    {
      name: "Royal Crew",
      role: "Community Partner",
      note: "Supporting children's welfare and events at Mathrubhoomi",
    },
    {
      name: "Individual Child Sponsors",
      role: "Monthly & Annual Donors",
      note: "Sustaining education, daily meals, and school kits across Karnataka",
    },
    {
      name: "Volunteer Mentors & Doctors",
      role: "Bengaluru & Kudligi",
      note: "Contributing weekend teaching, computer labs, and quarterly checkups",
    },
  ],

  visionMission: {
    eyebrow: "Why We Exist",
    heading: "Built on care, not charity.",
    lead: "Better Education · Better Care · Better Future. Emergency handouts fade fast—a steady roof, warm meals, patient mentors, and daily habits of learning stay with a child for life.",
    image: "/images/real-schoolbags.jpg",
    imageAlt:
      "School children standing proudly with new Mathrubhoomi school bags outside their primary school",
    vision: {
      title: "Our Vision",
      description:
        "A society where every child—regardless of family hardship or migration—grows up in safety, completes their schooling with confidence, and steps into adulthood self-reliant.",
    },
    mission: {
      title: "Our Mission",
      description:
        "To run a nurturing residential home for vulnerable boys in Bengaluru while delivering foundational literacy, computer education, healthcare, and seasonal outreach across North Karnataka.",
    },
    pillars: [
      {
        title: "Dignity First",
        text: "We treat every boy as family—offering clean rooms, tailored uniforms, and unhurried mentorship.",
      },
      {
        title: "Measurable Progress",
        text: "Monthly academic assessments and quarterly medical checks ensure no child quietly falls behind.",
      },
      {
        title: "Rooted Accountability",
        text: "100% transparent annual audits, documented receipts, and direct community stewardship.",
      },
    ],
  },

  conversionBanner: {
    eyebrow: "Direct Child Sponsorship",
    headline:
      "₹2,000 buys a year of school supplies. ₹8,000 keeps a child in school all year.",
    subtext:
      "Whether you fund a full year of classroom tuition, nutritious daily meals, or notebooks and art kits, your contribution goes directly to child care and learning.",
    ctaLabel: "Sponsor a Child",
    ctaHref: "/donate",
    secondaryLabel: "View Financial Reports",
    secondaryHref: "/reports",
  },

  locations: [
    {
      id: "singasandra",
      badge: "Residential Boys' Home",
      title: "Singasandra Home, Bengaluru",
      addressLines: [
        "#24, 16th Main Road, Opp. Prince Residency Apartment",
        "AECS Layout 'A' Block, Singasandra, Bengaluru – 560068",
      ],
      phone: "+91 78992 04573 / +91 91135 10456",
      email: "info@mathrubhoomiorg.com",
      timings: "Mon – Sat · 9:30 AM to 6:00 PM (Visits by prior appointment)",
      mapQuery: "Mathrubhoomi Organization Singasandra Bengaluru 560068",
    },
    {
      id: "kudligi",
      badge: "Registered Head Office",
      title: "Kudligi Office, North Karnataka",
      addressLines: [
        "[Ward / Main Road Placeholder], Kudligi",
        "Vijayanagara (Bellary) District – 583135, Karnataka",
      ],
      phone: "+91 94XXX XXXXX (Placeholder)",
      email: "contact@mathrubhoomi-placeholder.org",
      timings: "Mon – Sat · 10:00 AM to 5:30 PM",
      mapQuery: "Kudligi, Karnataka 583135",
    },
  ] satisfies OfficeLocation[],

  contact: {
    primaryEmail: "info@mathrubhoomiorg.com",
    gmailAlias: "mathrubhoomi.samsthe@gmail.com",
    primaryPhone: "+91 78992 04573",
    secondaryPhone: "+91 91135 10456",
    whatsappNumber: "+91 78992 04573",
    socials: [
      {
        id: "instagram",
        label: "Instagram",
        href: "https://instagram.com/mathrubhoomi-placeholder",
      },
      {
        id: "facebook",
        label: "Facebook",
        href: "https://facebook.com/mathrubhoomi-placeholder",
      },
      {
        id: "youtube",
        label: "YouTube",
        href: "https://youtube.com/@mathrubhoomi-placeholder",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        href: "https://linkedin.com/company/mathrubhoomi-placeholder",
      },
    ],
  },

  logoPalette: {
    terracotta: "#EA580C",
    amber: "#D97706",
    forest: "#143D2B",
    leaf: "#15803D",
    sky: "#0284C7",
    plum: "#86198F",
    indigo: "#4C1D95",
  },

  journeySteps: [
    {
      step: "01",
      title: "Safe Roof & Warm Welcome",
      subtitle: "Singasandra Boys' Home · Ages 6–14",
      description:
        "Boys from vulnerable or migrant families receive a clean bed, personal locker, uniforms, and round-the-clock care in a calm residential home.",
      accent: "#EA580C",
      tint: "#FFF7ED",
      badge: "Shelter & Stability",
    },
    {
      step: "02",
      title: "Wholesome Daily Nutrition & Health",
      subtitle: "3 Fresh Meals + Quarterly Checkups",
      description:
        "Balanced home-cooked meals every day paired with quarterly pediatric, dental, and vision screenings so every child stays active and school-ready.",
      accent: "#15803D",
      tint: "#ECFDF5",
      badge: "Health & Care",
    },
    {
      step: "03",
      title: "Morning Reading & Spoken English",
      subtitle: "7:15 AM Newspaper Circle + Remedial Help",
      description:
        "Daily English & Kannada newspaper circles and patient evening tutoring close early learning gaps and build fearless classroom confidence.",
      accent: "#0284C7",
      tint: "#F0F9FF",
      badge: "Foundational Literacy",
    },
    {
      step: "04",
      title: "Computer Lab & First Lines of Code",
      subtitle: "Digital Fluency + Creative Arts & Sports",
      description:
        "Hands-on desktop labs, beginner coding logic, weekend cricket, and watercolor workshops nurture modern skills alongside joyful childhood play.",
      accent: "#86198F",
      tint: "#FDF4FF",
      badge: "21st-Century Skills",
    },
    {
      step: "05",
      title: "Self-Reliant Future & Community Reach",
      subtitle: "500+ Children Supported Across Karnataka",
      description:
        "From Singasandra classrooms to rural Kudligi school-kit drives, children step forward with dignity, steady habits, and lasting independence.",
      accent: "#D97706",
      tint: "#FFFBEB",
      badge: "Lasting Dignity",
    },
  ],

  bankDetails: {
    accountName: "Mathrubhoomi Samagra Samajhabhivruddhi Samsthe (R)",
    bankName: "[Bank Name Placeholder — e.g., State Bank of India]",
    accountNumber: "[Account Number Placeholder — 0000 0000 0000]",
    ifscCode: "[IFSC Code Placeholder — SBIN0000000]",
    branch: "[Branch Placeholder — Singasandra / Kudligi]",
    upiId: "mathrubhoomi@placeholderupi",
    gatewayNotice:
      "Phase 2 will enable instant PhonePe Payment Gateway checkout with automated 80G tax receipts.",
  },

  team: [
    {
      name: "Dinesh",
      role: "Honorable President",
      bio: "Guides Mathrubhoomi's long-term governance, institutional partnerships, and child safeguarding standards across Karnataka.",
      initials: "DI",
    },
    {
      name: "T. Ramesh",
      role: "President",
      bio: "Oversees residential operations at the Singasandra Boys' Home and leads community outreach in Bengaluru and North Karnataka.",
      initials: "TR",
    },
    {
      name: "Siddesh K",
      role: "Secretary",
      bio: "Manages society compliance, 12A/80G documentation, donor stewardship, and school enrollment coordination.",
      initials: "SK",
    },
    {
      name: "Karibasavaraj N.M",
      role: "Executive Committee Member",
      bio: "Coordinates North Karnataka outreach drives, rural school kit distributions, and volunteer mobilization in Kudligi.",
      initials: "KN",
    },
    {
      name: "Pradeep D",
      role: "Executive Committee Member",
      bio: "Supports the digital literacy lab, remedial coaching schedules, and monthly academic progress tracking.",
      initials: "PD",
    },
    {
      name: "Veena N",
      role: "Executive Committee Member",
      bio: "Leads child health & hygiene camps, nutrition planning, and creative extracurricular workshops.",
      initials: "VN",
    },
  ] satisfies TeamMember[],

  milestones: [
    {
      year: "Aug 2017",
      title: "Society Founded & Registered",
      description:
        "Mathrubhoomi Samagra Samajhabhivruddhi Samsthe (R) was officially registered under the Karnataka Societies Registration Act, 1960 (Reg. No. 326/2017-18) in Kudligi, Bellary.",
    },
    {
      year: "2018 – 2020",
      title: "Rural Education & Relief Drives",
      description:
        "Conducted notebook distribution, child safety awareness sessions, and nutrition drives for vulnerable families across Kudligi and neighboring taluks.",
    },
    {
      year: "Aug 20, 2021",
      title: "Singasandra Boys' Home Inaugurated",
      description:
        "Opened our dedicated residential boys' home in Singasandra, Bengaluru—providing safe shelter, daily nutritious meals, and formal schooling for boys aged 6–14.",
    },
    {
      year: "2022 – 2023",
      title: "Computer Lab & Spoken English Circle",
      description:
        "Added desktop workstations, structured Spoken English practice, daily morning newspaper reading, and monthly learning assessments.",
    },
    {
      year: "FY 2024 – 25",
      title: "500+ Children Supported",
      description:
        "Expanded quarterly pediatric checkups, sports & arts programs, and regional school-supply outreach reaching over 500 children.",
    },
  ] satisfies Milestone[],

  aboutFaqs: [
    {
      question: "How are children admitted to the Singasandra Boys' Home?",
      answer:
        "We work closely with local community workers, schools, and families in distress to identify boys aged 6–14 who lack stable shelter or access to consistent schooling. Admissions follow documented family/guardian consent and child welfare guidelines.",
    },
    {
      question: "How does Mathrubhoomi ensure child safety and daily care?",
      answer:
        "Resident caretakers supervise the home round the clock. Every child follows a structured daily routine covering school attendance, nutritious meals, evening study, play, and quarterly health screenings.",
    },
    {
      question: "Can volunteers or well-wishers visit the Singasandra Home?",
      answer:
        "Yes. We welcome scheduled visits from donors, educators, and skill volunteers. Please contact us in advance so visits align with the boys' school and study timings while respecting their privacy.",
    },
    {
      question: "How is the organization governed and audited?",
      answer:
        "Mathrubhoomi is registered under the Karnataka Societies Registration Act, 1960 (Reg. No. 326/2017-18). Our accounts undergo annual statutory audit and are published on our Reports page.",
    },
  ] satisfies FaqItem[],

  donateFaqs: [
    {
      question: "Are donations eligible for 80G tax exemption?",
      answer:
        "Yes, Mathrubhoomi holds 12A and 80G registration (certificate placeholders are ready for final pre-launch verification). Provide your PAN in the donor form so we can issue an 80G tax receipt.",
    },
    {
      question: "What does a ₹8,000 annual sponsorship actually cover?",
      answer:
        "Depending on the category you select, ₹8,000 covers one child's full-year school fees & tuition support, one child's nutritious daily meals for a year, or full-year shelter & medical care.",
    },
    {
      question: "How does online payment vs. direct bank transfer work right now?",
      answer:
        "This Phase 1 preview demonstrates both the PhonePe online checkout flow and Direct Bank / UPI transfer option. Live PhonePe payment gateway and automated receipts will be wired in Phase 2.",
    },
    {
      question: "Can I sponsor more than one child or donate a custom amount?",
      answer:
        "Yes. Use the 'Number of Children' stepper to multiply any sponsorship tier cleanly, or select 'Custom Amount' to contribute any sum you wish.",
    },
    {
      question: "Can I donate in-kind items like books, groceries, or clothes?",
      answer:
        "Absolutely. Reach out through the Contact page or call our Singasandra Home coordinator to check current monthly requirements for staples, stationery, or winter clothing.",
    },
  ] satisfies FaqItem[],
};
