import { Service, Project, PricingPlan, Testimonial, FaqItem, AgencyStat } from "./types";

export const SERVICES_DATA: Service[] = [
  {
    id: "android-dev",
    title: "Android App Development",
    description: "High-performance native and cross-platform Android apps built with Kotlin, Java, and Flutter, optimized for all screen sizes.",
    iconName: "Android",
    badge: "Most Popular",
    details: [
      "Native Android Development with Kotlin & Jetpack Compose",
      "Cross-platform applications using Flutter",
      "API integrations & local storage engines",
      "Background services, push notifications & widget widgets",
      "Memory leak optimization & clean codebase"
    ]
  },
  {
    id: "ai-dev",
    title: "AI App Development",
    description: "Cutting-edge applications integrated with LLMs, Gemini, custom prompts, and conversational automation for smart productivity.",
    iconName: "Cpu",
    badge: "Trending",
    details: [
      "Gemini API & OpenAI API full-stack integrations",
      "Custom conversational agents & chatbots",
      "AI-powered content generators & semantic search",
      "Audio speech-to-text (TTS/STT) & vision intelligence",
      "Secure server-side API proxy routing"
    ]
  },
  {
    id: "web-dev",
    title: "Website Development",
    description: "Ultra-fast, fully responsive, and SEO-optimized business websites, landing pages, and interactive SaaS platforms using React & Tailwind.",
    iconName: "Globe",
    details: [
      "Modern React & Next.js single-page/multi-page apps",
      "Tailwind CSS responsive styling & mobile-first layouts",
      "SEO semantic structures & optimized fast-loading assets",
      "Smooth layout animations with Framer Motion",
      "Interactive analytics & custom admin management dashboards"
    ]
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    description: "Breathtaking custom interface designs, interactive wireframes, and intuitive user experiences focused on user retention.",
    iconName: "Palette",
    details: [
      "Interactive Figma prototyping & design systems",
      "Modern dark theme, glassmorphism, and minimal aesthetics",
      "Optimized user-flow wireframes & screen transitions",
      "Custom SVG graphic asset and launcher icon design",
      "Responsive layout mockups (Mobile, Tablet, Desktop)"
    ]
  },
  {
    id: "firebase-int",
    title: "Firebase Integration",
    description: "Complete database, authentication, push notification, and cloud functions setups for seamless real-time app persistence.",
    iconName: "Database",
    details: [
      "Firebase Auth (Google, Email, Phone, Anonymous)",
      "Firestore & Realtime Database structured schemas",
      "Secure Firestore Security Rules deployment",
      "Cloud Storage integration for files & media uploads",
      "Cloud Messaging (FCM) push notifications"
    ]
  },
  {
    id: "admin-panel",
    title: "Admin Panel & Dashboards",
    description: "Elegant control hubs to manage your app's users, transactions, push notification campaigns, and business analytics in real-time.",
    iconName: "LayoutDashboard",
    badge: "Enterprise",
    details: [
      "Interactive data charts and performance visualizers",
      "Secure role-based login (Admin, Manager, User)",
      "Database read, write, filter, and search operations",
      "One-click mass push notifications deployment",
      "CSV/Excel report export features"
    ]
  },
  {
    id: "bug-fixing",
    title: "Bug Fixing & Code Audit",
    description: "Deep diagnostic code reviews to squash annoying crashes, fix memory leaks, upgrade legacy SDKs, and optimize app speed.",
    iconName: "ShieldAlert",
    details: [
      "Memory profiler analysis and thread leak detection",
      "Kotlin/Java/Javascript crash diagnostics & fix scripts",
      "Third-party library updates & gradle dependency syncs",
      "API payload validation & logic error rectifications",
      "Database read/write load optimization"
    ]
  },
  {
    id: "app-publishing",
    title: "App Publishing Support",
    description: "Stress-free Google Play Store and web hosting publishing, handling security guidelines, and avoiding policy rejections.",
    iconName: "Send",
    details: [
      "Google Developer Console setup & asset guidelines",
      "Google Play Policy & Privacy Policy creation support",
      "Bundle compilation (.aab) & Keystore signing keys",
      "Closed testing tracks setup & tester invitation tools",
      "Secure production rollout & web deployment on Vercel"
    ]
  },
  {
    id: "play-store-opt",
    title: "Play Store Optimization (ASO)",
    description: "Boost your organic downloads! Keyword optimization, high-converting screenshots, and descriptive title crafting.",
    iconName: "TrendingUp",
    details: [
      "ASO keyword discovery, mapping, and analysis",
      "App title, short description, and long description copywriting",
      "Converting visual assets & mockups advice",
      "Localization copywriting for worldwide exposure",
      "User review response strategies & rating improvement guide"
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "smartkhata-ai",
    title: "SmartKhata AI",
    category: "AI App",
    description: "An advanced, voice-powered business ledger app that records credit/debit logs instantly using AI language processing and voice transcription.",
    image: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&w=600&q=80",
    techStack: ["Android / Kotlin", "Gemini API", "Firebase", "Jetpack Compose"],
    features: ["Voice ledger ledgering", "Automated PDF balance statements", "AI-based insights & expense prediction", "Secure cloud sync"]
  },
  {
    id: "build-ai-app",
    title: "Build AI App Platform",
    category: "AI App",
    description: "An innovative visual workflow creator allowing users to build custom, context-aware AI tools and deploy them instantly to the cloud.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    techStack: ["React.js", "Express.js", "Gemini API", "Tailwind CSS"],
    features: ["Visual prompt block designer", "API Key proxy manager", "Pre-built templates directory", "Responsive client portal"]
  },
  {
    id: "reels-downloader-pro",
    title: "Reels Downloader Pro",
    category: "Android App",
    description: "A lightning-fast, ad-optimized downloader tool for short-form video formats, reaching over 100k+ organic installs on Play Store.",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80",
    techStack: ["Android Studio", "Kotlin", "Room DB", "Play Store Optimization"],
    features: ["Automated clipboard link detection", "Background download manager", "Built-in media player", "AdMob native ads integrated"]
  },
  {
    id: "chatnova",
    title: "ChatNova",
    category: "AI App",
    description: "A fast, hyper-intelligent chat companion featuring customizable personas, full chat history, document reading, and voice speech capabilities.",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80",
    techStack: ["Flutter", "Gemini API", "Node.js", "MongoDB"],
    features: ["Dynamic conversational personas", "TTS/STT multi-speaker voices", "PDF & Image context uploading", "Cloud-synchronized archives"]
  },
  {
    id: "water-reminder",
    title: "Water Reminder",
    category: "Android App",
    description: "A beautiful, minimalist daily hydration tracker featuring smart push alarm intervals, custom water cups, and progress charts.",
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=600&q=80",
    techStack: ["Kotlin", "Jetpack Compose", "SQLite", "WorkManager"],
    features: ["Smart notification scheduling", "Interactive hydration logs", "Visual water intake animations", "Google Fit integration"]
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    category: "Website",
    description: "A responsive, single-page wealth manager website displaying interactive monthly bento grids, transaction logs, and monthly budgets.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
    techStack: ["React.js", "Recharts", "Tailwind CSS", "Firebase Auth"],
    features: ["Dynamic monthly bento grids", "CSV ledger report extraction", "Target budget threshold alerts", "Visual category breakdowns"]
  },
  {
    id: "school-management-app",
    title: "School Management App",
    category: "Website",
    description: "A fully functional ERP dashboard system for teachers, parents, and administrative staff to track attendance, grades, and fee payments.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80",
    techStack: ["Next.js", "PostgreSQL", "Tailwind CSS", "Express Server"],
    features: ["Student & teacher profile profiles", "Attendance tracking roster", "Gradebook and progress charts", "Automated email invoices generator"]
  },
  {
    id: "restaurant-app",
    title: "Restaurant App",
    category: "Android App",
    description: "A seamless dine-in & delivery application with full visual menu directories, real-time order states tracking, and payment gateways.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
    techStack: ["Android / Java", "Firebase Realtime DB", "Stripe API", "Google Maps SDK"],
    features: ["Visual dynamic digital menu", "Real-time kitchen order tracking", "Secure credit card payment Gateway", "Live driver location routing"]
  },
  {
    id: "gym-app",
    title: "Gym App (FitNation)",
    category: "Android App",
    description: "An interactive workout visualizer featuring offline training guides, daily meal tracking, calorie counters, and step workout clocks.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
    techStack: ["Kotlin", "Jetpack Compose", "Room DB", "Motion Layout"],
    features: ["Custom visual workout routines maker", "Calorie intake and tracking logs", "Countdown session clocks with alarms", "Animated workout guide loops"]
  }
];

export const PRICING_DATA: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter App",
    price: "$499",
    deliveryTime: "7 - 10 Days",
    tagline: "Perfect for single utilities, portfolio websites, or basic personal tools.",
    features: [
      "Custom responsive interface (Dark/Light)",
      "Up to 5 Pages / Screens",
      "Local storage or basic state management",
      "Contact form with email notification",
      "Source Code & Assets included",
      "7 Days bug support after delivery"
    ],
    popular: false,
    colorClass: "from-blue-600/20 to-indigo-600/20 hover:border-blue-500/50"
  },
  {
    id: "business",
    name: "Business Suite",
    price: "$899",
    deliveryTime: "12 - 15 Days",
    tagline: "Excellent for growing businesses, complete SaaS websites, and dynamic portfolios.",
    features: [
      "Everything in Starter included",
      "Up to 10 Pages / Screens",
      "Firebase Integration (Database & Auth)",
      "Secured Admin Dashboard",
      "Social login options (Google/Email)",
      "ASO (Play Store Optimization) Support",
      "30 Days of dedicated post-delivery support"
    ],
    popular: true,
    colorClass: "from-blue-600/40 to-cyan-600/40 border-blue-500 hover:shadow-blue-950/40"
  },
  {
    id: "premium-ai",
    name: "Premium AI App",
    price: "$1,499",
    deliveryTime: "18 - 25 Days",
    tagline: "The absolute choice for fully customized smart Android apps and AI SaaS platforms.",
    features: [
      "Everything in Business Suite included",
      "Unlimited Screens / Multi-platform layout",
      "Secure Server-side AI & Gemini API integrations",
      "Real-time Push Notifications (FCM)",
      "Stripe or Local Payment Gateway integration",
      "Play Store Publishing & Hosting setup",
      "6-Month Lifetime technical support warranty"
    ],
    popular: false,
    colorClass: "from-purple-600/20 to-blue-600/20 hover:border-purple-500/50"
  },
  {
    id: "enterprise",
    name: "Custom Enterprise",
    price: "Custom",
    deliveryTime: "Varies",
    tagline: "For highly complex database architectures, custom CRM dashboards, and school ERPs.",
    features: [
      "Bespoke technical consultations & roadmap",
      "Custom scalable server-side architecture",
      "PostgreSQL/MySQL relational database setup",
      "Deep AI conversational agents with RAG systems",
      "Advanced administrative dashboards",
      "Direct code hand-off & full white-labeling",
      "1-Year Priority SLA maintenance package"
    ],
    popular: false,
    colorClass: "from-slate-800/50 to-slate-900/50 hover:border-cyan-500/50"
  }
];

