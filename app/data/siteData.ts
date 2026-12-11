export type PackageCategory = "Data & AI" | "Brand & Visual" | "Digital Product";

export type SubPackage = {
  id: string;
  name: string;
  summary: string;
  deliverables: string[];
  timeline: string;
};

export type ServicePackage = {
  id: string;
  number: string;
  title: string;
  category: PackageCategory;
  tagline: string;
  summary: string;
  subPackages: SubPackage[];
  deliverables: string[];
  tools: string[];
  roles: string[];
  timelineWeeks: [number, number];
  complexityScore: number;
  previewKind:
    | "pitch-deck"
    | "machine-learning"
    | "dashboard-data"
    | "brand-consulting"
    | "web-development"
    | "motion-graphic"
    | "infographic-report";
  featuredBadge?: string;
};

export type CaseStudy = {
  id: string;
  code: string;
  title: string;
  clientType: string;
  packageId: string;
  packageTitle: string;
  category: PackageCategory;
  subTag: string;
  outcomeMetric: string;
  outcomeLabel: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  timeline: string;
  previewKind: ServicePackage["previewKind"];
};

export type ProcessPhase = {
  number: string;
  title: string;
  shortText: string;
  detail: string;
  outputs: string[];
  checkpoint: string;
  cadence: string;
};

export type SystemLayer = {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  packagesCovered: string[];
  signalScore: number;
  metrics: { label: string; value: string }[];
};

