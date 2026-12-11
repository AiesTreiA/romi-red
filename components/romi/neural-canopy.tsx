"use client"

import { useMemo } from "react"
import { NeuralNode } from "@/lib/romi-data"
import { UrsaEmblem } from "@/components/romi/ursa-emblem"

interface NeuralCanopyProps {
  nodes: NeuralNode[]
  highlightedNodeIds: string[]
  selectedNodeId: string | null
  onSelectNode: (node: NeuralNode) => void
  sosMode?: boolean
}

const STARFIELD_POINTS = [
  { x: 11, y: 14, r: 0.22, o: 0.45 },
  { x: 24, y: 9, r: 0.28, o: 0.5 },
  { x: 38, y: 12, r: 0.18, o: 0.35 },
  { x: 63, y: 10, r: 0.25, o: 0.45 },
  { x: 78, y: 15, r: 0.2, o: 0.4 },
  { x: 89, y: 22, r: 0.28, o: 0.5 },
  { x: 14, y: 34, r: 0.2, o: 0.3 },
  { x: 85, y: 42, r: 0.24, o: 0.38 },
  { x: 21, y: 74, r: 0.2, o: 0.35 },
  { x: 76, y: 78, r: 0.22, o: 0.35 },
  { x: 46, y: 18, r: 0.24, o: 0.45 },
  { x: 54, y: 86, r: 0.2, o: 0.3 },
]

