import { CATEGORIES, type CategoryId, type Equipment } from '../data/equipment'
import type { CategoryFilter } from '../App'

const ICONS: Record<CategoryId, React.JSX.Element> = {
  construcao: <path d="M4 20h16M6 20V10l6-5 6 5v10M10 20v-5h4v5" />,
  jardinagem: <path d="M12 21v-8M12 13c0-4 3-7 8-7 0 5-3 7-8 7ZM12 15c0-3-2-5-7-5 0 4 3 5 7 5Z" />,
  limpeza: <path d="M14 3v7M9 10h10l-1 11H10L9 10ZM5 16h2M4 19h3M6 13h1" />,
  pintura: <path d="M4 4h12v5H4zM16 6h3v6h-8v3M10 15h2v6h-2z" />,
}

interface Props {
  items: Equipment[]
  active: CategoryFilter
  onPick: (id: CategoryId) => void
}

export function Categories({ items, active, onPick }: Props) {
  return (
    <section className="section section--light" aria-labelledby="cat-title">
      <div className="container">
        <header className="section__head" data-reveal>
          <p className="eyebrow">Segmentos</p>
          <h2 id="cat-title" className="section__title">Quatro frentes de trabalho</h2>
          <p className="section__lead">Escolha um segmento para filtrar o catálogo demonstrativo.</p>
        </header>
        <ul className="cat-grid">
          {CATEGORIES.map((c, i) => {
            const count = items.filter((e) => e.categories.includes(c.id)).length
            return (
              <li key={c.id} data-reveal style={{ '--d': i } as React.CSSProperties}>
                <button
                  type="button"
                  className={`cat-card${active === c.id ? ' is-active' : ''}`}
                  onClick={() => onPick(c.id)}
                  aria-describedby={`cat-${c.id}-desc`}
                >
                  <span className="cat-card__index mono">0{i + 1}</span>
                  <svg className="cat-card__icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {ICONS[c.id]}
                  </svg>
                  <span className="cat-card__label">{c.label}</span>
                  <span id={`cat-${c.id}-desc`} className="cat-card__summary">{c.summary}</span>
                  <span className="cat-card__meta mono">
                    {count > 0 ? `${count} ${count === 1 ? 'item' : 'itens'} na prévia` : 'A confirmar'}
                    <span aria-hidden="true"> →</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