export type FaqItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
};

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "pitch-deck",
    number: "01",
    title: "Pitch Deck",
    category: "Brand & Visual",
    tagline: "Narrative-first slide systems built to win rooms, budgets, and rounds.",
    summary:
      "We structure your thesis, financial proof, market traction, and visual hierarchy into an executive-ready presentation deck that lands in minutes.",
    featuredBadge: "Most Requested",
    subPackages: [
      {
        id: "investor-deck",
        name: "Investor & Fundraising Deck",
        summary: "Seed to Series B storyline, market sizing visuals, traction charts, and financial narrative.",
        deliverables: ["15–22 custom slides", "Narrative architecture script", "Editable Figma & PPTX / Keynote"],
        timeline: "1–2 Weeks"
      },
      {
        id: "executive-sales-deck",
        name: "Executive & Enterprise Sales Deck",
        summary: "Modular B2B sales pitch system with customizable case study and ROI proof slides.",
        deliverables: ["Modular slide library", "Custom data chart templates", "Presenter speaker notes"],
        timeline: "1–2 Weeks"
      }
    ],
    deliverables: [
      "Storyline & narrative blueprint",
      "Bespoke data visualization slides",
      "Master slide design system",
      "Editable PPTX, PDF & Figma handoff"
    ],
    tools: ["Figma", "PowerPoint", "Keynote", "Pitch", "Illustrator"],
    roles: ["Narrative Strategist", "Presentation Designer"],
    timelineWeeks: [1, 2],
    complexityScore: 2,
    previewKind: "pitch-deck"
  },
  {
    id: "machine-learning",
    number: "02",
    title: "Machine Learning",
    category: "Data & AI",
    tagline: "Predictive models and applied AI workflows engineered around real decisions.",
    summary:
      "From forecasting and customer segmentation to intelligent automation and LLM pipelines—built for measurable business accuracy, not notebook experiments.",
    featuredBadge: "High Impact",
    subPackages: [
      {
        id: "predictive-analytics",
        name: "Predictive Modeling & Forecasting",
        summary: "Churn prediction, demand forecasting, lead scoring, and anomaly detection pipelines.",
        deliverables: ["Trained & validated model", "Feature importance report", "REST API / batch pipeline"],
        timeline: "3–5 Weeks"
      },
      {
        id: "ai-automation",
        name: "Applied AI & NLP Workflows",
        summary: "Document intelligence, sentiment engines, RAG assistants, and automated classification.",
        deliverables: ["Evaluation benchmark suite", "Production inference service", "Monitoring & drift guide"],
        timeline: "3–6 Weeks"
      }
    ],
    deliverables: [
      "Data audit & feature engineering",
      "Cross-validated ML model & metrics",
      "Model explainability (SHAP / feature impact)",
      "Deployment-ready API or automated script"
    ],
    tools: ["Python", "scikit-learn", "PyTorch", "XGBoost", "FastAPI", "SQL"],
    roles: ["ML Engineer", "Data Scientist"],
    timelineWeeks: [3, 6],
    complexityScore: 5,
    previewKind: "machine-learning"
  },
  {
    id: "dashboard-data-management",
    number: "03",
    title: "Dashboard & Data Management",
    category: "Data & AI",
    tagline: "Unified reporting systems across interactive web apps, Excel engines, and deep analytics.",
    summary:
      "Turn fragmented spreadsheets and live databases into decision-grade command centers—tailored to how your leadership and operations teams actually work.",
    featuredBadge: "3 Sub-Packages",
    subPackages: [
      {
        id: "web-dashboard",
        name: "Web Dashboard",
        summary: "Custom interactive browser-based analytics dashboards with live filters, drill-downs, and role views.",
        deliverables: ["Interactive React / Next.js dashboard", "API / database connectors", "Exportable KPI snapshots"],
        timeline: "2–4 Weeks"
      },
      {
        id: "dashboard-excel",
        name: "Dashboard Excel",
        summary: "Automated executive Excel workbooks powered by Power Query, dynamic arrays, slicers, and clean KPI layouts.",
        deliverables: ["Automated KPI workbook (.xlsx)", "One-click refresh data model", "Team usage handbook"],
        timeline: "1–2 Weeks"
      },
      {
        id: "data-analyst",
        name: "Data Analyst",
        summary: "End-to-end data cleaning, ETL structuring, exploratory analysis, SQL/Python audits, and strategic insight decks.",
        deliverables: ["Cleaned master dataset", "Exploratory insight report", "Actionable KPI recommendations"],
        timeline: "1–3 Weeks"
      }
    ],
    deliverables: [
      "Data schema & metric dictionary",
      "Web Dashboard, Dashboard Excel, or Data Analyst track",
      "Automated refresh & QA validation",
      "Stakeholder walkthrough & documentation"
    ],
    tools: ["Next.js", "SQL", "Python", "Excel / Power Query", "Power BI", "Looker"],
    roles: ["Data Analyst", "BI Architect", "Frontend Engineer"],
    timelineWeeks: [2, 4],
    complexityScore: 4,
    previewKind: "dashboard-data"
  },
  {
    id: "brand-consulting",
    number: "04",
    title: "Brand Consulting",
    category: "Brand & Visual",
    tagline: "Cohesive brand systems and high-conversion collateral built to stand out immediately.",
    summary:
      "Sharp positioning, visual consistency, and print/digital collateral engineered so every customer touchpoint looks unmistakable and credible.",
    featuredBadge: "3 Sub-Packages",
    subPackages: [
      {
        id: "banner",
        name: "Banner",
        summary: "High-visibility digital campaign banners, web hero graphics, event backdrops, and outdoor display layouts.",
        deliverables: ["Multi-ratio digital & print sizes", "Print-ready CMYK & web assets", "Editable source templates"],
        timeline: "3–5 Days"
      },
      {
        id: "flyer",
        name: "Flyer",
        summary: "Structured promotional flyers, launch handouts, and event brochures with clear visual hierarchy and CTA flow.",
        deliverables: ["Print-ready bleed layouts", "Social-ready digital version", "Typography & icon kit"],
        timeline: "3–5 Days"
      },
      {
        id: "compro",
        name: "Compro",
        summary: "Executive Company Profile (Compro) documents blending corporate credibility, service storytelling, and clean editorial layout.",
        deliverables: ["12–24 page Company Profile", "Interactive PDF & print editions", "Brand messaging alignment"],
        timeline: "1–2 Weeks"
      }
    ],
    deliverables: [
      "Visual direction & brand alignment",
      "Banner, Flyer, and/or Compro production",
      "Print-ready & digital export bundle",
      "Reusable design source files"
    ],
    tools: ["Figma", "Illustrator", "InDesign", "Photoshop"],
    roles: ["Brand Strategist", "Visual Designer"],
    timelineWeeks: [1, 2],
    complexityScore: 2,
    previewKind: "brand-consulting"
  },
  {
    id: "web-development",
    number: "05",
    title: "Web Development",
    category: "Digital Product",
    tagline: "Fast, responsive, custom-crafted websites tailored for brands, creators, and milestones.",
    summary:
      "Modern Next.js web builds with unmistakable editorial typography, fluid motion, technical SEO, and conversion-focused architecture.",
    featuredBadge: "3 Sub-Packages",
    subPackages: [
      {
        id: "company-web",
        name: "Company Web",
        summary: "Authoritative corporate and agency websites with service catalogs, lead capture, CMS support, and SEO foundations.",
        deliverables: ["Multi-section responsive site", "Contact & lead capture flow", "SEO, Open Graph & performance tuning"],
        timeline: "2–4 Weeks"
      },
      {
        id: "portofolio-web",
        name: "Portofolio Web",
        summary: "Editorial personal, studio, or executive portfolio sites designed to showcase work with interactive case studies.",
        deliverables: ["Interactive project showcase", "Custom typography & micro-motion", "Easy content structure"],
        timeline: "1–3 Weeks"
      },
      {
        id: "wedding-web",
        name: "Wedding Web",
        summary: "Bespoke digital wedding invitation websites featuring RSVP management, event timeline, maps, gift registry, and gallery.",
        deliverables: ["Personalized guest invitation URLs", "Live RSVP & wishes section", "Mobile-first gallery & countdown"],
        timeline: "1–2 Weeks"
      }
    ],
    deliverables: [
      "UX wireframe & visual prototype",
      "Company Web, Portofolio Web, or Wedding Web build",
      "Mobile-first responsive QA & speed tuning",
      "Deployment & domain launch support"
    ],
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    roles: ["UI/UX Engineer", "Full-Stack Developer"],
    timelineWeeks: [2, 4],
    complexityScore: 4,
    previewKind: "web-development"
  },
  {
    id: "motion-graphic-animation",
    number: "06",
    title: "Motion Graphic Animation",
    category: "Brand & Visual",
    tagline: "Kinetic visuals and animated data stories that capture attention in the first two seconds.",
    summary:
      "Bring products, metrics, and brand stories to life through crisp 2D motion graphics, UI animations, explainers, and social reels.",
    subPackages: [
      {
        id: "explainer-motion",
        name: "Product & Data Explainer Reel",
        summary: "30–90 second animated story explaining complex products, dashboards, or reports with kinetic clarity.",
        deliverables: ["Storyboard & styleframes", "Full HD / 4K master render", "Sound design & licensed SFX"],
        timeline: "2–3 Weeks"
      },
      {
        id: "brand-motion-kit",
        name: "Social Motion & Logo Sting Kit",
        summary: "Snappy vertical/square promo loops, animated charts, and signature logo intros for campaigns.",
        deliverables: ["Multi-aspect exports (16:9, 9:16, 1:1)", "Animated logo reveal", "Lottie / WebM web assets"],
        timeline: "1–2 Weeks"
      }
    ],
    deliverables: [
      "Script & storyboard framing",
      "Styleframes aligned to brand system",
      "Smooth 60fps motion animation",
      "Multi-channel video & web-ready renders"
    ],
    tools: ["After Effects", "Illustrator", "Figma", "Lottie", "Premiere Pro"],
    roles: ["Motion Director", "2D Animator"],
    timelineWeeks: [2, 3],
    complexityScore: 3,
    previewKind: "motion-graphic"
  },
  {
    id: "infographic-report",
    number: "07",
    title: "Infographic & Report",
    category: "Data & AI",
    tagline: "Dense research, annual reports, and policy findings distilled into scannable visual narratives.",
    summary:
      "We transform complex multi-page manuscripts and raw statistics into publication-grade infographics, whitepapers, and executive reports.",
    subPackages: [
      {
        id: "editorial-infographic",
        name: "Editorial & Campaign Infographic",
        summary: "High-density visual explainers for social, press releases, posters, and stakeholder briefings.",
        deliverables: ["Long-form & carousel formats", "Custom vector charts & icons", "High-res print & web files"],
        timeline: "1 Week"
      },
      {
        id: "annual-research-report",
        name: "Annual, ESG & Research Report",
        summary: "Publication-grade multi-page report layouts with structured typographic grids and executive summary spreads.",
        deliverables: ["20–60 page editorial layout", "Interactive linked PDF", "Chart & table style guide"],
        timeline: "2–4 Weeks"
      }
    ],
    deliverables: [
      "Data synthesis & visual hierarchy",
      "Custom charts, maps & diagrams",
      "Print-ready & interactive digital PDF",
      "Social cut-down highlight graphics"
    ],
    tools: ["Figma", "Illustrator", "InDesign", "D3 / Flourish", "Python"],
    roles: ["Information Designer", "Data Editor"],
    timelineWeeks: [1, 3],
    complexityScore: 3,
    previewKind: "infographic-report"
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs-fintech-deck",
    code: "CASE // 01",
    title: "Series A Narrative & Investor Pitch System",
    clientType: "B2B Fintech Platform",
    packageId: "pitch-deck",
    packageTitle: "Pitch Deck",
    category: "Brand & Visual",
    subTag: "Investor Deck",
    outcomeMetric: "$4.2M",
    outcomeLabel: "Round closed in 7 weeks",
    summary: "Rebuilt a 48-slide technical dump into a crisp 18-slide investor story anchored by unit-economics visuals.",
    challenge: "Founders had strong ARR retention but investors struggled to parse the go-to-market moat within a 15-minute partner meeting.",
    solution: "Re-architected the storyline into 4 clear acts with bespoke cohort charts, competitive positioning matrices, and an appendix data room deck.",
    deliverables: ["18-slide Main Pitch Deck", "12-slide Data Appendix", "Editable Figma & PPTX Master"],
    timeline: "10 Days",
    previewKind: "pitch-deck"
  },
  {
    id: "cs-churn-ml",
    code: "CASE // 02",
    title: "Subscription Churn Radar & Scoring Pipeline",
    clientType: "SaaS Commerce Network",
    packageId: "machine-learning",
    packageTitle: "Machine Learning",
    category: "Data & AI",
    subTag: "Predictive Model",
    outcomeMetric: "91.4%",
    outcomeLabel: "AUC-ROC early risk precision",
    summary: "Deployed an automated weekly churn-scoring model that flags at-risk accounts 30 days before renewal.",
    challenge: "Retention teams reacted only after cancellation tickets arrived, leaving zero window for account intervention.",
    solution: "Engineered behavioral usage features, trained gradient-boosted ensembles with SHAP explainability, and pushed daily risk scores into CRM.",
    deliverables: ["XGBoost Scoring Pipeline", "SHAP Driver Breakdown", "Automated Weekly Alert API"],
    timeline: "4 Weeks",
    previewKind: "machine-learning"
  },
  {
    id: "cs-ops-dashboard",
    code: "CASE // 03",
    title: "Multi-Branch Revenue Web & Excel Command Suite",
    clientType: "National Retail Group",
    packageId: "dashboard-data-management",
    packageTitle: "Dashboard & Data Management",
    category: "Data & AI",
    subTag: "Web Dashboard · Dashboard Excel · Data Analyst",
    outcomeMetric: "14 hrs",
    outcomeLabel: "Saved per week on reporting",
    summary: "Unified 22 branch spreadsheets into a live Web Dashboard plus an executive one-click Dashboard Excel workbook.",
    challenge: "Regional analysts spent every Monday manually reconciling CSV exports with frequent formula breaks.",
    solution: "Built a clean SQL/Python ETL layer feeding both a real-time executive Web Dashboard and an automated Power Query Dashboard Excel pack.",
    deliverables: ["Live Web Dashboard", "Automated Dashboard Excel", "Data Analyst Audit & Schema"],
    timeline: "3 Weeks",
    previewKind: "dashboard-data"
  },
  {
    id: "cs-corporate-compro",
    code: "CASE // 04",
    title: "Enterprise Compro & Launch Campaign Collateral",
    clientType: "Industrial Logistics Firm",
    packageId: "brand-consulting",
    packageTitle: "Brand Consulting",
    category: "Brand & Visual",
    subTag: "Compro · Banner · Flyer",
    outcomeMetric: "2.8x",
    outcomeLabel: "Higher tender shortlist rate",
    summary: "Crafted an editorial 24-page Company Profile (Compro) alongside matched exhibition banners and promotional flyers.",
    challenge: "Legacy Word documents and mismatched marketing flyers undercut the firm's credibility in enterprise procurement bids.",
    solution: "Established a unified typographic and grid system applied across a flagship Compro, trade-show banners, and digital/print flyers.",
    deliverables: ["24-Page Corporate Compro", "Event & Digital Banner Kit", "Product Launch Flyer Series"],
    timeline: "2 Weeks",
    previewKind: "brand-consulting"
  },
  {
    id: "cs-web-ecosystem",
    code: "CASE // 05",
    title: "High-Velocity Company, Portofolio & Wedding Web Builds",
    clientType: "Multi-Sector Digital Launches",
    packageId: "web-development",
    packageTitle: "Web Development",
    category: "Digital Product",
    subTag: "Company Web · Portofolio Web · Wedding Web",
    outcomeMetric: "99/100",
    outcomeLabel: "Lighthouse performance score",
    summary: "Engineered bespoke Next.js web platforms ranging from B2B corporate sites to interactive creative portfolios and custom RSVP wedding sites.",
    challenge: "Generic template builders felt slow, cluttered, and failed to reflect each client's distinctive story and mobile audience.",
    solution: "Delivered modular custom-coded Next.js sites with fluid Framer Motion transitions, instant page loads, and tailored interactive modules.",
    deliverables: ["Company Web Architecture", "Interactive Portofolio Web", "Custom RSVP Wedding Web"],
    timeline: "1–3 Weeks",
    previewKind: "web-development"
  },
  {
    id: "cs-annual-motion-report",
    code: "CASE // 06",
    title: "Annual Impact Infographic Report & Kinetic Launch Reel",
    clientType: "Clean Energy Consortium",
    packageId: "infographic-report",
    packageTitle: "Infographic & Report",
    category: "Brand & Visual",
    subTag: "Infographic & Report · Motion Graphic Animation",
    outcomeMetric: "3.6x",
    outcomeLabel: "Stakeholder engagement lift",
    summary: "Paired a 44-page visual annual report with a 60-second Motion Graphic Animation reel for keynote and social rollout.",
    challenge: "Dense regulatory tables went unread by media and board members after annual publication.",
    solution: "Distilled key metrics into editorial infographic spreads and animated the headline data arc into a punchy 60-second kinetic motion piece.",
    deliverables: ["44-Page Visual Annual Report", "12 Social Infographic Cards", "60s Motion Graphic Explainer"],
    timeline: "3 Weeks",
    previewKind: "motion-graphic"
  }
];