export function NeuralCanopy({
  nodes,
  highlightedNodeIds,
  selectedNodeId,
  onSelectNode,
  sosMode = false,
}: NeuralCanopyProps) {
  const nodeMap = useMemo(() => {
    const map = new Map<string, NeuralNode>()
    nodes.forEach((n) => map.set(n.id, n))
    return map
  }, [nodes])

  // Build unique edges between connected nodes
  const edges = useMemo(() => {
    const seen = new Set<string>()
    const result: { from: NeuralNode; to: NeuralNode; id: string }[] = []
    for (const node of nodes) {
      for (const targetId of node.connections) {
        const target = nodeMap.get(targetId)
        if (!target) continue
        const key = [node.id, target.id].sort().join("--")
        if (!seen.has(key)) {
          seen.add(key)
          result.push({ from: node, to: target, id: key })
        }
      }
    }
    return result
  }, [nodes, nodeMap])

  // Subtle Earth-to-Sky filaments grounding the constellation
  const earthFilaments = [
    "M 50 96 C 49 85, 50 76, 50 66",
    "M 45 96 C 46 84, 48 75, 50 66",
    "M 55 96 C 54 84, 52 75, 50 66",
    "M 41 97 C 44 86, 42 72, 32 48",
    "M 59 97 C 56 86, 58 72, 68 47",
  ]

  return (
    <div className="relative w-full h-[520px] sm:h-[580px] rounded-3xl overflow-hidden border border-sky-400/20 bg-gradient-to-b from-[#040917] via-[#07142b] to-[#030712] shadow-[0_0_80px_rgba(56,189,248,0.12)]">
      {/* Ambient spectral constellation glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 52% at 50% 38%, rgba(56,189,248,0.14) 0%, rgba(167,139,250,0.08) 42%, rgba(251,191,36,0.04) 68%, transparent 80%)",
        }}
      />

      {/* Header overlay */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/75 border border-white/15 backdrop-blur-md text-xs text-slate-100">
          <UrsaEmblem className="w-4 h-4" />
          <span>Constelación Viva · URSA · {nodes.length} frecuencias</span>
        </div>
        <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-full bg-slate-950/75 border border-white/10 backdrop-blur-md text-[11px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-300 via-sky-400 to-violet-400" />
            Espectro diverso
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            Disponible S.O.S.
          </span>
        </div>
      </div>

      {/* Interactive SVG Constellation */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full select-none"
      >
        <defs>
          <filter id="neuralGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="earthGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.06" />
            <stop offset="50%" stopColor="#34d399" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.45" />
          </linearGradient>
          {edges.map(({ from, to, id }) => (
            <linearGradient
              key={`grad-${id}`}
              id={`edge-grad-${id}`}
              x1={`${from.x}%`}
              y1={`${from.y}%`}
              x2={`${to.x}%`}
              y2={`${to.y}%`}
            >
              <stop offset="0%" stopColor={from.color} />
              <stop offset="100%" stopColor={to.color} />
            </linearGradient>
          ))}
        </defs>

        {/* Distant starfield */}
        {STARFIELD_POINTS.map((star, idx) => (
          <circle
            key={`star-${idx}`}
            cx={star.x}
            cy={star.y}
            r={star.r}
            fill="#e2e8f0"
            opacity={star.o}
          />
        ))}

        {/* Subtle protective URSA embrace halo */}
        <ellipse
          cx="50"
          cy="44"
          rx="41"
          ry="30"
          fill="rgba(56,189,248,0.025)"
          stroke="rgba(226,232,240,0.09)"
          strokeWidth="0.25"
          strokeDasharray="1 1.8"
        />

        {/* Earth-to-Sky grounding filaments */}
        {earthFilaments.map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill="none"
            stroke="url(#earthGrad)"
            strokeWidth={idx === 0 ? "0.5" : "0.25"}
            strokeLinecap="round"
            opacity={0.65}
          />
        ))}

        {/* Spectral connections between nodes */}
        {edges.map(({ from, to, id }) => {
          const fromLit = highlightedNodeIds.includes(from.id) || selectedNodeId === from.id
          const toLit = highlightedNodeIds.includes(to.id) || selectedNodeId === to.id
          const bothLit = fromLit && toLit
          const oneLit = fromLit || toLit

          const midX = (from.x + to.x) / 2
          const midY = (from.y + to.y) / 2 - 3.5
          const pathD = `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`

          return (
            <g key={id}>
              <path
                d={pathD}
                fill="none"
                stroke={`url(#edge-grad-${id})`}
                strokeWidth={bothLit ? "0.6" : oneLit ? "0.35" : "0.2"}
                strokeOpacity={bothLit ? 0.92 : oneLit ? 0.38 : 0.18}
                filter={bothLit ? "url(#neuralGlow)" : undefined}
                className="transition-all duration-500"
              />
              {bothLit && (
                <circle r="0.6" fill="#f8fafc" filter="url(#neuralGlow)">
                  <animateMotion dur="2.6s" repeatCount="indefinite" path={pathD} />
                </circle>
              )}
            </g>
          )
        })}

        {/* Constellation Nodes (People in their own frequency) */}
        {nodes.map((node) => {
          const isHighlighted = highlightedNodeIds.includes(node.id)
          const isSelected = selectedNodeId === node.id
          const isSosLit = sosMode && node.availableForSos
          const lit = isHighlighted || isSelected || isSosLit
          const hasAnyLit = highlightedNodeIds.length > 0 || Boolean(selectedNodeId) || sosMode
          const radius = lit ? 2.35 : 1.65
          const ringColor = node.availableForSos && sosMode ? "#34d399" : node.color

          return (
            <g
              key={node.id}
              onClick={() => onSelectNode(node)}
              opacity={lit || !hasAnyLit ? 1 : 0.45}
              className="cursor-pointer group transition-opacity duration-300"
            >
              {/* Expanding bioluminescent pulse ring */}
              {lit && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={radius + 2.4}
                  fill="none"
                  stroke={ringColor}
                  strokeWidth="0.35"
                  opacity="0.7"
                >
                  <animate
                    attributeName="r"
                    values={`${radius + 0.8};${radius + 3.8};${radius + 0.8}`}
                    dur="2.4s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.85;0.1;0.85"
                    dur="2.4s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}

              {/* Soft frequency halo */}
              <circle
                cx={node.x}
                cy={node.y}
                r={lit ? radius + 1.6 : radius + 0.9}
                fill={node.color}
                opacity={lit ? 0.28 : 0.12}
              />

              {/* Core node star */}
              <circle
                cx={node.x}
                cy={node.y}
                r={radius}
                fill={node.color}
                stroke={isSelected ? "#ffffff" : node.availableForSos ? "#34d399" : "#e2e8f0"}
                strokeWidth={isSelected ? "0.7" : "0.35"}
                filter="url(#neuralGlow)"
                className="transition-all duration-300"
              />

              {/* Node label */}
              <text
                x={node.x}
                y={node.y + radius + 3.2}
                textAnchor="middle"
                fill={lit ? "#f8fafc" : "#cbd5e1"}
                fontSize={lit ? "2.45" : "2.05"}
                fontWeight={lit ? "600" : "400"}
                className="pointer-events-none transition-all duration-300"
              >
                {node.name.split(" ")[0]}
              </text>
              {lit && (
                <text
                  x={node.x}
                  y={node.y + radius + 5.6}
                  textAnchor="middle"
                  fill={node.color}
                  fontSize="1.6"
                  className="pointer-events-none"
                >
                  {node.discipline.split("&")[0].trim()}
                </text>
              )}
            </g>
          )
        })}
      </svg>

      {/* Bottom hint */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-slate-300/80 pointer-events-none">
        <span>Haz clic en cualquier estrella para explorar su frecuencia</span>
        <span className="hidden sm:inline">Cada color conserva su identidad en la red</span>
      </div>
    </div>
  )
}
