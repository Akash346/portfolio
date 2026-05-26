export function BearcatGPTArchitecture() {
  return (
    <figure className="my-8 overflow-hidden rounded-xl border border-light-border bg-white p-4 shadow-sm">
      <figcaption className="mb-2 font-mono text-[11px] uppercase tracking-wider text-light-muted">
        Sanitized architecture
      </figcaption>
      <svg viewBox="0 0 720 420" className="w-full" role="img" aria-label="BearcatGPT architecture diagram">
        <defs>
          <linearGradient id="bc-card" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F1F5F9" />
          </linearGradient>
          <linearGradient id="bc-accent" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EEF2FF" />
            <stop offset="100%" stopColor="#E0E7FF" />
          </linearGradient>
          <marker id="bc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#475569" />
          </marker>
        </defs>

        {/* Layers backgrounds */}
        <rect x="20" y="20" width="680" height="70" rx="10" fill="url(#bc-accent)" stroke="#C7D2FE" />
        <text x="32" y="44" fontSize="11" fontFamily="ui-monospace, monospace" fill="#4338CA" fontWeight={600}>
          USER LAYER
        </text>

        <rect x="20" y="110" width="680" height="100" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="32" y="134" fontSize="11" fontFamily="ui-monospace, monospace" fill="#475569" fontWeight={600}>
          AGENT LAYER · Azure AI Foundry
        </text>

        <rect x="20" y="230" width="680" height="80" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="32" y="254" fontSize="11" fontFamily="ui-monospace, monospace" fill="#475569" fontWeight={600}>
          RETRIEVAL LAYER · Azure AI Search
        </text>

        <rect x="20" y="330" width="680" height="70" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="32" y="354" fontSize="11" fontFamily="ui-monospace, monospace" fill="#475569" fontWeight={600}>
          SYSTEMS · MCP + APIs
        </text>

        {/* Nodes */}
        {[
          { x: 250, y: 50, w: 220, h: 30, label: "Student or faculty query", sub: "" },
          { x: 60, y: 145, w: 150, h: 50, label: "Router agent", sub: "Intent + handoff" },
          { x: 240, y: 145, w: 160, h: 50, label: "Bearcat Study Pal", sub: "Socratic tutor" },
          { x: 420, y: 145, w: 130, h: 50, label: "Genius", sub: "Knowledge agent" },
          { x: 570, y: 145, w: 110, h: 50, label: "Test Prepper", sub: "Practice coach" },
          { x: 60, y: 250, w: 200, h: 45, label: "Hybrid retrieval", sub: "BM25 + vector + re rank" },
          { x: 290, y: 250, w: 200, h: 45, label: "Index", sub: "Chunked enterprise corpus" },
          { x: 520, y: 250, w: 160, h: 45, label: "Embeddings", sub: "text embedding 3 large" },
          { x: 60, y: 350, w: 180, h: 35, label: "TAMALE gateway", sub: "" },
          { x: 260, y: 350, w: 200, h: 35, label: "Meeting intelligence list", sub: "" },
          { x: 480, y: 350, w: 200, h: 35, label: "Microsoft Graph", sub: "" },
        ].map((n, i) => (
          <g key={i}>
            <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="8" fill="url(#bc-card)" stroke="#CBD5E1" />
            <text x={n.x + n.w / 2} y={n.y + (n.sub ? 20 : 21)} textAnchor="middle" fontSize="12" fill="#0F172A" fontWeight={600} fontFamily="ui-sans-serif, system-ui">
              {n.label}
            </text>
            {n.sub && (
              <text x={n.x + n.w / 2} y={n.y + 36} textAnchor="middle" fontSize="10" fill="#64748B" fontFamily="ui-monospace, monospace">
                {n.sub}
              </text>
            )}
          </g>
        ))}

        {/* Arrows */}
        <line x1="360" y1="80" x2="360" y2="140" stroke="#475569" strokeWidth="1.5" markerEnd="url(#bc-arrow)" />
        <line x1="135" y1="200" x2="160" y2="245" stroke="#475569" strokeWidth="1.5" markerEnd="url(#bc-arrow)" />
        <line x1="320" y1="200" x2="320" y2="245" stroke="#475569" strokeWidth="1.5" markerEnd="url(#bc-arrow)" />
        <line x1="485" y1="200" x2="430" y2="245" stroke="#475569" strokeWidth="1.5" markerEnd="url(#bc-arrow)" />
        <line x1="625" y1="200" x2="600" y2="245" stroke="#475569" strokeWidth="1.5" markerEnd="url(#bc-arrow)" />
        <line x1="160" y1="295" x2="150" y2="345" stroke="#475569" strokeWidth="1.5" markerEnd="url(#bc-arrow)" />
        <line x1="390" y1="295" x2="360" y2="345" stroke="#475569" strokeWidth="1.5" markerEnd="url(#bc-arrow)" />
        <line x1="600" y1="295" x2="580" y2="345" stroke="#475569" strokeWidth="1.5" markerEnd="url(#bc-arrow)" />
      </svg>
    </figure>
  );
}
