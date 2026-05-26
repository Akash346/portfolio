export const capabilities = [
  {
    title: "RAG and retrieval systems",
    blurb:
      "Hybrid search over enterprise corpora with chunking, embeddings, BM25, and re ranking. Grounded answers with citations and refusal guardrails.",
    stack: ["Azure AI Search", "Azure OpenAI", "text embedding 3 large"],
  },
  {
    title: "LLM agents and tool use",
    blurb:
      "Multi agent routing, controlled handoffs, tool calling with structured outputs, and Model Context Protocol servers connecting agents to real systems.",
    stack: ["Azure AI Foundry", "MCP", "Tool calling"],
  },
  {
    title: "Automation and workflow pipelines",
    blurb:
      "Production automations that move work between SaaS, Microsoft 365, and LLMs on a schedule or trigger, with logging and human readable outputs.",
    stack: ["Power Automate", "Make.com", "Microsoft Graph"],
  },
  {
    title: "Full stack AI products and applied ML",
    blurb:
      "Next.js front ends, FastAPI workers, Postgres, and Azure infrastructure delivered end to end, with classical ML and computer vision where they fit.",
    stack: ["Next.js", "FastAPI", "Prisma", "Azure"],
  },
];
