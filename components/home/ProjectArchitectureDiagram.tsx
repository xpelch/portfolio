import { useId, type ReactElement } from 'react';
import type { Project } from '@/types';

const diagramWidth = 764;
const inset = 16;
const gap = 30;

export function ProjectArchitectureDiagram({
  diagram,
}: {
  diagram: Project['diagram'];
}): ReactElement {
  const arrowId = useId();
  const { nodes, caption, footerBand } = diagram;
  const nodeWidth =
    (diagramWidth - 2 * inset - gap * (nodes.length - 1)) / nodes.length;
  const positionedNodes = nodes.map((node, index) => ({
    ...node,
    x: inset + index * (nodeWidth + gap),
    highlight: index === nodes.length - 1,
  }));

  return (
    <figure className="reader-diagram">
      {/* Crisp horizontal vector diagram on sm+ viewports */}
      <svg
        viewBox={`0 0 ${diagramWidth} 176`}
        role="img"
        aria-label={caption}
        className="hidden h-auto w-full sm:block"
      >
        <defs>
          <marker
            id={arrowId}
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
          width={diagramWidth - 2}
          height="174"
          rx="6"
          fill="#ece4cd"
          stroke="#6c735e"
          strokeOpacity="0.36"
        />

        {positionedNodes.slice(0, -1).map((node) => (
          <line
            key={node.title}
            x1={node.x + nodeWidth}
            y1="70"
            x2={node.x + nodeWidth + gap}
            y2="70"
            stroke="#455642"
            strokeWidth="1.5"
            markerEnd={`url(#${arrowId})`}
            markerStart={node.bidirectional ? `url(#${arrowId})` : undefined}
          />
        ))}

        {positionedNodes.map((node) => (
          <g key={node.title}>
            <rect
              x={node.x}
              y="26"
              width={nodeWidth}
              height="88"
              rx="6"
              fill={node.highlight ? '#26362e' : '#f5efde'}
              stroke={node.highlight ? '#26362e' : '#455642'}
              strokeOpacity={node.highlight ? '1' : '0.45'}
              strokeWidth="1.25"
            />
            <text
              x={node.x + 12}
              y="48"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              letterSpacing="0.08em"
              fill={node.highlight ? '#d1ba78' : '#455642'}
            >
              {node.tag}
            </text>
            <text
              x={node.x + 12}
              y="75"
              fontSize="14.5"
              fontWeight="600"
              fontFamily="var(--font-body)"
              fill={node.highlight ? '#f0eee3' : '#26362e'}
            >
              {node.title}
            </text>
            <text
              x={node.x + 12}
              y="96"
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
          {footerBand}
        </text>
      </svg>

      {/* Legible vertical stacked flow on mobile (< sm) */}
      <div className="reader-diagram-mobile sm:hidden" aria-label={caption}>
        <ol className="reader-mobile-flow">
          {positionedNodes.map((node, index) => (
            <li key={node.title} className="reader-mobile-step">
              <div
                className={`reader-mobile-node${node.highlight ? ' is-highlight' : ''}`}
              >
                <span className="mono-copy reader-mobile-tag">{node.tag}</span>
                <span className="reader-mobile-title">{node.title}</span>
                <span className="reader-mobile-sub">{node.sub}</span>
              </div>
              {index < nodes.length - 1 && (
                <span className="reader-mobile-connector" aria-hidden="true">
                  <svg viewBox="0 0 16 20" className="h-5 w-4" fill="none">
                    <path
                      d={
                        node.bidirectional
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
        <p className="mono-copy reader-mobile-rail">{footerBand}</p>
      </div>

      <figcaption className="reader-diagram-caption">{caption}</figcaption>
    </figure>
  );
}
