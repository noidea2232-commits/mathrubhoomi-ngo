export type ProgramCategory =
  | "Education"
  | "Health & Hygiene"
  | "Extracurricular"
  | "Outreach Drives";

export interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  category: ProgramCategory;
  shortDescription: string;
  fullDescription: string;
  schedule: string;
  beneficiaries: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  featuredOnHome: boolean;
}

export interface GalleryImage {
  id: string;
  albumId: string;
  src: string;
  alt: string;
  caption: string;
  date: string;
}

export interface Album {
  id: string;
  title: string;
  year: string;
  eventType: string;
  description: string;
  coverImage: string;
  photoCount: number;
}

export type PostCategory = "Home Life" | "Education" | "Outreach" | "Health";

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: PostCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  status: "published" | "draft";
}

export interface ReportItem {
  id: string;
  title: string;
  category: "Annual Report" | "Audit Summary" | "Compliance & 12A/80G";
  period: string;
  fileSize: string;
  summary: string;
  fileUrl: string;
  isPlaceholder: boolean;
}

export interface SupportOption {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  unitLabel: string;
  isCustom?: boolean;
  badge?: string;
  impactDetail: string;
}

export interface DonationRecord {
  id: string;
  receiptNo: string;
  donorName: string;
  email: string;
  mobile: string;
  pan?: string;
  supportOption: string;
  quantity: number;
  amount: number;
  method: "PhonePe PG" | "Direct Bank / UPI";
  status: "Completed" | "Verified" | "Pending";
  createdAt: string;
}

