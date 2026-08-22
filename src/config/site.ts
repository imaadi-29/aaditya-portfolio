import portrait from "@/assets/aaditya-portrait.png.asset.json";
import liCover from "@/assets/01-cover-hero.png.asset.json";
import liMetrics from "@/assets/07-success-metrics.png.asset.json";
import liWireframes from "@/assets/08-wireframes-showcase.png.asset.json";
import tbHero from "@/assets/tokenbrake-01-hero-dashboard.png.asset.json";
import tbMetrics from "@/assets/tokenbrake-02-metrics-detail.png.asset.json";
import tbShield from "@/assets/tokenbrake-03-shield-comparison.png.asset.json";
import kairoToday from "@/assets/Kairo-01-Today-Digest.png.asset.json";
import kairoCapture from "@/assets/Kairo-02-Capture-ShareSheet.png.asset.json";
import kairoConfirm from "@/assets/Kairo-03-Confirm-Extracted-Item.png.asset.json";
import kairoTimeline from "@/assets/Kairo-04-Timeline.png.asset.json";
import kairoSpread from "@/assets/Kairo-Portfolio-Spread.png.asset.json";
import siemensLogo from "@/assets/siemens-logo.png.asset.json";
import tantrafiestaLogo from "@/assets/tantrafiesta-logo.png.asset.json";
import abhivyaktiLogo from "@/assets/abhivyakti-logo.png.asset.json";

export type ProjectAssets = {
  logo: string;
  heroImage: string;
  thumbnails: string[];
  screenshots: string[];
  diagrams: string[];
  gallery: string[];
};

const emptyAssets = (): ProjectAssets => ({
  logo: "",
  heroImage: "",
  thumbnails: [],
  screenshots: [],
  diagrams: [],
  gallery: [],
});

export type StorySection = {
  label: string;
  title: string;
  body?: string;
  points?: string[];
  note?: string;
};

export type Project = {
  slug: string;
  number: string;
  category: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  brief: string;
  status: string;
  cta: string;
  summary: string;
  links: { label: string; href: string }[];
  stack?: string[];
  story: StorySection[];
  galleryLayout?: "wide" | "mobile";
  assets: ProjectAssets;
};