export const SYSTEM_LAYERS: SystemLayer[] = [
  {
    id: "signal",
    code: "LAYER 01 // SIGNAL",
    title: "Data & Machine Intelligence",
    subtitle: "Clean pipelines, analytical rigor, predictive clarity.",
    description:
      "Every strong outcome starts with trustworthy signal. We clean raw tables, structure KPI models, build Excel & Web dashboards, and deploy Machine Learning models grounded in real operational constraints.",
    packagesCovered: ["Machine Learning", "Dashboard & Data Management", "Data Analyst"],
    signalScore: 96,
    metrics: [
      { label: "Pipeline Integrity", value: "99.4%" },
      { label: "Decision Latency", value: "-68%" },
      { label: "Model Transparency", value: "SHAP" }
    ]
  },
  {
    id: "narrative",
    code: "LAYER 02 // NARRATIVE",
    title: "Editorial Framing & Proof",
    subtitle: "Structure the argument before designing a single pixel.",
    description:
      "Data fails when audiences have to guess what matters. We distill multi-sheet findings into sharp executive Pitch Decks, Corporate Compro narratives, and publication-grade Infographics & Reports.",
    packagesCovered: ["Pitch Deck", "Infographic & Report", "Compro"],
    signalScore: 94,
    metrics: [
      { label: "Reading Velocity", value: "3.0x" },
      { label: "Slide Clarity", value: "1 Idea/Slide" },
      { label: "Format Parity", value: "Print + Web" }
    ]
  },
  {
    id: "visual",
    code: "LAYER 03 // KINETIC VISUAL",
    title: "Brand Consulting & Motion",
    subtitle: "High-contrast visual authority that moves.",
    description:
      "Consistent brand systems earn instant trust. From sharp Banners and Flyers to executive Compro books and 60fps Motion Graphic Animation, every visual frame carries unmistakable typographic mass.",
    packagesCovered: ["Brand Consulting", "Motion Graphic Animation", "Banner & Flyer"],
    signalScore: 92,
    metrics: [
      { label: "Frame Cadence", value: "60 FPS" },
      { label: "Asset Formats", value: "Multi-Ratio" },
      { label: "Brand Recall", value: "+84%" }
    ]
  },
  {
    id: "product",
    code: "LAYER 04 // DIGITAL PRODUCT",
    title: "Web Engineering & Delivery",
    subtitle: "Production-grade web experiences built for speed.",
    description:
      "We ship real code—not fragile handoffs. Whether it's a flagship Company Web, an editorial Portofolio Web, a bespoke Wedding Web, or a live Web Dashboard, performance and accessibility are built in from day one.",
    packagesCovered: ["Web Development", "Web Dashboard", "Company / Portofolio / Wedding Web"],
    signalScore: 98,
    metrics: [
      { label: "Core Web Vitals", value: "95+ Score" },
      { label: "Responsive QA", value: "All Devices" },
      { label: "Clean Handoff", value: "100% Owned" }
    ]
  }
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    number: "01",
    title: "Discover",
    shortText: "Map the data landscape, business goal, audience, and decision that needs to happen.",
    detail:
      "We audit your raw files, brand assets, or business objectives in a focused discovery sprint—eliminating ambiguity before production begins.",
    outputs: ["Project brief & success KPIs", "Data / content readiness audit", "Scope & milestone roadmap"],
    checkpoint: "Kickoff Alignment Sign-off",
    cadence: "Days 1–3"
  },
  {
    number: "02",
    title: "Frame",
    shortText: "Shape the story, define the right output, and remove noise before production starts.",
    detail:
      "Whether it's a Pitch Deck outline, ML feature blueprint, dashboard wireframe, or Compro grid, we lock the structure and visual direction early.",
    outputs: ["Narrative wireframe or architecture diagram", "Visual styleframe & component tokens", "Approved deliverable matrix"],
    checkpoint: "Structure & Styleframe Review",
    cadence: "Days 4–7"
  },
  {
    number: "03",
    title: "Build",
    shortText: "Design, engineer, model, and iterate with prototypes that can be tested quickly.",
    detail:
      "Our multi-disciplinary squad executes in tight review loops—sharing interactive staging URLs, working Excel/Web dashboards, motion cuts, or validated model metrics.",
    outputs: ["Interactive staging / draft releases", "Structured revision rounds", "Performance & data accuracy QA"],
    checkpoint: "Mid-Sprint Interactive Demo",
    cadence: "Weeks 2–4"
  },
  {
    number: "04",
    title: "Launch",
    shortText: "Ship the final product, support presentation, and refine around real audience response.",
    detail:
      "You receive 100% owned source files, deployed production websites or models, clean documentation, and post-launch tuning so your team can run independently.",
    outputs: ["Production launch / final master files", "Editable source & handoff guide", "Post-launch check-in & support"],
    checkpoint: "Final Delivery & Ownership Transfer",
    cadence: "Launch Week"
  }
];