export const programsData: ProgramItem[] = [
  {
    id: "prog-1",
    slug: "computer-class",
    title: "Computer Class & Digital Literacy",
    category: "Education",
    shortDescription:
      "Hands-on keyboarding, productivity tools, and beginner coding fundamentals in our home computer lab.",
    fullDescription:
      "Every boy at our Singasandra Home receives guided weekly computer lab time. Starting from basic mouse and typing fluency, older students progress to documents, presentations, safe internet research, and their very first lines of logic and code.",
    schedule: "3 sessions per week · Evening lab",
    beneficiaries: "20 resident boys (Ages 6–14)",
    highlights: [
      "Guided desktop workstations with mentor supervision",
      "Safe, age-appropriate digital literacy curriculum",
      "Beginner Scratch & HTML/logic projects for middle-schoolers",
    ],
    image: "/images/real-dasara-computer.jpg",
    imageAlt: "Computer workstation and Ayudha Puja celebration in the Singasandra learning room",
    featuredOnHome: true,
  },
  {
    id: "prog-2",
    slug: "spoken-english",
    title: "Spoken English Confidence Circle",
    category: "Education",
    shortDescription:
      "Interactive conversational drills, storytelling, and vocabulary building for classroom confidence.",
    fullDescription:
      "Many boys join us from Kannada-medium or disrupted schooling backgrounds. Our Spoken English sessions create a warm, judgement-free space for everyday conversation, pronunciation practice, and public speaking.",
    schedule: "Daily 45-minute interactive circle",
    beneficiaries: "20 resident boys",
    highlights: [
      "Small-group dialogue and role-play exercises",
      "Bilingual bridge from Kannada to fluent English",
      "Friday storytelling and short speech presentations",
    ],
    image: "/images/vision-care.jpg",
    imageAlt: "Mentor practicing English conversation and notebooks with two boys",
    featuredOnHome: true,
  },
  {
    id: "prog-3",
    slug: "remedial-coaching",
    title: "Evening Remedial Coaching",
    category: "Education",
    shortDescription:
      "One-on-one homework assistance and foundational math and science bridging after school hours.",
    fullDescription:
      "When a child misses months of early schooling, standard classrooms move too fast. Dedicated evening mentors sit alongside each boy to clear foundational gaps in arithmetic, reading comprehension, and science.",
    schedule: "Mon – Sat · 5:30 PM to 7:30 PM",
    beneficiaries: "20 resident boys",
    highlights: [
      "Individualized learning pace per grade level",
      "Focused preparation ahead of school unit tests",
      "Calm, distraction-free study hall environment",
    ],
    image: "/images/real-classroom.jpg",
    imageAlt: "Mentor teaching boys at the chalkboard in Singasandra Home",
    featuredOnHome: true,
  },
  {
    id: "prog-4",
    slug: "daily-newspaper-reading",
    title: "Daily Newspaper Reading",
    category: "Education",
    shortDescription:
      "Morning current-affairs reading circles that build curiosity, vocabulary, and civic awareness.",
    fullDescription:
      "Before heading to school, boys gather for a 20-minute morning newspaper circle in English and Kannada. Reading aloud strengthens fluency while sparking questions about science, sports, and community life.",
    schedule: "Daily · 7:15 AM morning circle",
    beneficiaries: "All resident boys",
    highlights: [
      "English & Kannada dailies read aloud together",
      "New word of the day pinned to the study board",
      "Encourages curiosity beyond textbooks",
    ],
    image: "/images/program-reading.jpg",
    imageAlt: "Boys sitting together reading morning newspapers and books",
    featuredOnHome: true,
  },
  {
    id: "prog-5",
    slug: "monthly-assessments",
    title: "Monthly Academic Assessments",
    category: "Education",
    shortDescription:
      "Gentle monthly progress check-ins to track reading speed, math accuracy, and personal goals.",
    fullDescription:
      "Rather than high-stress exams, our monthly assessments help mentors spot learning hurdles early, celebrate steady improvement, and adjust remedial plans for each child.",
    schedule: "Last Saturday of every month",
    beneficiaries: "20 resident boys",
    highlights: [
      "Individual progress folders maintained year-round",
      "Reading, numeracy, and comprehension benchmarks",
      "Positive milestone recognition with mentors",
    ],
    image: "/images/vision-care.jpg",
    imageAlt: "Mentor reviewing monthly notebook progress with students",
    featuredOnHome: true,
  },
  {
    id: "prog-6",
    slug: "quarterly-health-checks",
    title: "Daily Yoga, Meditation & Hygiene Care",
    category: "Health & Hygiene",
    shortDescription:
      "Morning meditation, handwashing & grooming habits, paired with quarterly medical and dental checkups.",
    fullDescription:
      "Good learning begins with healthy habits. Every morning opens with guided meditation and yoga in our sunlit verandah, paired with structured handwashing before meals, weekly personal grooming care, and quarterly pediatric, dental, and vision screenings.",
    schedule: "Daily Yoga & Hygiene + Quarterly Medical Camps",
    beneficiaries: "20 resident boys + outreach attendees",
    highlights: [
      "Morning meditation & breathing exercises for calm focus",
      "Supervised handwash & personal grooming routines every week",
      "Quarterly pediatric, dental, vision & growth screenings",
    ],
    image: "/images/real-meditation-yoga.jpg",
    imageAlt: "Boys in saffron shirts practicing morning meditation together",
    featuredOnHome: true,
  },
  {
    id: "prog-7",
    slug: "sports-arts-extracurricular",
    title: "Festivals, Brotherhood & Courtyard Games",
    category: "Extracurricular",
    shortDescription:
      "Raksha Bandhan unity, Deepawali lights, Holi joy, and outdoor courtyard games for warm childhoods.",
    fullDescription:
      "Childhood is meant to hold laughter, belonging, and shared celebrations. Together we celebrate Raksha Bandhan, Deepawali, Dasara, and Holi as one big family—alongside daily evening games and creative arts.",
    schedule: "Daily evening play + festival celebrations",
    beneficiaries: "20 resident boys",
    highlights: [
      "Festivals celebrated together in traditional festive wear",
      "Courtyard team games, musical chairs & outdoor fitness",
      "Strong brotherhood and peer bonding across age groups",
    ],
    image: "/images/real-diwali-celebration.jpg",
    imageAlt: "Five boys in orange kurtas celebrating Deepawali with diyas and sparklers",
    featuredOnHome: false,
  },
  {
    id: "prog-8",
    slug: "safety-and-outreach-drives",
    title: "Family Visits & North Karnataka Outreach Drives",
    category: "Outreach Drives",
    shortDescription:
      "Direct family outreach in Bengaluru, back-to-school kits, and child safety drives across Karnataka.",
    fullDescription:
      "Beyond our residential home, Mathrubhoomi conducts on-ground community home visits in Bengaluru and equips over 500 children across Kudligi and Karnataka with school backpacks, notebooks, water bottles, and child safety guidance.",
    schedule: "Ongoing family visits + seasonal drives",
    beneficiaries: "500+ children in Bengaluru & Kudligi (FY 2024–25)",
    highlights: [
      "On-ground home visits supporting vulnerable families",
      "School bags, notebooks & water bottles before term start",
      "Coordinated by our Kudligi & Bengaluru volunteer teams",
    ],
    image: "/images/real-schoolbags.jpg",
    imageAlt: "Government school children holding newly distributed Mathrubhoomi school bags",
    featuredOnHome: true,
  },
];

