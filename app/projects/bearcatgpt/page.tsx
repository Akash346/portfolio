import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject } from "@/data/projects";
import { CaseStudyLayout } from "@/components/case-study/CaseStudyLayout";
import { BearcatGPTArchitecture } from "@/components/case-study/BearcatGPTArchitecture";

const SLUG = "bearcatgpt";

export const metadata: Metadata = {
  title: "BearcatGPT",
  description:
    "Production campus AI assistant serving 46,000 plus students and faculty at University of Cincinnati. RAG, multi agent routing, MCP integrations, and 30 percent lower response latency on Azure AI Foundry.",
};

export default function BearcatGPTCaseStudy() {
  const project = getProject(SLUG);
  if (!project) notFound();

  return (
    <CaseStudyLayout project={project}>
      <h2>One line summary</h2>
      <p>
        BearcatGPT is the production generative AI assistant for the University of Cincinnati, serving 46,000 plus students and faculty across multiple specialized agents grounded in enterprise knowledge.
      </p>

      <h2>Problem</h2>
      <p>
        Students and faculty needed a single, trusted way to ask academic, administrative, and program specific questions and get answers backed by real university documents, not generic LLM output. A general purpose chatbot would have been worse than useful: it would have hallucinated policy, missed the Socratic intent of tutoring, and offered no path to integrate with the actual systems that hold the answers.
      </p>

      <h2>Users</h2>
      <ul>
        <li>Undergraduate and graduate students looking for academic help and program guidance.</li>
        <li>Faculty members who deploy course specific agents for their classes.</li>
        <li>Operations staff who use BearcatGPT to query internal data through tool calls.</li>
        <li>Leadership stakeholders who depend on grounded answers with citations.</li>
      </ul>

      <h2>My role</h2>
      <p>
        AI Engineer on the Digital Technology Solutions team. I work on the agent platform: building and tuning RAG pipelines, designing the multi agent layer and routing, shipping specialized Socratic tutors, and wiring MCP servers and API integrations so agents can reach systems that matter (TAMALE, the meeting intelligence list, and Microsoft Graph).
      </p>

      <h2>Architecture</h2>
      <p>
        The system is organized as four layers: a user layer, an agent layer on Azure AI Foundry, a retrieval layer on Azure AI Search, and a systems layer reached through MCP servers and APIs. Hybrid retrieval combines BM25 keyword search with vector similarity from text embedding 3 large, followed by a re ranking step. Specialized agents share retrieval but apply their own behavior contracts.
      </p>
      <BearcatGPTArchitecture />

      <h2>AI method</h2>
      <p>
        Grounded retrieval first. Every answer is tied back to retrieved chunks, and agents are configured to refuse rather than fabricate when grounding is weak. Three Socratic tutors (Bearcat Study Pal, Bearcat Genius, Bearcat Test Prepper) each enforce their own behavioral guardrails, calculation verification protocols where relevant, and source bound responses. A router agent handles intent classification and controlled handoffs.
      </p>
      <p>
        Tool use is structured. Agents call MCP servers and tool functions with explicit schemas, never raw text dumps. This is what lets the assistant talk to systems like Advent TAMALE, the meeting intelligence SharePoint list, and Microsoft Graph in a way the platform can serialize and audit.
      </p>

      <h2>Hardest technical challenge</h2>
      <p>
        The hardest part was not the model. It was making retrieval precise enough that the agents could safely commit to grounded answers without slowing the experience.
      </p>
      <div className="callout">
        <span className="callout-title">Latency vs precision tradeoff</span>
        Hybrid retrieval, larger contexts, and re ranking improve precision but each step adds latency. The win came from tightening chunking strategy, narrowing the candidate set before re ranking, and tuning the prompt router so easy queries skip expensive paths. Net result: <strong>30 percent reduction in response latency</strong> without losing grounding.
      </div>

      <h2>Results</h2>
      <ul>
        <li>46,000 plus students and faculty have access through the campus AI assistant.</li>
        <li>30 percent reduction in response latency after retrieval and prompt router tuning.</li>
        <li>Multiple Socratic tutoring agents deployed for live courses, including an ACCT3073 Exam Practice Coach.</li>
        <li>MCP servers connect agents to enterprise systems that previously required manual lookup.</li>
      </ul>

      <h2>What I learned</h2>
      <ul>
        <li>Production RAG is mostly retrieval and evaluation work. Prompt tuning is the last 10 percent.</li>
        <li>Behavior contracts beat clever prompting. A Socratic tutor that will not give the final answer holds up better under adversarial use than one that politely tries.</li>
        <li>Structured tool calling is the part that makes agents safe to expose to real enterprise systems. Free form responses to integrations age badly.</li>
        <li>Cost and latency are part of the product. A 4 second answer that cites three documents is more valuable than a 12 second answer that cites ten.</li>
      </ul>

      <h2>Screenshots</h2>
      <div className="callout">
        <span className="callout-title">Sanitized only</span>
        Real screenshots show enterprise data and are not published here. Diagrams are sanitized reconstructions of the production architecture.
      </div>

      <h2>Future improvements</h2>
      <ul>
        <li>Expand MCP coverage so more systems are reachable directly by tool call.</li>
        <li>Add task scoped memory for multi turn workflows like advising and academic planning.</li>
        <li>Continue benchmarking against external study tools as new model deployments come online.</li>
        <li>Tighten evaluation harness for grounding quality and refusal calibration.</li>
      </ul>
    </CaseStudyLayout>
  );
}