export const STUDIO_METRICS: { value: number; suffix: string; label: string }[] = [
  { value: 7, suffix: "", label: "Core packages covering Data, AI, Brand, Motion & Web." },
  { value: 16, suffix: "+", label: "Specialized sub-packages tailored to concrete business deliverables." },
  { value: 3, suffix: "x", label: "Faster insight-to-action through a practical storytelling framework." },
  { value: 100, suffix: "%", label: "Custom-framed outputs with full source ownership on handoff." }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-bundle",
    category: "Packages",
    question: "Can we combine multiple packages or sub-packages in one project?",
    answer:
      "Yes — most clients bundle complementary deliverables. For example, combining a Pitch Deck with Motion Graphic Animation for a launch, pairing Dashboard Excel + Web Dashboard + Data Analyst for operations, or bundling Brand Consulting (Compro, Banner, Flyer) with a new Company Web. Use the Interactive Scope Builder above to bundle any mix."
  },
  {
    id: "faq-dashboard",
    category: "Data & AI",
    question: "What is the difference between Web Dashboard, Dashboard Excel, and Data Analyst?",
    answer:
      "Web Dashboard is a custom browser-based interactive application connected to APIs or databases. Dashboard Excel is an automated executive spreadsheet (Power Query, Pivot, slicers, dynamic KPI charts) your team can open offline in Microsoft Excel. Data Analyst focuses on cleaning raw datasets, running exploratory statistical/SQL/Python analysis, and delivering an actionable insight report."
  },
  {
    id: "faq-web",
    category: "Web Development",
    question: "How do Company Web, Portofolio Web, and Wedding Web differ?",
    answer:
      "Company Web is built for businesses and agencies needing service architecture, SEO, and lead capture. Portofolio Web highlights individual or studio case studies with editorial layout and interactive previews. Wedding Web is a bespoke digital invitation experience complete with personalized guest links, RSVP tracking, event rundown, location maps, and photo galleries."
  },
  {
    id: "faq-brand",
    category: "Brand Consulting",
    question: "Do you handle both print-ready and digital formats for Banner, Flyer, and Compro?",
    answer:
      "Absolutely. Every Banner, Flyer, and Compro package ships with both high-resolution CMYK print-ready PDFs (with proper bleed and trim marks) and lightweight RGB digital editions ready for WhatsApp, email, web downloads, and social media."
  },
  {
    id: "faq-timeline",
    category: "Process",
    question: "How fast can we kick off and receive our first draft?",
    answer:
      "We respond within 24 hours of receiving your brief. Focused deliverables like Banner, Flyer, or Pitch Deck typically show initial styleframes within 3–5 business days, while Web Development, Machine Learning, and full Dashboard suites run on transparent weekly milestone sprints."
  },
  {
    id: "faq-ownership",
    category: "Security & Handoff",
    question: "Do we keep full ownership of source files, code, and confidential data?",
    answer:
      "100%. We treat client data under strict confidentiality (NDA-ready) and hand over all editable source assets—Figma files, PowerPoint/Keynote decks, Excel workbooks, Python/ML scripts, After Effects renders, and full Git web repositories."
  }
];

export const TICKER_ITEMS: string[] = [
  "Pitch Deck",
  "Machine Learning",
  "Web Dashboard",
  "Dashboard Excel",
  "Data Analyst",
  "Brand Consulting",
  "Banner",
  "Flyer",
  "Compro",
  "Company Web",
  "Portofolio Web",
  "Wedding Web",
  "Motion Graphic Animation",
  "Infographic & Report"
];
