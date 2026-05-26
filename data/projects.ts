export type ProjectMetric = { label: string; value: string };

export type ProjectLinks = {
  caseStudy?: string;
  demo?: string;
  github?: string;
  video?: string;
  devpost?: string;
  live?: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category:
    | "RAG and agents"
    | "Automation"
    | "Full stack AI"
    | "Computer vision"
    | "Applied ML"
    | "Evaluation";
  tier: 1 | 2 | 3;
  status: "Production" | "Shipped" | "Hackathon" | "Evaluation" | "Side project";
  year: string;
  role: string;
  stack: string[];
  summary: string;
  metrics: ProjectMetric[];
  links: ProjectLinks;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "bearcatgpt",
    title: "BearcatGPT",
    subtitle: "Campus scale AI assistant and agent platform",
    category: "RAG and agents",
    tier: 1,
    status: "Production",
    year: "2025",
    role: "AI Engineer",
    stack: [
      "Azure AI Foundry",
      "Azure OpenAI",
      "Azure AI Search",
      "RAG",
      "MCP",
      "Multi agent",
    ],
    summary:
      "Production generative AI assistant serving 46,000 plus students and faculty at University of Cincinnati. RAG pipelines on Azure AI Foundry with hybrid retrieval, Socratic tutoring agents, agentic routing, and MCP integrations to external enterprise systems.",
    metrics: [
      { label: "Users", value: "46,000+" },
      { label: "Latency reduction", value: "30%" },
    ],
    links: { caseStudy: "/projects/bearcatgpt", live: "https://bearcatgpt.uc.edu" },
    featured: true,
  },
  {
    slug: "tamale-extraction-gateway",
    title: "TAMALE AI Extraction Gateway",
    subtitle: "Enterprise RMS integration on a $13 per month footprint",
    category: "RAG and agents",
    tier: 1,
    status: "Production",
    year: "2025",
    role: "AI Engineer",
    stack: [
      "FastAPI",
      "Azure App Service",
      "Azure Key Vault",
      "PyMuPDF",
      "python docx",
      "openpyxl",
      "python pptx",
    ],
    summary:
      "Stateless FastAPI middleware that bridges Advent TAMALE and BearcatGPT. In memory bitstream extraction turns binary research attachments (PDF, DOCX, XLSX, PPTX) into structured JSON envelopes for LLM tool calls, hardened with API key auth, Key Vault secrets, SHA256 hashing, and standards compliant error codes.",
    metrics: [
      { label: "Projected annual cost avoidance", value: "~$80,000" },
      { label: "Azure footprint", value: "~$13/mo" },
    ],
    links: { caseStudy: "/projects/tamale-extraction-gateway" },
    featured: true,
  },
  {
    slug: "ai-meeting-intelligence",
    title: "AI Meeting Intelligence Platform",
    subtitle: "Executive use case tracker over Microsoft Teams transcripts",
    category: "Automation",
    tier: 1,
    status: "Production",
    year: "2025",
    role: "AI Engineer",
    stack: [
      "Power Automate",
      "Azure AI Builder",
      "Microsoft Graph",
      "SharePoint Online",
      "BearcatGPT",
    ],
    summary:
      "Five layer enterprise workflow that ingests Teams .vtt transcripts, generates strictly grounded JSON via Azure AI Builder, persists to a flat SharePoint list, and exposes the corpus to BearcatGPT through Microsoft Graph. Deliberately skipped a vector database in favor of a per person and date range access pattern.",
    metrics: [
      { label: "AI initiatives tracked", value: "20+" },
      { label: "Vector DB cost", value: "$0" },
    ],
    links: { caseStudy: "/projects/ai-meeting-intelligence" },
    featured: true,
  },
  {
    slug: "lecturemind",
    title: "LectureMind",
    subtitle: "Full stack generative AI study platform",
    category: "Full stack AI",
    tier: 1,
    status: "Shipped",
    year: "2025",
    role: "Full Stack AI Engineer",
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL (Neon)",
      "Azure OpenAI",
      "Azure AI Search",
      "Azure Speech",
      "Mistral OCR",
      "FastAPI",
      "Azure Container Apps",
      "Vercel",
    ],
    summary:
      "Generative AI learning platform that turns long form lectures into grounded outlines, summaries, flashcards, quizzes, mind maps, and faculty accessibility reports. Multi model orchestration with fast and reasoning paths, separate student and faculty workspaces, and a transient faculty session mode with cleanup on signout.",
    metrics: [
      { label: "Hackathon", value: "Cloudforce No Resume Required" },
      { label: "Models routed", value: "Fast + reasoning" },
    ],
    links: { caseStudy: "/projects/lecturemind" },
    featured: true,
  },
  {
    slug: "braden-gm-scorecard",
    title: "Braden GM Morning Scorecard",
    subtitle: "AI dealership analytics dashboard with privacy by design",
    category: "Full stack AI",
    tier: 2,
    status: "Shipped",
    year: "2025",
    role: "Full Stack AI Engineer",
    stack: ["Next.js", "Vercel", "PapaParse", "Anthropic Claude API", "TypeScript"],
    summary:
      "72 hour take home for Braden Auto Group. Parses ~5,000 dealership sales rows fully in the browser, computes 14 KPIs plus 5 chart cuts, and sends only aggregated JSON to a serverless Claude route to generate a structured findings panel and a morning briefing in dealership voice.",
    metrics: [
      { label: "Rows parsed in browser", value: "~5,000" },
      { label: "Raw rows leaving browser", value: "0" },
    ],
    links: { caseStudy: "/projects/braden-gm-scorecard" },
  },
  {
    slug: "make-sales-automation",
    title: "Make.com Sales Insight Automation",
    subtitle: "No code AI pipeline from Google Sheets to Claude to email",
    category: "Automation",
    tier: 2,
    status: "Shipped",
    year: "2025",
    role: "AI Automation Engineer",
    stack: ["Make.com", "Google Sheets", "Anthropic Claude API", "Email"],
    summary:
      "A no code Make.com scenario that watches new dealership sales rows, sends each row to Claude with a business analyst prompt, and emails a concise insight within seconds. Companion piece to the Braden scorecard.",
    metrics: [
      { label: "Time to insight", value: "Seconds" },
      { label: "Hand off systems", value: "3" },
    ],
    links: { caseStudy: "/projects/make-sales-automation" },
  },
  {
    slug: "secure-sight",
    title: "Secure Sight",
    subtitle: "Real time weapon detection platform",
    category: "Computer vision",
    tier: 2,
    status: "Hackathon",
    year: "2024",
    role: "ML Engineer",
    stack: ["YOLOv11", "AWS S3", "Twilio API", "Python", "OpenCV"],
    summary:
      "Best Security Hack winner at MakeUC 2024. Fine tuned YOLOv11 on a 20,000 image dataset, integrated S3 for timestamped evidence, and used Twilio to push WhatsApp alerts with detection metadata to security personnel. Added a web interface for anonymous community incident reporting.",
    metrics: [
      { label: "Award", value: "Best Security Hack, MakeUC 2024" },
      { label: "Training dataset", value: "20,000 images" },
    ],
    links: {
      caseStudy: "/projects/secure-sight",
      devpost: "https://devpost.com/software/secure-sight",
    },
  },
  {
    slug: "bearcatgpt-operational-agents",
    title: "BearcatGPT Operational Agents",
    subtitle: "Applied prompt engineering at enterprise scale",
    category: "RAG and agents",
    tier: 2,
    status: "Production",
    year: "2025",
    role: "AI Engineer",
    stack: ["Azure AI Foundry", "Prompt engineering", "Pandas", "openpyxl"],
    summary:
      "A grouped case study covering the operational and academic agents beyond the three Socratic tutors: an ACCT3073 Exam Practice Coach with a mastery threshold and jailbreak protection, Huddlemate live interview coaching, an invoice reconciliation agent for Campus Services Inclusive Access, and a utility bills extraction agent.",
    metrics: [
      { label: "Live faculty agents", value: "Multiple" },
      { label: "Theme", value: "Compliance bound prompt design" },
    ],
    links: { caseStudy: "/projects/bearcatgpt-operational-agents" },
  },
  {
    slug: "ai-platform-evaluation",
    title: "AI Platform Evaluation and Benchmarking",
    subtitle: "Vendor scoring and model benchmarking for senior leadership",
    category: "Evaluation",
    tier: 2,
    status: "Evaluation",
    year: "2025",
    role: "AI Engineer",
    stack: ["Evaluation frameworks", "Total cost of ownership", "Security and accessibility"],
    summary:
      "Structured comparison of Open WebUI and nebulaONE across functionality, security, accessibility, and total cost of ownership, scored and delivered as a leadership report. Includes a multi model benchmarking workbook and a Socratic agent test suite.",
    metrics: [
      { label: "Audience", value: "DTS senior leadership" },
      { label: "Outputs", value: "Report + workbook + test suite" },
    ],
    links: { caseStudy: "/projects/ai-platform-evaluation" },
  },
  {
    slug: "invoice-gl-agent",
    title: "Invoice and GL Data Processing Agent",
    subtitle: "Excel in, Excel out reconciliation for Inclusive Access",
    category: "Applied ML",
    tier: 3,
    status: "Production",
    year: "2025",
    role: "AI Engineer",
    stack: ["Pandas", "openpyxl", "Python"],
    summary:
      "Merges multi tab invoice and general ledger files, derives course and key fields, applies store mapping rules, and produces summary tabs. Validation checkpoints and row count and sum totals are printed so the model self catches data loss.",
    metrics: [],
    links: {},
  },
  {
    slug: "churn-prediction",
    title: "Customer Churn Prediction Model",
    subtitle: "Logistic regression on Telco Customer Churn",
    category: "Applied ML",
    tier: 3,
    status: "Side project",
    year: "2024",
    role: "ML Engineer",
    stack: ["Python", "scikit learn", "Pandas"],
    summary:
      "Feature engineering, class balancing, outlier handling, and a full evaluation suite including confusion matrix, ROC curve, and feature importance.",
    metrics: [],
    links: {},
  },
  {
    slug: "horse-racing-analytics",
    title: "Horse Racing Analytics",
    subtitle: "Ensemble modeling with Kelly Criterion bet sizing",
    category: "Applied ML",
    tier: 3,
    status: "Side project",
    year: "2024",
    role: "Quantitative modeling",
    stack: ["Python", "Pandas", "Multinomial logit"],
    summary:
      "Benter style multinomial logit, weighted power score, and Bolton Chapman value filter with Kelly Criterion bet sizing. Analytical, personal interest work.",
    metrics: [],
    links: {},
  },
  {
    slug: "mcp-server-exploration",
    title: "MCP Server Exploration",
    subtitle: "Hands on Model Context Protocol prototyping",
    category: "RAG and agents",
    tier: 3,
    status: "Side project",
    year: "2025",
    role: "AI Engineer",
    stack: ["Model Context Protocol", "JSON RPC 2.0", "FastMCP", "STDIO", "Streamable HTTP"],
    summary:
      "Lab work building MCP servers across STDIO and Streamable HTTP transports, using FastMCP patterns to connect AI agents to external data and tools.",
    metrics: [],
    links: {},
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const tier2Projects = projects.filter((p) => p.tier === 2);
export const tier3Projects = projects.filter((p) => p.tier === 3);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