export const albumsData: Album[] = [
  {
    id: "alb-2025-school-kits",
    title: "Outreach Drives & Community Home Visits",
    year: "2025-26",
    eventType: "Outreach Drive",
    description:
      "Back-to-school kit distributions and on-ground community family visits across Bengaluru and North Karnataka.",
    coverImage: "/images/real-schoolbags.jpg",
    photoCount: 4,
  },
  {
    id: "alb-2025-digital-lab",
    title: "Classroom Mentorship & Computer Lab",
    year: "2025-26",
    eventType: "Education",
    description:
      "Trustees & mentors guiding students, interactive chalkboard teaching, and Dasara Puja at our computer lab.",
    coverImage: "/images/real-committee-session.jpg",
    photoCount: 4,
  },
  {
    id: "alb-2024-health-camp",
    title: "Morning Meditation, Yoga & Daily Hygiene",
    year: "2024-25",
    eventType: "Health & Hygiene",
    description:
      "Morning meditation in lotus pose, soap handwashing habits, nail grooming circles, and preventive health screenings.",
    coverImage: "/images/real-meditation-yoga.jpg",
    photoCount: 4,
  },
  {
    id: "alb-2024-sports-arts",
    title: "Festivals: Deepawali, Rakhi & Holi Together",
    year: "2024-25",
    eventType: "Extracurricular",
    description:
      "Celebrating Deepawali lights, Raksha Bandhan unity, Holi colors, and courtyard games as one family.",
    coverImage: "/images/real-diwali-celebration.jpg",
    photoCount: 4,
  },
  {
    id: "alb-2023-home-life",
    title: "Everyday Moments at Singasandra Home",
    year: "2023-24",
    eventType: "Home Life",
    description:
      "Evening classroom lessons, courtyard play, and morning yoga routines.",
    coverImage: "/images/real-play-chairs.jpg",
    photoCount: 3,
  },
];

