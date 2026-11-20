'use client';

type DiagramKey = 'logix' | 'blockhead' | 'sweep';

type DiagramSpec = {
  caption: string;
  nodes: Array<{
    x: number;
    y: number;
    w: number;
    h: number;
    tag: string;
    title: string;
    sub: string;
    highlight?: boolean;
  }>;
  edges: Array<{
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    label?: string;
    bidirectional?: boolean;
  }>;
  footerBand: string;
};

function getDiagramSpec(key: DiagramKey, isFrench: boolean): DiagramSpec {
  if (key === 'logix') {
    return {
      caption: isFrench
        ? 'Flux opérationnel anonymisé : client React, API ASP.NET Core avec RBAC, réconciliation et requêtes SQL/routage optimisées (>80 % de gain).'
        : 'Sanitized operational flow: React client, ASP.NET Core API with RBAC, reconciliation, and optimized SQL/routing paths (>80% reduction).',
      nodes: [
        {
          x: 16,
          y: 26,
          w: 158,
          h: 88,
          tag: 'CLIENT',
          title: 'React + TS',
          sub: isFrench ? 'Vues temps réel' : 'Live ops views',
        },
        {
          x: 204,
          y: 26,
          w: 170,
          h: 88,
          tag: 'API + AUTH',
          title: 'ASP.NET Core',
          sub: 'REST · WebSocket · RBAC',
        },
        {
          x: 404,
          y: 26,
          w: 164,
          h: 88,
          tag: 'SYNC LAYER',
          title: isFrench ? 'Validation & Cache' : 'Validation & Cache',
          sub: 'ETL · Delta-Sync',
        },
        {
          x: 598,
          y: 26,
          w: 150,
          h: 88,
          tag: '>80% FASTER',
          title: 'SQL / EF Core',
          sub: isFrench ? 'Routage & LINQ' : 'Routing & LINQ',
          highlight: true,
        },
      ],
      edges: [
        { x1: 174, y1: 70, x2: 204, y2: 70, bidirectional: true },
        { x1: 374, y1: 70, x2: 404, y2: 70 },
        { x1: 568, y1: 70, x2: 598, y2: 70 },
      ],
      footerBand: isFrench
        ? 'LIVRAISON : Tests automatisés · Conteneurs Docker · Pipelines CI/CD · Revues de code & QA'
        : 'DELIVERY RAIL: Automated tests · Dockerized builds · CI/CD pipelines · Code review & QA',
    };
  }

  if (key === 'blockhead') {
    return {
      caption: isFrench
        ? 'Pipeline de contexte marché et streaming IA dans Next.js avec état wallet actif.'
        : 'Market-context and streaming AI pipeline in Next.js grounded with live wallet state.',
      nodes: [
        {
          x: 16,
          y: 26,
          w: 162,
          h: 88,
          tag: 'INPUT',
          title: isFrench ? 'Prompt + Wallet' : 'Prompt + Wallet',
          sub: isFrench ? 'Contexte actif' : 'Active address state',
        },
        {
          x: 208,
          y: 26,
          w: 166,
          h: 88,
          tag: 'SIGNALS',
          title: isFrench ? 'Flux Marché' : 'Market Feeds',
          sub: isFrench ? 'Paires · Frais gas' : 'Pairs · Gas monitor',
        },
        {
          x: 404,
          y: 26,
          w: 162,
          h: 88,
          tag: 'ORCHESTRATION',
          title: 'Next.js Route',
          sub: isFrench ? 'Flux LLM en direct' : 'Streaming LLM route',
        },
        {
          x: 596,
          y: 26,
          w: 152,
          h: 88,
          tag: 'STREAMING UI',
          title: isFrench ? 'Réponse directe' : 'Live Response',
          sub: isFrench ? 'Contexte inspectable' : 'Inspectable context',
          highlight: true,
        },
      ],
      edges: [
        { x1: 178, y1: 70, x2: 208, y2: 70 },
        { x1: 374, y1: 70, x2: 404, y2: 70 },
        { x1: 566, y1: 70, x2: 596, y2: 70 },
      ],
      footerBand: isFrench
        ? 'GARDE-FOU : Aide à la recherche onchain — aucune exécution de trading autonome'
        : 'BOUNDARY: Research context surface — keeps trading judgment with the user',
    };
  }

  return {
    caption: isFrench
      ? 'Consolidation multi-tokens en un clic dans une Mini App Farcaster via 0x, viem et wagmi.'
      : 'One-click multi-token consolidation inside a Farcaster Mini App via 0x, viem, and wagmi.',
    nodes: [
      {
        x: 16,
        y: 26,
        w: 162,
        h: 88,
        tag: 'MINI APP UI',
        title: isFrench ? 'Sélection tokens' : 'Token Selection',
        sub: isFrench ? 'Soldes multiples' : 'Multiple dust assets',
      },
      {
        x: 208,
        y: 26,
        w: 166,
        h: 88,
        tag: 'ROUTING',
        title: '0x Protocol',
        sub: isFrench ? 'Cotations agrégées' : 'Aggregated quotes',
      },
      {
        x: 404,
        y: 26,
        w: 162,
        h: 88,
        tag: 'PREVIEW',
        title: isFrench ? 'Validation claire' : 'Swap Preview',
        sub: isFrench ? 'Approbation & cible' : 'Allowance & target',
      },
      {
        x: 596,
        y: 26,
        w: 152,
        h: 88,
        tag: 'EXECUTION',
        title: 'viem / wagmi',
        sub: isFrench ? 'Swap en 1 clic' : '1-click target swap',
        highlight: true,
      },
    ],
    edges: [
      { x1: 178, y1: 70, x2: 208, y2: 70 },
      { x1: 374, y1: 70, x2: 404, y2: 70 },
      { x1: 566, y1: 70, x2: 596, y2: 70 },
    ],
    footerBand: isFrench
      ? 'SURFACE COMPACTE : Conçue pour la fenêtre Farcaster avec affordances transactionnelles explicites'
      : 'COMPACT SURFACE: Tuned for Farcaster embedded viewports with explicit transaction affordances',
  };
}

