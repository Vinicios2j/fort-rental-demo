import type { IllustrationId } from '../data/equipment'

/**
 * Ilustrações vetoriais originais (desenhadas para esta demonstração).
 * Placeholders provisórios: substituir por fotos próprias ou licenciadas.
 * Cores: stroke = currentColor, destaque = var(--ill-accent), sombra = var(--ill-shade).
 */
const common = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

function Betoneira() {
  return (
    <g {...common}>
      <ellipse cx="200" cy="262" rx="140" ry="9" fill="var(--ill-shade)" stroke="none" />
      {/* cavalete */}
      <path d="M196 150 L150 246 M204 150 L250 246 M168 208 H232" />
      {/* motor */}
      <rect x="112" y="176" width="58" height="34" rx="3" fill="var(--ill-shade)" />
      <path d="M124 186 H158 M124 198 H158" strokeWidth="2" />
      {/* volante de basculamento */}
      <path d="M150 152 L104 128" />
      <circle cx="98" cy="125" r="17" fill="var(--ill-bg)" />
      <path d="M98 108 V142 M81 125 H115" strokeWidth="2" />
      {/* tambor (cone duplo) inclinado, boca para cima */}
      <g transform="rotate(-34 200 140)">
        <path d="M110 124 L152 94 H236 L292 114 V166 L236 186 H152 L110 156 Z" fill="var(--ill-accent)" />
        <path d="M152 94 V186 M236 94 V186" strokeWidth="2" />
        <path d="M176 94 L170 186 M200 94 L194 186 M222 94 L216 186" strokeWidth="1.5" opacity="0.55" />
        <ellipse cx="292" cy="140" rx="9" ry="26" fill="var(--ill-bg)" />
        <circle cx="110" cy="140" r="6" fill="currentColor" />
      </g>
      {/* rodas */}
      <circle cx="150" cy="248" r="15" fill="var(--ill-bg)" />
      <circle cx="150" cy="248" r="4" fill="currentColor" />
      <circle cx="250" cy="248" r="15" fill="var(--ill-bg)" />
      <circle cx="250" cy="248" r="4" fill="currentColor" />
    </g>
  )
}

function Andaime() {
  return (
    <g {...common}>
      <ellipse cx="200" cy="262" rx="150" ry="9" fill="var(--ill-shade)" stroke="none" />
      {/* montantes */}
      <path d="M90 255 V40 M170 255 V40 M230 255 V40 M310 255 V40" />
      {/* travessas */}
      <path d="M90 150 H170 M230 150 H310 M90 45 H170 M230 45 H310" />
      {/* diagonais */}
      <path d="M90 250 L170 150 M90 150 L170 45 M230 150 L310 250 M230 45 L310 150" strokeWidth="2" />
      <path d="M170 210 H230 M170 105 H230" strokeWidth="2" />
      {/* pranchas */}
      <rect x="80" y="140" width="240" height="12" rx="2" fill="var(--ill-accent)" />
      <rect x="80" y="35" width="240" height="12" rx="2" fill="var(--ill-accent)" />
      {/* guarda-corpo */}
      <path d="M90 40 V12 H310 V40" strokeWidth="2" />
      {/* sapatas */}
      <path d="M80 256 H100 M160 256 H180 M220 256 H240 M300 256 H320" strokeWidth="5" />
    </g>
  )
}

function Cortador() {
  return (
    <g {...common}>
      <ellipse cx="200" cy="262" rx="140" ry="9" fill="var(--ill-shade)" stroke="none" />
      {/* guidão */}
      <path d="M150 190 L95 60 M240 190 L190 60 M92 58 H196" />
      <path d="M110 98 H176" strokeWidth="2" />
      {/* coletor */}
      <path d="M92 190 L68 150 Q66 138 80 140 L140 170" fill="var(--ill-shade)" />
      {/* carenagem */}
      <path d="M120 238 Q118 190 170 180 H262 Q312 186 318 238 Z" fill="var(--ill-accent)" />
      {/* motor */}
      <path d="M196 180 V150 Q196 140 206 140 H252 Q262 140 262 150 V180" fill="var(--ill-bg)" />
      <path d="M210 152 H248 M210 162 H248" strokeWidth="2" />
      {/* rodas */}
      <circle cx="140" cy="244" r="17" fill="var(--ill-bg)" />
      <circle cx="140" cy="244" r="5" fill="currentColor" />
      <circle cx="298" cy="244" r="17" fill="var(--ill-bg)" />
      <circle cx="298" cy="244" r="5" fill="currentColor" />
    </g>
  )
}

function Compactador() {
  return (
    <g {...common}>
      <ellipse cx="200" cy="262" rx="140" ry="9" fill="var(--ill-shade)" stroke="none" />
      {/* placa base */}
      <path d="M100 252 H300 L310 238 H110 Z" fill="currentColor" />
      <rect x="128" y="214" width="160" height="24" rx="3" fill="var(--ill-shade)" />
      {/* motor */}
      <path d="M150 214 V150 Q150 140 160 140 H262 Q272 140 272 150 V214 Z" fill="var(--ill-accent)" />
      <rect x="168" y="120" width="56" height="20" rx="3" fill="var(--ill-bg)" />
      <circle cx="245" cy="176" r="14" fill="var(--ill-bg)" />
      <path d="M168 168 H215 M168 182 H215 M168 196 H215" strokeWidth="2" />
      {/* guidão */}
      <path d="M272 200 L338 92 M338 92 L352 100 M324 86 L338 92" />
      <rect x="330" y="78" width="30" height="10" rx="4" transform="rotate(30 345 83)" fill="var(--ill-bg)" />
    </g>
  )
}

const MAP: Record<IllustrationId, () => React.JSX.Element> = {
  betoneira: Betoneira,
  andaime: Andaime,
  cortador: Cortador,
  compactador: Compactador,
}

export function Illustration({ id, title, className }: { id: IllustrationId; title?: string; className?: string }) {
  const Art = MAP[id]
  return (
    <svg
      className={className}
      viewBox="0 0 400 280"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <Art />
    </svg>
  )
}
