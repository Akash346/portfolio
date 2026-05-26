// TODO confirm contact details with Akash before publishing.
export const profile = {
  name: "Akash Nallagonda",
  title: "AI Engineer",
  location: "Cincinnati, Ohio",
  headline:
    "AI Engineer building production grade RAG systems, LLM agents, automation pipelines, and full stack AI products.",
  subline:
    "I design and ship AI systems that connect language models to real data, real workflows, and real users, across Azure OpenAI, Azure AI Search, Model Context Protocol, FastAPI, Next.js, and cloud infrastructure.",
  summary:
    "I design and ship AI systems that connect language models to real data, real workflows, and real users. My work spans Azure OpenAI, Azure AI Search, Model Context Protocol, automation pipelines, production Python backends, and full stack AI applications.",
  email: "nallagah@mail.uc.edu",
  altEmail: "akashnallagonda35@gmail.com",
  phone: "513 837 1811",
  linkedin: "https://www.linkedin.com/in/akash-nallagonda",
  github: "https://github.com/Akash346",
  resume: "/resume/Akash_Nallagonda_Resume.pdf",
  availability:
    "Open to AI Engineer, Applied AI Engineer, Full Stack AI Engineer, and AI ML roles.",
} as const;

export type Profile = typeof profile;