export const projects: Project[] = [
  {
    slug: "tokenbrake",
    number: "01",
    category: "AI Infrastructure / Product Engineering",
    title: "TokenBrake",
    shortTitle: "TokenBrake",
    subtitle: "Real-Time LLM Loop Containment Middleware",
    brief:
      "Real-time middleware designed to detect and contain runaway LLM loops before excessive token and API costs occur.",
    status: "Built / Open Source",
    cta: "View project",
    summary:
      "A middleware layer designed to detect and contain runaway LLM API loops and protect infrastructure budgets, built with a hybrid local-memory and Redis-backed distributed architecture.",
    links: [{ label: "View on GitHub", href: "https://github.com/imaadi-29/TokenBrake" }],
    stack: [
      "Node.js",
      "Express.js",
      "Redis",
      "ioredis",
      "JavaScript",
      "Distributed request tracking",
      "Sliding Window Log / ZSET",
    ],
    story: [
      {
        label: "01 — Problem",
        title: "Runaway agent loops outrun billing alerts",
        body: "Recursive or runaway LLM agent loops can generate excessive API and token costs long before traditional monitoring, quotas or billing alerts react. By the time a spend alert fires, the cost has already been incurred.",
      },
      {
        label: "02 — Architecture",
        title: "Hybrid local memory with distributed enforcement",
        points: [
          "Express.js middleware that sits in front of LLM API calls",
          "Sliding Window Log evaluation using Redis sorted sets (ZSET)",
          "Redis-backed distributed protection across multiple instances",
          "Multi-tenant request isolation so one tenant cannot exhaust another",
          "Graceful local-memory fallback when Redis is unavailable",
        ],
      },
      {
        label: "03 — Implementation",
        title: "Containment as a product decision, not just a rate limiter",
        points: [
          "Real-time anomaly containment on repeated, near-identical request patterns",
          "Operational alerting hooks so teams see containment events as they happen",
          "Configurable windows and thresholds per tenant and per route",
          "Explicit reliability trade-off: availability preserved via local fallback",
        ],
      },
      {
        label: "04 — Validation",
        title: "Benchmarked, not marketed",
        body: "Performance figures in the repository are benchmarks and design targets measured in a controlled environment. They are reported as benchmarks — not as production business outcomes or customer savings.",
        note: "Benchmark / target — not a production metric.",
      },
      {
        label: "05 — Result",
        title: "Open-source middleware with a product point of view",
        body: "TokenBrake demonstrates how an infrastructure problem becomes a product problem: who is protected, what fails open, what fails closed, and how an operator learns that containment happened.",
      },
    ],
    assets: {
      ...emptyAssets(),
      heroImage: tbHero.url,
      gallery: [tbHero.url, tbMetrics.url, tbShield.url],
    },
  },
  {
    slug: "linkedin-jobs",
    number: "02",
    category: "Product Management / UX Case Study",
    title: "Reimagining LinkedIn Jobs for Student Internship Application Management",
    shortTitle: "Reimagining LinkedIn Jobs",
    subtitle: "Product Case Study",
    brief:
      "A product case study focused on improving internship application management for students.",
    status: "Product Case Study",
    cta: "View case study",
    summary:
      "An independent product case study analysing the student internship hiring journey and defining an MVP for application management inside an existing jobs product.",
    links: [
      {
        label: "View full case study",
        href: "https://wide-exoplanet-c11.notion.site/Reimagining-LinkedIn-Jobs-for-Student-Internship-Application-Management-384e6a977bf88062999de4bed3fae995",
      },
      {
        label: "View live case study site",
        href: "https://silly-flan-0d4322.netlify.app",
      },
    ],
    story: [
      {
        label: "01 — Problem",
        title: "Students lose track of their own applications",
        body: "Students applying to internships at volume manage their pipeline across spreadsheets, inboxes and memory. The jobs product helps them apply, but not manage what happens after applying.",
      },
      {
        label: "02 — Research",
        title: "Journey mapping the student hiring path",
        points: [
          "Mapped the end-to-end student internship journey, from discovery to outcome",
          "Identified pain points at each stage of the application lifecycle",
          "Analysed the existing product surface and where it drops the user",
        ],
      },
      {
        label: "03 — Insights",
        title: "The gap is post-application, not pre-application",
        body: "Discovery and applying are well served. The unsupported moment is everything after submit — status ambiguity, follow-up timing and portfolio-level visibility across many applications.",
      },
      {
        label: "04 — Prioritization",
        title: "Feature prioritization against student value",
        points: [
          "Scored candidate features by user impact and implementation effort",
          "Cut features that duplicated existing surfaces",
          "Kept scope inside the existing product's mental model",
        ],
      },
      {
        label: "05 — MVP",
        title: "A focused application-management MVP",
        body: "The MVP defines a management layer for submitted applications, with clear status, reminders and a single view of the student's active pipeline.",
      },
      {
        label: "06 — Design",
        title: "Low-fidelity wireframes",
        body: "Low-fidelity Figma wireframes were used to test the structure of the flow before any visual design work.",
        note: "Case-study wireframes — not a shipped LinkedIn feature.",
      },
      {
        label: "07 — Metrics",
        title: "North Star Metric and supporting KPIs",
        body: "A North Star Metric and a supporting KPI set were defined to measure whether the management layer actually reduces student drop-off. Full detail lives in the case study.",
      },
    ],
    assets: {
      ...emptyAssets(),
      heroImage: liCover.url,
      gallery: [liCover.url, liWireframes.url, liMetrics.url],
    },
  },
  {
    slug: "kairo",
    number: "03",
    category: "AI Product / Product Strategy",
    title: "Kairo",
    shortTitle: "Kairo",
    subtitle: "AI Personal Life Organizer",
    brief:
      "AI personal life organizer designed to turn scattered life-admin information into prioritized actions.",
    status: "Product Strategy / Prototype in Progress",
    cta: "Prototype in progress",
    summary:
      "Kairo is an AI personal life organizer designed to turn scattered life-admin inputs such as emails, screenshots and messages into prioritized actions, reminders and next-best actions. The product strategy is complete; the prototype is in progress.",
    links: [],
    story: [
      {
        label: "01 — Problem",
        title: "Life admin lives everywhere and nowhere",
        body: "Renewals, deadlines, bills and commitments arrive as unstructured information across email, screenshots and messages. Nothing turns that noise into a prioritized set of actions.",
      },
      {
        label: "02 — Target user",
        title: "Time-poor working professionals",
        body: "Professionals managing career and household administration across multiple tools, who will not maintain a manual system and will not connect a bank account.",
      },
      {
        label: "03 — Pain points",
        title: "Where the current behaviour breaks",
        points: [
          "Information is captured in the wrong place and never revisited",
          "Deadlines and renewals are discovered late",
          "Existing tools demand manual entry to stay useful",
        ],
      },
      {
        label: "04 — Research / validation plan",
        title: "How the concept will be tested",
        body: "A validation plan defines the interviews, concept tests and behavioural signals required before committing to build beyond the prototype.",
        note: "Planned validation — not yet executed.",
      },
      {
        label: "05 — Persona",
        title: "A single primary persona",
        body: "The strategy is written against one primary persona so scope decisions stay honest rather than serving an imagined general audience.",
      },
      {
        label: "06 — Competitive landscape",
        title: "Task managers, inboxes and finance apps",
        body: "Adjacent tools either require manual entry, require bank access, or stop at storage. None convert unstructured personal information into proactive next actions.",
      },
      {
        label: "07 — Product wedge",
        title: "Unstructured in, prioritized action out",
        body: "The wedge is turning unstructured information into prioritized, proactive actions without requiring bank access or extensive manual entry.",
      },
      {
        label: "08 — RICE prioritization",
        title: "Scope decided by RICE",
        body: "Candidate features were scored with RICE to separate the V1 wedge from everything that can wait.",
      },
      {
        label: "09 — MVP scope",
        title: "What V1 actually contains",
        points: [
          "Unified Capture Inbox",
          "AI parsing of dates, amounts and entities",
          "Renewal and deadline tracking",
          "Daily next-best-action digest",
          "Core calendar / task view",
          "Gmail and Google Calendar integration",
          "Manual correction of AI-created items",
        ],
      },
      {
        label: "10 — Product requirements",
        title: "Requirements written for build",
        body: "Each MVP surface is specified with its inputs, states, failure behaviour and the human confirmation step required before an AI-created item becomes real.",
      },
      {
        label: "11 — Interaction design",
        title: "Confidence-gated actions",
        body: "High-confidence extractions become suggested actions; uncertain outputs require explicit human confirmation, with the AI's reasoning shown inline.",
      },
      {
        label: "12 — North Star + KPIs",
        title: "Weekly Trusted Actions per Active User (WTA)",
        body: "WTA measures the only thing that matters early: how often the user actually trusts and acts on what Kairo surfaces. Supporting KPIs track capture volume, extraction accuracy and correction rate.",
      },
      {
        label: "13 — AI strategy",
        title: "AI suggests; humans confirm",
        body: "AI never silently commits an action. Extraction is transparent, correctable and gated by confidence, with a privacy-conscious V1 architecture that limits what leaves the user's account.",
      },
      {
        label: "14 — GTM",
        title: "Go-to-market direction",
        body: "Early distribution is planned around the specific life-admin moments that create the strongest pull, rather than a broad productivity positioning.",
      },
      {
        label: "15 — Roadmap",
        title: "From wedge to system",
        body: "The roadmap sequences the capture wedge first, then broadens integrations and proactive intelligence once trust is demonstrated by WTA.",
      },
      {
        label: "16 — Risks + mitigation",
        title: "Trust, accuracy and privacy",
        points: [
          "Extraction errors erode trust — mitigated by confidence gating and easy correction",
          "Privacy concerns limit connection — mitigated by a narrow V1 permission scope",
          "Low engagement — mitigated by the daily digest as the habit surface",
        ],
      },
      {
        label: "17 — Current status",
        title: "Product strategy complete, prototype in progress",
        body: "Kairo is a product concept. There is no launch, no production deployment and no user metrics.",
        note: "Product concept — prototype in progress.",
      },
    ],
    galleryLayout: "mobile",
    assets: {
      ...emptyAssets(),
      heroImage: kairoSpread.url,
      gallery: [
        kairoToday.url,
        kairoCapture.url,
        kairoConfirm.url,
        kairoTimeline.url,
      ],
    },
  },
];

