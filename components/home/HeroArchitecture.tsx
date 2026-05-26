export function HeroArchitecture() {
  return (
    <div className="relative rounded-2xl border border-border bg-surface/60 p-5 shadow-2xl shadow-black/30 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-border/60 pb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent-warm/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-success/80" />
        <span className="ml-2 font-mono text-[11px] text-text-muted">
          architecture / production rag
        </span>
      </div>

      <svg
        viewBox="0 0 520 320"
        className="mt-4 w-full"
        role="img"
        aria-label="Architecture diagram showing user query routed through an agent to a retrieval layer and tools, returning a grounded answer with citations"
      >
        <defs>
          <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="card" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#172033" />
            <stop offset="100%" stopColor="#111827" />
          </linearGradient>
        </defs>

        {/* Edges */}
        <line x1="100" y1="60" x2="200" y2="60" stroke="url(#edge)" strokeWidth="2" />
        <line x1="320" y1="60" x2="420" y2="60" stroke="url(#edge)" strokeWidth="2" />
        <line x1="260" y1="100" x2="260" y2="160" stroke="url(#edge)" strokeWidth="2" />
        <line x1="170" y1="220" x2="260" y2="180" stroke="url(#edge)" strokeWidth="2" />
        <line x1="350" y1="220" x2="260" y2="180" stroke="url(#edge)" strokeWidth="2" />
        <line x1="260" y1="220" x2="260" y2="260" stroke="url(#edge)" strokeWidth="2" />

        {/* Nodes */}
        {[
          { x: 20, y: 36, w: 80, h: 48, label: "User", sub: "Query" },
          { x: 200, y: 36, w: 120, h: 48, label: "Router", sub: "Agent" },
          { x: 420, y: 36, w: 90, h: 48, label: "LLM", sub: "Azure OpenAI" },
          { x: 200, y: 160, w: 120, h: 56, label: "Retrieval", sub: "Hybrid + re rank" },
          { x: 90, y: 220, w: 110, h: 48, label: "Tools", sub: "MCP / APIs" },
          { x: 340, y: 220, w: 120, h: 48, label: "Documents", sub: "PDF / DOCX / XLSX" },
          { x: 200, y: 264, w: 120, h: 44, label: "Grounded answer", sub: "with citations" },
        ].map((n, i) => (
          <g key={i} className={i === 1 || i === 3 ? "node-pulse" : undefined}>
            <rect
              x={n.x}
              y={n.y}
              width={n.w}
              height={n.h}
              rx="8"
              fill="url(#card)"
              stroke="#263244"
            />
            <text
              x={n.x + n.w / 2}
              y={n.y + 20}
              textAnchor="middle"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
              fontSize="12"
              fill="#F8FAFC"
              fontWeight={600}
            >
              {n.label}
            </text>
            <text
              x={n.x + n.w / 2}
              y={n.y + 36}
              textAnchor="middle"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="10"
              fill="#94A3B8"
            >
              {n.sub}
            </text>
          </g>
        ))}
      </svg>

      <div className="mt-2 flex items-center justify-between text-[11px] text-text-muted">
        <span className="font-mono">grounded · cited · low latency</span>
        <span className="font-mono">azure ai foundry</span>
      </div>
    </div>
  );
}