export const galleryImagesData: GalleryImage[] = [
  {
    id: "img-1",
    albumId: "alb-2025-school-kits",
    src: "/images/real-schoolbags.jpg",
    alt: "Students with new Mathrubhoomi backpacks outside Government Lower Primary School",
    caption: "Distributing backpacks and water bottles at Government Primary School.",
    date: "June 2025",
  },
  {
    id: "img-2",
    albumId: "alb-2025-school-kits",
    src: "/images/real-home-visit.jpg",
    alt: "Mathrubhoomi team visiting a family in Bengaluru during community outreach",
    caption: "Community field verification and family support visit in Bengaluru.",
    date: "October 2025",
  },
  {
    id: "img-3",
    albumId: "alb-2025-school-kits",
    src: "/images/program-outreach.jpg",
    alt: "Volunteers handing backpacks to children during school drive",
    caption: "Handing out fresh school kits to children in North Karnataka.",
    date: "June 2025",
  },
  {
    id: "img-3b",
    albumId: "alb-2025-school-kits",
    src: "/images/program-reading.jpg",
    alt: "Children exploring new reading books together",
    caption: "Students exploring their new reading books right after distribution.",
    date: "June 2025",
  },
  {
    id: "img-4",
    albumId: "alb-2025-digital-lab",
    src: "/images/real-committee-session.jpg",
    alt: "Mentors and committee members speaking with resident boys seated on colorful mats",
    caption: "Interactive mentoring session with our committee members at Singasandra Home.",
    date: "October 2025",
  },
  {
    id: "img-5",
    albumId: "alb-2025-digital-lab",
    src: "/images/real-dasara-computer.jpg",
    alt: "Boys celebrating Dasara Ayudha Puja in front of the desktop computer station",
    caption: "Dasara Ayudha Puja thanking our tools of learning in the computer room.",
    date: "October 2025",
  },
  {
    id: "img-6",
    albumId: "alb-2025-digital-lab",
    src: "/images/real-classroom.jpg",
    alt: "Mentor teaching boys at the chalkboard in Singasandra Home",
    caption: "Evening interactive lesson on English grammar and foundations.",
    date: "August 2025",
  },
  {
    id: "img-6b",
    albumId: "alb-2025-digital-lab",
    src: "/images/program-computers.jpg",
    alt: "Boys working together on desktop computers",
    caption: "Peer-learning during Saturday computer literacy class.",
    date: "August 2025",
  },
  {
    id: "img-7",
    albumId: "alb-2024-health-camp",
    src: "/images/real-meditation-yoga.jpg",
    alt: "Boys in orange shirts practicing morning meditation and pranayama",
    caption: "Guided morning meditation in our sunlit Singasandra verandah.",
    date: "November 2024",
  },
  {
    id: "img-8",
    albumId: "alb-2024-health-camp",
    src: "/images/real-handwash-hygiene.jpg",
    alt: "Two boys washing hands carefully with soap at the hand wash station",
    caption: "Daily soap handwashing routine before meals.",
    date: "December 2024",
  },
  {
    id: "img-9",
    albumId: "alb-2024-health-camp",
    src: "/images/real-nail-hygiene.jpg",
    alt: "Boys helping each other trim fingernails cleanly on newspaper mats",
    caption: "Weekly personal grooming and nail-care circle.",
    date: "December 2024",
  },
  {
    id: "img-9b",
    albumId: "alb-2024-health-camp",
    src: "/images/real-yoga.jpg",
    alt: "Boys practicing yoga together in the Singasandra hall",
    caption: "Morning yoga session building strength and posture.",
    date: "November 2024",
  },
  {
    id: "img-10",
    albumId: "alb-2024-sports-arts",
    src: "/images/real-diwali-celebration.jpg",
    alt: "Five boys in matching orange kurtas celebrating Deepawali with lamps",
    caption: "Happy Deepawali celebration with diyas and sparklers in our study hall.",
    date: "October 2024",
  },
  {
    id: "img-11",
    albumId: "alb-2024-sports-arts",
    src: "/images/real-rakhi-unity.jpg",
    alt: "Circle of boys holding hands together showing colorful rakhis on their wrists",
    caption: "Raksha Bandhan circle — twenty boys bound together as brothers.",
    date: "August 2024",
  },
  {
    id: "img-12",
    albumId: "alb-2024-sports-arts",
    src: "/images/real-holi-joy.jpg",
    alt: "Smiling boys celebrating Holi festival together with colors",
    caption: "Festival of colors celebrated together like one big family.",
    date: "March 2025",
  },
  {
    id: "img-12b",
    albumId: "alb-2024-sports-arts",
    src: "/images/real-play-chairs.jpg",
    alt: "Boys playing musical chairs in the courtyard",
    caption: "Lively musical chairs game in our covered courtyard.",
    date: "January 2025",
  },
  {
    id: "img-13",
    albumId: "alb-2023-home-life",
    src: "/images/real-play-chairs.jpg",
    alt: "Evening courtyard play at Singasandra Home",
    caption: "After-school courtyard games before evening study hour.",
    date: "October 2023",
  },
  {
    id: "img-14",
    albumId: "alb-2023-home-life",
    src: "/images/real-classroom.jpg",
    alt: "Evening teaching circle",
    caption: "Remedial teaching session inside Singasandra Home.",
    date: "November 2023",
  },
  {
    id: "img-15",
    albumId: "alb-2023-home-life",
    src: "/images/real-yoga.jpg",
    alt: "Morning yoga routine",
    caption: "Morning stretching and mindfulness before school.",
    date: "December 2023",
  },
];