export const WHY_CHOOSE_US_DATA = [
  {
    title: "Fast Delivery",
    description: "Rapid development loops and clean pre-architected templates enable us to deliver fully functioning MVPs in days, not months.",
    iconName: "Zap"
  },
  {
    title: "Professional Design",
    description: "Every pixel is handcrafted! We construct breathtaking dark twilight themes, elegant glassmorphism, and responsive screens.",
    iconName: "Palette"
  },
  {
    title: "Affordable Pricing",
    description: "Premium engineering doesn't have to cost a fortune. We provide transparent tiered estimates suited to startups and small businesses.",
    iconName: "DollarSign"
  },
  {
    title: "Lifetime Support",
    description: "We are committed to your success. Enjoy continuous security patches, quick bug diagnostics, and advice post-delivery.",
    iconName: "Heart"
  },
  {
    title: "Modern UI",
    description: "Utilizing modern layout mechanics like tailwind grids, custom bento sheets, and smooth organic Framer Motion transitions.",
    iconName: "Sparkles"
  },
  {
    title: "Secure Code",
    description: "We enforce server-side API proxy routing, rigorous data validation guidelines, and strict Firebase Firestore Security Rules.",
    iconName: "Lock"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "client-1",
    name: "Anika Tasnim",
    role: "CEO & Founder",
    company: "EduQuest BD",
    content: "Matiur App Studio designed and deployed our School Management platform. Attendance, invoices, and messaging worked flawlessly. The interactive administrative dashboards are incredibly clean and easy to use. Highly recommended!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "client-2",
    name: "Nabil Ahmed",
    role: "Marketing Director",
    company: "SmartLedger Corp",
    content: "Working with Md Matiur Rahman was a game changer for our finance workflows. The SmartKhata AI app runs incredibly fast, and the voice transcription ledger logs feature saved our agents hours of manual entry. Absolute genius!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "client-3",
    name: "Sarah Jenkins",
    role: "Product Owner",
    company: "HydroPulse Apps",
    content: "The modern glassmorphism design that Matiur App Studio developed for our Water Reminder Android app exceeded our expectations. Organic app downloads surged due to the Play Store Optimization (ASO) service they provided. Exceptional craft!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80"
  }
];