export function ProjectArchitectureDiagram({
  diagramKey,
  isFrench,
}: {
  diagramKey: DiagramKey;
  isFrench: boolean;
}) {
  const spec = getDiagramSpec(diagramKey, isFrench);

  return (
    <figure className="reader-diagram">
      {/* Crisp horizontal vector diagram on sm+ viewports */}
      <svg
        viewBox="0 0 764 176"
        role="img"
        aria-label={spec.caption}
        className="hidden h-auto w-full sm:block"
      >
        <defs>
          <marker
            id={`arrow-end-${diagramKey}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#455642" />
          </marker>
        </defs>

        <rect
          x="1"
          y="1"
          width="762"
          height="174"
          rx="6"
          fill="#ece4cd"
          stroke="#6c735e"
          strokeOpacity="0.36"
        />

        {spec.edges.map((edge, index) => (
          <line
            key={index}
            x1={edge.x1}
            y1={edge.y1}
            x2={edge.x2}
            y2={edge.y2}
            stroke="#455642"
            strokeWidth="1.5"
            markerEnd={`url(#arrow-end-${diagramKey})`}
            markerStart={
              edge.bidirectional ? `url(#arrow-end-${diagramKey})` : undefined
            }
          />
        ))}

        {spec.nodes.map((node) => (
          <g key={node.title}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx="6"
              fill={node.highlight ? '#26362e' : '#f5efde'}
              stroke={node.highlight ? '#26362e' : '#455642'}
              strokeOpacity={node.highlight ? '1' : '0.45'}
              strokeWidth="1.25"
            />
            <text
              x={node.x + 12}
              y={node.y + 22}
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              letterSpacing="0.08em"
              fill={node.highlight ? '#d1ba78' : '#455642'}
            >
              {node.tag}
            </text>
            <text
              x={node.x + 12}
              y={node.y + 49}
              fontSize="14.5"
              fontWeight="600"
              fontFamily="var(--font-body)"
              fill={node.highlight ? '#f0eee3' : '#26362e'}
            >
              {node.title}
            </text>
            <text
              x={node.x + 12}
              y={node.y + 70}
              fontSize="11.5"
              fontFamily="var(--font-body)"
              fill={node.highlight ? '#d3d9c9' : '#3a4a3f'}
            >
              {node.sub}
            </text>
          </g>
        ))}

        <line
          x1="16"
          y1="134"
          x2="748"
          y2="134"
          stroke="#6c735e"
          strokeOpacity="0.32"
          strokeDasharray="3 3"
        />
        <text
          x="16"
          y="156"
          fontSize="10.5"
          fontFamily="var(--font-mono)"
          letterSpacing="0.04em"
          fill="#3a4a3f"
        >
          {spec.footerBand}
        </text>
      </svg>

      {/* Legible vertical stacked flow on mobile (< sm) */}
      <div className="reader-diagram-mobile sm:hidden" aria-label={spec.caption}>
        <ol className="reader-mobile-flow">
          {spec.nodes.map((node, index) => (
            <li key={node.title} className="reader-mobile-step">
              <div
                className={`reader-mobile-node${node.highlight ? ' is-highlight' : ''}`}
              >
                <span className="mono-copy reader-mobile-tag">{node.tag}</span>
                <span className="reader-mobile-title">{node.title}</span>
                <span className="reader-mobile-sub">{node.sub}</span>
              </div>
              {index < spec.nodes.length - 1 && (
                <span className="reader-mobile-connector" aria-hidden="true">
                  <svg viewBox="0 0 16 20" className="h-5 w-4" fill="none">
                    <path
                      d={
                        spec.edges[index]?.bidirectional
                          ? 'M8 2v16M4.5 5.5 8 2l3.5 3.5M4.5 14.5 8 18l3.5-3.5'
                          : 'M8 1v16M4.5 13.5 8 17l3.5-3.5'
                      }
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              )}
            </li>
          ))}
        </ol>
        <p className="mono-copy reader-mobile-rail">{spec.footerBand}</p>
      </div>

      <figcaption className="reader-diagram-caption">{spec.caption}</figcaption>
    </figure>
  );
}