export const postsData: Post[] = [
  {
    id: "post-1",
    slug: "how-daily-newspaper-circles-changed-morning-confidence",
    title: "How 20 Minutes of Morning Newspaper Reading Transformed Classroom Confidence",
    excerpt:
      "What started as a simple stack of Kannada and English dailies at 7:15 AM has become our boys' favorite way to start the school day.",
    content: [
      "Every morning at 7:15 AM, before backpacks are zipped and school shoes are laced, twenty boys sit in a calm semicircle in our Singasandra Home hall. Spread across the floor are two newspapers—one in English, one in Kannada.",
      "Two years ago, several younger boys hesitated to read even a headline aloud. Fear of mispronouncing unfamiliar English words often made them stay quiet in regular school classrooms. Rather than adding extra textbook drills, our mentors introduced a relaxed twenty-minute morning reading circle.",
      "Each boy takes a turn reading a single short paragraph—from local Bengaluru civic stories to cricket scores and science discoveries. Whenever someone pauses on a new word, the group breaks it down together and pins it to our weekly vocabulary board.",
      "During our most recent monthly assessments, teachers noted not just faster reading fluency, but a noticeable shift in posture and curiosity: boys who once sat silently in the back row now raise their hands first to share current events.",
    ],
    category: "Education",
    publishedAt: "2025-11-14",
    readTime: "4 min read",
    author: "T. Ramesh, President",
    coverImage: "/images/program-reading.jpg",
    coverAlt: "Boys sitting together reading morning newspapers",
    status: "published",
  },
  {
    id: "post-2",
    slug: "500-children-equipped-for-new-academic-year-kudligi-bengaluru",
    title: "500+ Children Equipped With School Kits Across Kudligi & Bengaluru",
    excerpt:
      "Our annual back-to-school outreach reached government school students across North Karnataka and Bengaluru with bags, notebooks, and stationery.",
    content: [
      "The first week of a new school term sets the tone for the entire year. For families navigating seasonal migration or tight daily wages, buying fresh notebooks, geometry boxes, and sturdy backpacks for multiple children can mean choosing between school supplies and household groceries.",
      "Between June and July, Mathrubhoomi's volunteer teams in Kudligi and Singasandra distributed over 500 complete school kits across partner government schools and community clusters.",
      "Each kit was tailored by grade level—ruled notebooks, pens, pencils, crayons for younger learners, geometry tools for middle-schoolers, and durable weather-resistant bags built to survive monsoon walks.",
      "None of this happens in isolation. Individual ₹2,000 Stationery & Craft sponsorships directly funded dozens of these kits, turning quiet generosity into a proud first day of school.",
    ],
    category: "Outreach",
    publishedAt: "2025-08-28",
    readTime: "5 min read",
    author: "Karibasavaraj N.M",
    coverImage: "/images/real-schoolbags.jpg",
    coverAlt: "Government primary school students holding Mathrubhoomi school bags",
    status: "published",
  },
  {
    id: "post-3",
    slug: "from-first-mouse-click-to-first-html-page-singasandra-lab",
    title: "From First Mouse Click to First Webpage: Inside Our Saturday Computer Lab",
    excerpt:
      "Inside the Singasandra Boys' Home learning lab where boys aged 8–14 build practical digital confidence step by step.",
    content: [
      "For most children in urban neighborhoods, digital fluency starts early at home. For boys coming from underserved households, a desktop keyboard can initially feel intimidating.",
      "At our Singasandra residential home, Saturday afternoons are reserved for structured, joyful computer practice. Younger boys begin with typing games, drawing tools, and basic English spelling apps, while older students learn document formatting, safe search habits, and introductory logic.",
      "This term, our 12-to-14-year-old cohort proudly built simple biographical pages introducing themselves, their favorite subjects, and their dreams—ranging from civil engineering to teaching.",
      "Our goal isn't screen time for its own sake; it is ensuring our boys step into high school with the same digital readiness as any peer in Bengaluru.",
    ],
    category: "Education",
    publishedAt: "2025-06-19",
    readTime: "4 min read",
    author: "Pradeep D",
    coverImage: "/images/real-dasara-computer.jpg",
    coverAlt: "Boys performing Ayudha Puja at the Singasandra Home computer lab",
    status: "published",
  },
  {
    id: "post-4",
    slug: "quarterly-pediatric-and-dental-wellness-camp-report",
    title: "Morning Meditation, Hygiene Habits & Health Checks: Keeping Every Child School-Ready",
    excerpt:
      "Daily lotus-pose meditation, clean handwash routines, and quarterly checkups for all 20 residents at Singasandra Home.",
    content: [
      "Preventive healthcare rarely makes headlines, yet daily hygiene habits and calm routines shape every day of a child's focus in school.",
      "Every morning starts with guided meditation in our verandah, paired with handwashing before every meal, weekly nail grooming circles, and quarterly pediatric, dental, and vision screenings for all 20 boys.",
      "Alongside medical records, our kitchen team uses growth-chart feedback to tune daily menus—ensuring iron-rich greens, lentils, eggs or seasonal fruits, and clean hydration every day.",
    ],
    category: "Health",
    publishedAt: "2025-03-11",
    readTime: "3 min read",
    author: "Veena N",
    coverImage: "/images/real-meditation-yoga.jpg",
    coverAlt: "Boys practicing morning meditation together in Singasandra Home",
    status: "published",
  },
  {
    id: "post-5",
    slug: "four-years-of-singasandra-boys-home-reflections",
    title: "Deepawali Lights & Rakhi Brotherhood: Growing Up as One Family at Singasandra",
    excerpt:
      "Celebrating festivals, mentorship sessions, and everyday brotherhood since our residential home opened on August 20, 2021.",
    content: [
      "When we inaugurated the Singasandra Boys' Home on August 20, 2021, our immediate goal was simple: give vulnerable boys a clean bed, warm food, and a way back into school after pandemic disruptions.",
      "Four years on, the home feels less like an institution and more like a joyful joint family—complete with Deepawali diyas, Raksha Bandhan unity circles, Holi colors, and older boys helping younger ones tie shoelaces.",
      "This journey has been sustained by ordinary citizens, trustees, local doctors, weekend tutors, and consistent donors who believe dignity grows out of steady, everyday presence.",
    ],
    category: "Home Life",
    publishedAt: "2024-08-20",
    readTime: "4 min read",
    author: "Siddesh K, Secretary",
    coverImage: "/images/real-diwali-celebration.jpg",
    coverAlt: "Boys in matching saffron kurtas lighting diyas on Deepawali",
    status: "published",
  },
  {
    id: "post-6",
    slug: "winter-blanket-and-nutrition-drive-draft-update",
    title: "Upcoming Winter Clothing & Warmth Drive Planning (2025–26)",
    excerpt:
      "Draft internal coordination note for the upcoming seasonal warm-clothing outreach across Kudligi rural hamlets.",
    content: [
      "Our Kudligi volunteer committee is finalizing beneficiary school lists for the upcoming seasonal sweater and blanket distribution drive.",
      "Client team can publish this update once final distribution dates and quantities are confirmed.",
    ],
    category: "Outreach",
    publishedAt: "2025-12-01",
    readTime: "2 min read",
    author: "Admin Draft",
    coverImage: "/images/gallery-art.jpg",
    coverAlt: "Children crafting at a wooden table",
    status: "draft",
  },
];