export const FAQS_DATA: FaqItem[] = [
  {
    id: "faq-1",
    question: "How much does an app cost?",
    answer: "The price of an app depends entirely on the features, complexity, and target platforms. Our packages start from $499 for single-utility apps and range up to $1,499+ for full-scale AI and database-driven solutions. You can use our secure AI Project Estimator below to get an instant tailored quote for your idea!"
  },
  {
    id: "faq-2",
    question: "How many days are required?",
    answer: "A standard landing page or utility app takes 7-10 Days, while standard business apps with Firebase databases require 12-15 Days. Premium AI-driven systems or massive custom databases take 18-30 Days. We always outline a strict phase-by-phase deadline timeline on our initial consultation proposal."
  },
  {
    id: "faq-3",
    question: "Can you publish apps to the Google Play Store?",
    answer: "Absolutely! We handle the complete app publishing support track. This includes configuring Developer Console assets, signing binaries (.aab bundle with Keystore), creating standard Privacy Policies, organizing closed tester cohorts (20 testers requirement), and managing production rollout. We also optimize for the Play Store (ASO) to maximize your organic growth."
  },
  {
    id: "faq-4",
    question: "Do you provide the complete source code?",
    answer: "Yes. Once the project is completed and final milestones are cleared, we deliver the entire clean, well-documented source code, Figma UI design project boards, Keystore files, and cloud database administrative credentials. You retain 100% intellectual property ownership of your application."
  }
];

export const AGENCY_STATS: AgencyStat[] = [
  { id: "stat-1", value: "45+", numericValue: 45, label: "Apps Developed", iconName: "Smartphone" },
  { id: "stat-2", value: "12+", numericValue: 12, label: "AI Integrated Apps", iconName: "Cpu" },
  { id: "stat-3", value: "98%", numericValue: 98, label: "Client Satisfaction", iconName: "Award" },
  { id: "stat-4", value: "120k+", numericValue: 120000, label: "Organic Downloads", iconName: "Download" }
];
