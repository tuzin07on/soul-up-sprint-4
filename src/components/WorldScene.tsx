type Tree = { x: number; y: number; size: number; tone: string }

// Ordem em que nascem. As da esquerda são menores para não encostar no texto.
const trees: Tree[] = [
  { x: 850, y: 288, size: 0.75, tone: '#1f8f48' },
  { x: 1250, y: 272, size: 1, tone: '#2fae5b' },
  { x: 770, y: 290, size: 0.5, tone: '#54c47b' },
  { x: 1330, y: 268, size: 1.25, tone: '#1f8f48' },
  { x: 1180, y: 280, size: 0.7, tone: '#54c47b' },
  { x: 700, y: 292, size: 0.42, tone: '#2fae5b' },
  { x: 1400, y: 264, size: 0.9, tone: '#54c47b' },
  { x: 900, y: 284, size: 0.95, tone: '#2fae5b' },
  { x: 610, y: 292, size: 0.4, tone: '#1f8f48' },
  { x: 500, y: 290, size: 0.36, tone: '#54c47b' },
  { x: 380, y: 294, size: 0.4, tone: '#2fae5b' },
  { x: 240, y: 300, size: 0.36, tone: '#1f8f48' },
  { x: 110, y: 308, size: 0.42, tone: '#54c47b' },
]

const POINTS_PER_TREE = 80

/** Cenário do topo: começa todo azul e fica verde conforme as missões são concluídas. */
export function WorldScene({ points }: { points: number }) {
  const alive = Math.min(trees.length, Math.ceil(points / POINTS_PER_TREE))
  const green = alive / trees.length

  return <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[300px] w-full md:h-[380px]">
    <path d="M0 210 Q240 110 520 190 T1020 150 T1440 120 V420 H0Z" fill="#b4d5ff" />
    <path d="M0 260 Q300 190 640 240 T1180 190 T1440 190 V420 H0Z" fill="#86b8fb" />
    {trees.map((tree, index) => <g key={tree.x} transform={`translate(${tree.x} ${tree.y}) scale(${tree.size})`}>
      <g className="arvore" data-viva={index < alive}>
        <rect x="-5" y="-64" width="10" height="80" rx="4" fill="#0a3a8f" />
        <path d="M0 -132 C30 -132 44 -108 38 -88 C54 -74 44 -42 18 -42 H-18 C-44 -42 -54 -74 -38 -88 C-44 -108 -30 -132 0 -132Z" fill={tree.tone} />
      </g>
    </g>)}
    <path className="chao" d="M0 310 Q360 262 760 272 T1440 238 V420 H0Z" fill={green === 0 ? '#1558d6' : green < 0.5 ? '#1c7f86' : '#1f8f48'} />
  </svg>
}