export const reportsData: ReportItem[] = [
  {
    id: "rep-1",
    title: "Annual Impact Report (FY 2024–25)",
    category: "Annual Report",
    period: "April 2024 – March 2025",
    fileSize: "PDF Slot · Ready for Upload",
    summary:
      "Comprehensive overview of the 20 boys sheltered at Singasandra Home, 500+ children reached via outreach drives, academic milestones, and quarterly health camps.",
    fileUrl: "#report-placeholder-annual-2024-25",
    isPlaceholder: true,
  },
  {
    id: "rep-2",
    title: "Audited Financial Statement (FY 2024–25)",
    category: "Audit Summary",
    period: "FY 2024–25",
    fileSize: "PDF Slot · Ready for Upload",
    summary:
      "Statutory chartered accountant audit summary detailing program expenditure, residential care costs, outreach utilization, and administrative overhead.",
    fileUrl: "#report-placeholder-audit-2024-25",
    isPlaceholder: true,
  },
  {
    id: "rep-3",
    title: "Annual Impact & Financial Summary (FY 2023–24)",
    category: "Annual Report",
    period: "April 2023 – March 2024",
    fileSize: "PDF Slot · Ready for Upload",
    summary:
      "Year-in-review documenting Computer Lab expansion, Spoken English modules, and audited income-expenditure statements.",
    fileUrl: "#report-placeholder-annual-2023-24",
    isPlaceholder: true,
  },
  {
    id: "rep-4",
    title: "Society Registration Certificate (Reg. No. 326/2017-18)",
    category: "Compliance & 12A/80G",
    period: "Registered August 2017",
    fileSize: "PDF Slot · Ready for Upload",
    summary:
      "Certificate of registration under the Karnataka Societies Registration Act, 1960 for Mathrubhoomi Samagra Samajhabhivruddhi Samsthe (R).",
    fileUrl: "#report-placeholder-society-reg",
    isPlaceholder: true,
  },
  {
    id: "rep-5",
    title: "12A & 80G Income Tax Exemption Certificates",
    category: "Compliance & 12A/80G",
    period: "Valid / Renewable Compliance",
    fileSize: "PDF Slot · Ready for Upload",
    summary:
      "Official Income Tax Department 12A registration and 80G deduction approval certificates enabling tax-exempt donor receipts.",
    fileUrl: "#report-placeholder-12a-80g",
    isPlaceholder: true,
  },
  {
    id: "rep-6",
    title: "Child Safeguarding & Care Policy",
    category: "Compliance & 12A/80G",
    period: "Updated 2025",
    fileSize: "PDF Slot · Ready for Upload",
    summary:
      "Our residential home safeguarding framework covering caretaker standards, visitor protocols, privacy, and quarterly welfare reviews.",
    fileUrl: "#report-placeholder-safeguarding",
    isPlaceholder: true,
  },
];

