/**
 * Everything the site says lives here. Edit this file to update the portfolio.
 *
 * Your photo: put an image in /public (e.g. public/jainee.jpg) and set
 * `photo: "jainee.jpg"` below. Leave it empty to show the placeholder frame.
 */

export const profile = {
  name: "Jainee Patel",
  firstName: "Jainee",
  lastName: "Patel",
  photo: "",
  location: "Gandhinagar, Gujarat",
  email: "jaineepatel092005@gmail.com",
  linkedin: "https://www.linkedin.com/in/jainee-patel-77b445323",
  github: "https://github.com/Jainee0911",
  /** Rotates after "I build" in the hero. */
  roles: ["machine learning models", "fraud detectors", "forecasting systems", "model-serving APIs"],
  intro:
    "I'm a B.Tech ICT student at PDEU focused on machine learning. I train models on messy, real-world data and serve them as fast, reliable APIs.",
  lookingFor:
    "I'm looking for a machine learning or software engineering internship where models have to hold up in production.",
}

export const education = {
  degree: "B.Tech in Information and Communication Technology",
  school: "Pandit Deendayal Energy University",
  place: "Gandhinagar, Gujarat",
  years: "2024 to 2028",
  cgpa: 9.35,
}

export type Project = {
  slug: string
  title: string
  tagline: string
  date: string
  kind: "Solo" | "Team"
  event?: string
  stack: string[]
  points: string[]
  metrics?: { label: string; value: number; decimals?: number }[]
  repo?: string
  tone: "carnation" | "butter" | "lilac" | "paper"
}

// Newest first.
export const projects: Project[] = [
  {
    slug: "fraud",
    title: "Credit Card Fraud Detection",
    tagline: "A fraud model that scores each card payment in real time: approve, review or block.",
    date: "Nov 2026",
    kind: "Solo",
    stack: ["Python", "scikit-learn", "LightGBM", "FastAPI", "pytest"],
    points: [
      "Trained on the ULB dataset: 284,807 transactions where only 0.17% are fraud, with a chronological train, validation and test split to mimic production.",
      "Benchmarked class-weighted logistic regression against LightGBM with class weighting and with SMOTE. The logistic model generalized best.",
      "Serves scores through a validated FastAPI endpoint that blends model predictions with rule-based checks, covered by pytest.",
    ],
    metrics: [
      { label: "PR-AUC", value: 0.75, decimals: 2 },
      { label: "ROC-AUC", value: 0.98, decimals: 2 },
      { label: "F1", value: 0.77, decimals: 2 },
    ],
    tone: "carnation",
  },
  {
    slug: "satquery",
    title: "SatQuery AI",
    tagline: "Vision-language models that answer plain-language questions about satellite images.",
    date: "Aug 2026",
    kind: "Team",
    event: "Smart India Hackathon 2026",
    stack: ["Python", "PyTorch", "FastAPI", "React"],
    points: [
      "Covers three vision tasks: image captioning, visual question answering and change detection.",
      "I worked on the model-serving layer: a FastAPI backend that routes each question to the right task-specific model.",
      "Every answer comes back with the model's confidence score.",
    ],
    repo: "https://github.com/divyptl/SIH-2026",
    tone: "lilac",
  },
  {
    slug: "aqi",
    title: "AQI Monitoring & Forecasting",
    tagline: "A LightGBM model that forecasts air quality, fed by live sensor readings.",
    date: "Jul 2026",
    kind: "Team",
    event: "ET AI Hackathon 2026",
    stack: ["LightGBM", "FastAPI", "WebSockets", "React"],
    points: [
      "A LightGBM model forecasts upcoming AQI levels from historical pollution data.",
      "I designed the FastAPI endpoints that serve the model's predictions alongside live readings.",
      "Live readings stream to a React dashboard over WebSockets.",
    ],
    repo: "https://github.com/prayag17/ET_AI_Hackathon_2026",
    tone: "butter",
  },
  {
    slug: "meditrack",
    title: "MediTrack",
    tagline: "A desktop app that runs a pharmacy's stock, billing and records.",
    date: "Dec 2025",
    kind: "Solo",
    stack: ["Python", "Flet", "SQLite"],
    points: [
      "Cross-platform desktop app for inventory, billing and customer records on a 5-table normalized SQLite schema.",
      "GST-aware billing with printable invoices, plus prescription history lookup for quick reorders.",
      "Configurable low-stock and near-expiry alerts across the medicine catalogue.",
    ],
    tone: "paper",
  },
]

