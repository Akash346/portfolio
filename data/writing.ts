export type WritingSeed = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  readTime: string;
  status: "draft" | "published";
};

export const writingSeeds: WritingSeed[] = [
  {
    slug: "grounded-rag-on-azure-ai-search",
    title:
      "What I learned building grounded RAG on Azure AI Search",
    summary:
      "Chunking, hybrid retrieval, re ranking, citations, and the latency tuning that cut response time by 30 percent.",
    tags: ["RAG", "Azure AI Search", "Latency"],
    readTime: "8 min",
    status: "draft",
  },
  {
    slug: "no-vector-db-meeting-intelligence",
    title: "Why I skipped a vector database for meeting intelligence",
    summary:
      "How a flat SharePoint list beat a vector index when the access pattern was per person and date range, not semantic similarity.",
    tags: ["Automation", "Architecture", "Cost"],
    readTime: "6 min",
    status: "draft",
  },
  {
    slug: "tamale-extraction-pattern",
    title:
      "Bridging binary enterprise documents to LLM tool calls",
    summary:
      "The TAMALE extraction gateway pattern: streaming PDFs, DOCX, XLSX, and PPTX into structured JSON envelopes safely.",
    tags: ["FastAPI", "Document AI", "Tool use"],
    readTime: "9 min",
    status: "draft",
  },
  {
    slug: "tutors-that-coach",
    title: "Designing AI tutors that coach instead of giving answers",
    summary:
      "Mastery thresholds, grounded sourcing, calculation verification, and jailbreak resistance for a live classroom agent.",
    tags: ["Agents", "Prompt engineering", "Education"],
    readTime: "7 min",
    status: "draft",
  },
  {
    slug: "mcp-servers-for-enterprise-agents",
    title: "Building Model Context Protocol servers for enterprise agents",
    summary:
      "JSON RPC 2.0, STDIO and Streamable HTTP transports, and FastMCP patterns for production agent integrations.",
    tags: ["MCP", "Agents", "Architecture"],
    readTime: "10 min",
    status: "draft",
  },
  {
    slug: "privacy-first-ai-dashboard",
    title:
      "Shipping a privacy first AI analytics dashboard in 72 hours",
    summary:
      "Browser side aggregation, Claude only seeing JSON summaries, and how the build hung together end to end.",
    tags: ["Full stack AI", "Privacy", "Hackathon"],
    readTime: "8 min",
    status: "draft",
  },
];