export const supportOptionsData: SupportOption[] = [
  {
    id: "school-year",
    title: "School Education / Year",
    subtitle: "Tuition, uniforms, exam fees & remedial coaching",
    amount: 8000,
    unitLabel: "per child / year",
    badge: "Most Impactful",
    impactDetail: "Keeps one child enrolled and mentored for an entire academic year.",
  },
  {
    id: "food-year",
    title: "Nutritious Food / Year",
    subtitle: "Freshly cooked breakfast, lunch, evening snack & dinner",
    amount: 8000,
    unitLabel: "per child / year",
    impactDetail: "Provides 3 wholesome home-cooked meals daily for one child all year.",
  },
  {
    id: "shelter-health-year",
    title: "Shelter & Health / Year",
    subtitle: "Safe dormitory, bedding, quarterly doctor & dental checks",
    amount: 8000,
    unitLabel: "per child / year",
    impactDetail: "Supports safe housing, utilities, and preventive healthcare for a year.",
  },
  {
    id: "residential-home",
    title: "Residential Home Support",
    subtitle: "Monthly home upkeep, electricity & caretaker support",
    amount: 3000,
    unitLabel: "per unit",
    impactDetail: "Helps sustain clean, safe residential facilities at Singasandra Home.",
  },
  {
    id: "clothes",
    title: "Clothing & Footwear",
    subtitle: "School uniforms, casual wear, winter sweaters & shoes",
    amount: 3000,
    unitLabel: "per child",
    impactDetail: "Equips one child with comfortable seasonal clothes and sturdy shoes.",
  },
  {
    id: "stationery-craft",
    title: "Stationery & Craft Kit",
    subtitle: "Notebooks, textbooks, school bag, art & craft supplies",
    amount: 2000,
    unitLabel: "per child / year",
    badge: "Popular Starter",
    impactDetail: "Supplies a complete year's notebooks, pens, backpack, and art materials.",
  },
  {
    id: "custom",
    title: "Custom Amount",
    subtitle: "Contribute any amount toward Mathrubhoomi's care fund",
    amount: 1500,
    unitLabel: "flexible gift",
    isCustom: true,
    impactDetail: "Every rupee strengthens residential care and rural outreach.",
  },
];

