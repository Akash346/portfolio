export type SkillGroup = {
  key: string;
  title: string;
  blurb: string;
  items: string[];
  exploring?: boolean;
};

export const skillGroups: SkillGroup[] = [
  {
    key: "ai",
    title: "AI and LLM systems",
    blurb:
      "Production retrieval, agents, grounding, and prompt design across Azure AI and frontier models.",
    items: [
      "Azure OpenAI",
      "Azure AI Foundry",
      "Azure AI Search (Cognitive Search)",
      "RAG pipelines",
      "Vector embeddings (text embedding 3 large)",
      "BM25 hybrid retrieval",
      "Chunking and relevance re ranking",
      "Multi agent systems and agentic routing",
      "Prompt engineering",
      "Tool calling and structured outputs",
      "Model Context Protocol (MCP) servers",
      "Grounding and refusal guardrails",
      "Anthropic Claude API",
      "Mistral OCR",
      "Azure Speech (ASR)",
    ],
  },
  {
    key: "automation",
    title: "Orchestration and automation",
    blurb:
      "No code and low code pipelines that move real work between systems on a schedule or trigger.",
    items: [
      "Power Automate",
      "Azure AI Builder",
      "Microsoft Copilot Studio",
      "Make.com",
      "Microsoft Graph API",
      "Twilio API",
    ],
  },
  {
    key: "backend",
    title: "Backend engineering",
    blurb:
      "Python and Node services that put guardrails, auth, and clean contracts in front of models and tools.",
    items: [
      "FastAPI",
      "Pydantic",
      "REST APIs",
      "Async I/O",
      "Node.js",
      "Prisma",
      "Microservices",
    ],
  },
  {
    key: "frontend",
    title: "Frontend engineering",
    blurb:
      "Type safe, accessible, recruiter ready interfaces for AI products and dashboards.",
    items: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Responsive UI",
    ],
  },
  {
    key: "data",
    title: "Data and ML",
    blurb:
      "Classical ML, computer vision, and document extraction work that supports the AI stack.",
    items: [
      "Pandas",
      "NumPy",
      "scikit learn",
      "XGBoost",
      "TensorFlow",
      "YOLO (v8, v11)",
      "OpenCV",
      "PyMuPDF / pypdf",
      "python docx",
      "openpyxl",
      "python pptx",
      "PapaParse",
      "Feature engineering and model evaluation",
    ],
  },
  {
    key: "cloud",
    title: "Cloud and DevOps",
    blurb:
      "Azure first, with AWS and Vercel for shipping, plus the boring parts that keep things alive in production.",
    items: [
      "Azure App Service",
      "Azure Container Apps",
      "Azure Functions",
      "Azure Blob Storage",
      "Azure Key Vault",
      "Application Insights / Azure Monitor",
      "Microsoft Graph API",
      "SharePoint Online",
      "AWS (EC2, S3, Lambda, SageMaker)",
      "Vercel",
      "Docker",
      "Kubernetes",
      "GitHub Actions and CI/CD",
      "Terraform",
    ],
  },
  {
    key: "dataeng",
    title: "Data engineering",
    blurb: "Pipelines that move and shape data before models ever see it.",
    items: [
      "Apache Spark",
      "Kafka",
      "Airflow",
      "Snowflake",
      "Databricks",
      "Azure Data Factory",
      "ETL pipelines",
      "PostgreSQL (Neon)",
    ],
  },
  {
    key: "practices",
    title: "Practices",
    blurb:
      "How I work day to day, plus the responsible AI guardrails that ship with every product.",
    items: [
      "Agile and Scrum",
      "Jira",
      "Git",
      "Responsible AI (PII redaction, bias audits, content safety, grounded citations)",
      "Prompt QA and benchmarking",
    ],
  },
  {
    key: "exploring",
    title: "Currently exploring",
    blurb:
      "Frameworks I am actively learning and prototyping with, but have not yet shipped in production.",
    items: ["LangChain", "LangGraph", "Semantic Kernel", "FastMCP"],
    exploring: true,
  },
];