export const technicalProject = {
  slug: "risc-v",
  number: "04",
  category: "Technical Project",
  title: "RISC-V Single-Cycle Processor",
  subtitle: "32-bit RISC-V Processor · Verilog · RTL Design",
  description:
    "A 32-bit single-cycle RISC-V processor developed in Verilog with full RV32I instruction support and 15+ integrated datapath components, including the ALU, register file, PC logic and multiplexers.",
  points: [
    "Integrated and validated the complete RV32I instruction set with a 100% testbench pass rate.",
    "Executed 30+ structured testbenches covering instruction flow, control-signal timing, ALU operations and single-cycle processor behavior.",
    "Designed and verified modular RTL components to ensure stable and deterministic processor operation.",
  ],
  stack: ["Verilog", "RTL", "RV32I", "Digital Design", "ModelSim", "Vivado"],
  status: "Technical Project",
  projectUrl: "",
  assets: emptyAssets(),
};

export const siteConfig = {
  personal: {
    name: "Aaditya Dabhadkar",
    initials: "AD",
    email: "aaditya.dabhadkar2955@gmail.com",
    phone: "+91 94239 36406",
    phoneHref: "tel:+919423936406",
    location: "India",
    role: "Product-focused AI / Product Builder",
    photo: portrait.url,
    tagline: "Product thinking with a technical edge.",
    positioning: "Product Management × AI × Strategy × Technology",
    intro:
      "I turn ambiguous user problems into simple, measurable product experiences.",
  },
  education: {
    degree: "B.Tech in Electronics and Communication Engineering",
    shortDegree: "B.Tech ECE",
    institute: "Indian Institute of Information Technology, Nagpur",
    shortInstitute: "IIIT Nagpur",
    duration: "2023–2027",
    cgpa: "7.09",
  },
  social: {
    linkedin: "https://www.linkedin.com/in/aaditya-dabhadkar-a80a15289",
    github: "https://github.com/imaadi-29/",
    resume: "",
  },
  thinking: [
    {
      number: "01",
      title: "Discover",
      body: "Understand users, explore problems and uncover opportunities.",
    },
    {
      number: "02",
      title: "Define",
      body: "Frame the right problem, prioritize and define clear goals.",
    },
    {
      number: "03",
      title: "Build",
      body: "Design solutions, define MVPs and ship to learn.",
    },
    {
      number: "04",
      title: "Measure",
      body: "Track metrics, validate assumptions and iterate.",
    },
  ],
  impact: [
    { value: 50000, suffix: "+", label: "Daily production records analysed at Siemens" },
    { value: 15, suffix: "+", label: "Product enhancements recommended" },
    { value: 31, suffix: "+", label: "Events promoted through Tantrafiesta" },
    { value: 15000, suffix: "+", label: "Participants across Tantrafiesta events" },
    { value: 50000, suffix: "+", label: "Digital impressions generated" },
  ],
  experience: [
    {
      org: "Siemens Ltd.",
      role: "Summer Intern",
      logo: siemensLogo.url,
      meta: "Manufacturing Equipment Center Department · Chh. Sambhajinagar",
      period: "June 2025 – July 2025",
      framing: "Industrial product / AI-enabled systems experience",
      points: [
        "Supported the rollout and testing of an AI-enabled Keyence IV3 vision sensing setup.",
        "Worked across machine vision and industrial inspection workflows.",
        "Studied 50,000+ daily production records to derive machine downtime and breakdown time.",
        "Surfaced 10+ functional defects during structured testing cycles.",
        "Proposed 15+ UI, cosmetic and product improvements.",
      ],
    },
    {
      org: "Abhivyakti 2026 — IIIT Nagpur",
      role: "Marketing Co-Head",
      logo: abhivyaktiLogo.url,
      meta: "Cultural festival · 25+ events",
      period: "Nov 2025 – March 2026",
      framing: "Growth · user acquisition · campaign strategy · cross-functional execution",
      points: [
        "Directed growth and outreach initiatives that widened inter-college participation.",
        "Built engagement campaigns and content pipelines around the festival calendar.",
        "Partnered with design, operations and event teams to keep execution aligned.",
        "Backed delivery of 25+ cultural events across the festival.",
      ],
    },
    {
      org: "Tantrafiesta 2025 — IIIT Nagpur",
      role: "Marketing Senior Coordinator",
      logo: tantrafiestaLogo.url,
      meta: "31+ events · 15,000+ participants · 50,000+ impressions",
      period: "Aug 2025 – Oct 2025",
      framing: "Multi-channel promotion and digital outreach",
      points: [
        "Led multi-channel promotion spanning 31+ events.",
        "Drove registrations and turnout from 15,000+ participants.",
        "Generated 50,000+ digital impressions through campaign execution.",
        "Coordinated with design, technical and operations teams throughout the fest.",
      ],
    },
  ],
  achievements: [
    { title: "Top 500 Teams", detail: "eYantra Robotics Competition", org: "IIT Bombay" },
    { title: "Top 5 Finalist", detail: "Trail Tracer Line Follower Competition", org: "IIIT Nagpur" },
    { title: "4th Place", detail: "Build the Brand Competition", org: "IIT Roorkee" },
    { title: "Runner-Up", detail: "Nukkad Natak Competition", org: "IIIT Nagpur" },
  ],
  skills: {
    product: [
      "Product Testing",
      "User Journey Mapping",
      "User Research",
      "Feature Prioritization",
      "North Star Metrics",
      "Wireframing",
      "Product Documentation / PRDs",
      "Competitive Analysis",
    ],
    analytics: ["SQL", "Excel", "Google Sheets", "KPI Tracking", "Data Analysis"],
    tools: ["Figma", "Notion", "Excel", "Jira", "Lovable"],
    ai: [
      "Gemini",
      "Claude",
      "ChatGPT",
      "Prompt Engineering",
      "AI-assisted Product Research",
    ],
    technical: technicalProject.stack,
    strengths: [
      "Analytical thinking",
      "Structured problem solving",
      "Stakeholder management",
      "Execution",
      "Product testing",
      "User research",
      "Product documentation",
      "AI-assisted research",
    ],
  },
  gallery: [] as { src: string; caption: string; label?: string }[],
};

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