export const sampleDonationsData: DonationRecord[] = [
  {
    id: "don-101",
    receiptNo: "MB-2025-0418",
    donorName: "Ananya Deshpande",
    email: "ananya.d@example.org",
    mobile: "+91 98450 XXXXX",
    pan: "ABCDE1234F",
    supportOption: "School Education / Year",
    quantity: 1,
    amount: 8000,
    method: "PhonePe PG",
    status: "Completed",
    createdAt: "2025-12-18",
  },
  {
    id: "don-102",
    receiptNo: "MB-2025-0417",
    donorName: "Raghavendra Kulkarni",
    email: "raghu.k@example.org",
    mobile: "+91 99001 XXXXX",
    pan: "FGHIJ5678K",
    supportOption: "Stationery & Craft Kit",
    quantity: 3,
    amount: 6000,
    method: "Direct Bank / UPI",
    status: "Verified",
    createdAt: "2025-12-15",
  },
  {
    id: "don-103",
    receiptNo: "MB-2025-0416",
    donorName: "Meenakshi Iyer",
    email: "meenakshi.iyer@example.org",
    mobile: "+91 97412 XXXXX",
    supportOption: "Nutritious Food / Year",
    quantity: 2,
    amount: 16000,
    method: "PhonePe PG",
    status: "Completed",
    createdAt: "2025-12-11",
  },
  {
    id: "don-104",
    receiptNo: "MB-2025-0415",
    donorName: "Suresh Babu V",
    email: "suresh.v@example.org",
    mobile: "+91 94480 XXXXX",
    pan: "KLMNO9012P",
    supportOption: "Residential Home Support",
    quantity: 1,
    amount: 3000,
    method: "Direct Bank / UPI",
    status: "Pending",
    createdAt: "2025-12-09",
  },
  {
    id: "don-105",
    receiptNo: "MB-2025-0414",
    donorName: "Deepak & Kavitha Rao",
    email: "rao.family@example.org",
    mobile: "+91 98802 XXXXX",
    pan: "PQRST3456L",
    supportOption: "Shelter & Health / Year",
    quantity: 1,
    amount: 8000,
    method: "PhonePe PG",
    status: "Completed",
    createdAt: "2025-12-04",
  },
  {
    id: "don-106",
    receiptNo: "MB-2025-0413",
    donorName: "Nikhil Gowda",
    email: "nikhil.g@example.org",
    mobile: "+91 96115 XXXXX",
    supportOption: "Clothing & Footwear",
    quantity: 2,
    amount: 6000,
    method: "PhonePe PG",
    status: "Completed",
    createdAt: "2025-11-28",
  },
  {
    id: "don-107",
    receiptNo: "MB-2025-0412",
    donorName: "Lakshmi Narayana Trust",
    email: "grants@lntrust-example.org",
    mobile: "+91 80234 XXXXX",
    pan: "AAATL1122M",
    supportOption: "Custom Amount",
    quantity: 1,
    amount: 25000,
    method: "Direct Bank / UPI",
    status: "Verified",
    createdAt: "2025-11-21",
  },
];