export const experience = {
  role: "Business Development Specialist Intern",
  org: "Younity.in",
  dates: "8 to 22 December 2024",
  points: [
    "Generated ₹6,790 in revenue during the two-week internship.",
    "Recognized for leadership, communication and social entrepreneurship, and recommended by the founder.",
  ],
}

export type Certificate = {
  slug: string
  title: string
  detail: string
  issuer: string
  date: string
  /** Original PDF, when there is one. */
  pdf?: boolean
  award?: boolean
  orientation: "landscape" | "portrait"
}

/** Files live in public/certificates/<slug>.webp (+ -thumb.webp, + .pdf). */
export const certificates: Certificate[] = [
  {
    slug: "ai-training",
    title: "Artificial Intelligence training",
    detail: "Certificate of training completion, 8 October to 8 November 2024.",
    issuer: "Acmegrade with Mood Indigo, IIT Bombay",
    date: "Nov 2024",
    orientation: "landscape",
  },
  {
    slug: "younity-excellence",
    title: "Certificate of Excellence",
    detail: "For outstanding performance as a Business Development Specialist intern, generating ₹6,790 in revenue.",
    issuer: "Younity.in",
    date: "Jan 2025",
    pdf: true,
    award: true,
    orientation: "portrait",
  },
  {
    slug: "younity-pro-active-personnel",
    title: "Pro-Active Personnel",
    detail: "Certificate of appreciation for best leadership.",
    issuer: "Younity.in",
    date: "Dec 2024",
    pdf: true,
    award: true,
    orientation: "landscape",
  },
  {
    slug: "younity-best-award",
    title: "Best Award, Social Entrepreneurship",
    detail: "Certificate of achievement in social entrepreneurship.",
    issuer: "Younity.in",
    date: "Dec 2024",
    pdf: true,
    award: true,
    orientation: "portrait",
  },
  {
    slug: "younity-fast-starter",
    title: "Fast Starter: Top Communicator",
    detail: "Recognized as the top communicator for commitment to development and education.",
    issuer: "Younity.in",
    date: "Dec 2024",
    award: true,
    orientation: "landscape",
  },
  {
    slug: "younity-internship-completion",
    title: "Internship completion",
    detail: "14-day internship as a Business Development Specialist intern.",
    issuer: "Younity.in",
    date: "Dec 2024",
    pdf: true,
    orientation: "landscape",
  },
  {
    slug: "younity-recommendation-letter",
    title: "Letter of recommendation",
    detail: "A letter of recommendation from the founder and CEO of Younity.in.",
    issuer: "Younity.in",
    date: "Jan 2025",
    pdf: true,
    orientation: "portrait",
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: "Machine learning", items: ["PyTorch", "scikit-learn", "LightGBM"] },
  { group: "ML in practice", items: ["Imbalanced data", "SMOTE", "Forecasting", "Vision-language models", "PR-AUC & ROC-AUC"] },
  { group: "Languages", items: ["Python", "SQL", "Java", "C", "JavaScript"] },
  { group: "Serving models", items: ["FastAPI", "REST APIs", "WebSockets"] },
  { group: "Databases", items: ["MySQL", "SQLite"] },
  { group: "Frontend", items: ["React"] },
  { group: "Tools", items: ["Git", "GitHub", "Linux", "pytest"] },
  { group: "Concepts", items: ["OOP", "Data structures & algorithms", "DBMS", "Unit testing"] },
]

/** Off the keyboard: life outside code. */
export const offKeyboard = {
  club: {
    name: "Sorisso",
    long: "Photography Club, PDEU",
    role: "Event Management Head",
    summary:
      "I head event management for the club: planning and running photoshoots, exhibitions and campus photography events, and coordinating teams of 10+ members.",
  },
  dance: {
    name: "Bharatanatyam",
    years: 7,
    summary: "I've completed seven full years of training in Bharatanatyam, the Indian classical dance form.",
  },
  badminton: {
    name: "Badminton",
    level: "State level",
    summary: "I've played badminton at the state level.",
  },
}
