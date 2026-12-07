import { useId, useMemo } from 'react'
import { CATEGORIES, categoryLabel, filterEquipment, type Equipment } from '../data/equipment'
import type { CategoryFilter } from '../App'
import { Illustration } from './Illustration'

interface Props {
  items: Equipment[]
  category: CategoryFilter
  query: string
  onCategory: (c: CategoryFilter) => void
  onQuery: (q: string) => void
  onDetails: (e: Equipment) => void
  onQuote: (e: Equipment) => void
}

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  ...CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
]

export function Catalog({ items, category, query, onCategory, onQuery, onDetails, onQuote }: Props) {
  const results = useMemo(() => filterEquipment(items, category, query), [items, category, query])
  const searchId = useId()
  const status =
    results.length === 0
      ? 'Nenhum equipamento encontrado.'
      : `${results.length} ${results.length === 1 ? 'equipamento encontrado' : 'equipamentos encontrados'}.`

  return (
    <section id="equipamentos" className="section section--dark" aria-labelledby="catalog-title">
      <div className="container">
        <header className="section__head section__head--split" data-reveal>
          <div>
            <p className="eyebrow">Catálogo demonstrativo</p>
            <h2 id="catalog-title" className="section__title">Equipamentos</h2>
          </div>
          <p className="section__lead">
            Tipos de equipamento vistos nas publicações da empresa. Modelos, disponibilidade e condições
            são informados pela Fort Rental na consulta.
          </p>
        </header>

        <div className="catalog-tools" data-reveal>
          <div className="search">
            <label htmlFor={searchId} className="search__label">Buscar equipamento</label>
            <div className="search__field">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" />
              </svg>
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(e) => onQuery(e.target.value)}
                placeholder="Ex.: concreto, grama, fachada"
                autoComplete="off"
                maxLength={60}
              />
              {query && (
                <button type="button" className="search__clear" onClick={() => onQuery('')}>
                  <span className="sr-only">Limpar busca</span>
                  <span aria-hidden="true">×</span>
                </button>
              )}
            </div>
          </div>
          <div className="chips" role="group" aria-label="Filtrar por categoria">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className="chip"
                aria-pressed={category === f.id}
                onClick={() => onCategory(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <p className="catalog-status mono" role="status" aria-live="polite">{status}</p>

        {results.length > 0 ? (
          <ul className="equip-grid">
            {results.map((item) => (
              <li key={item.id} className="equip-card">
                <div className="equip-card__media">
                  <Illustration id={item.illustration} className="equip-card__art" />
                  <span className="equip-card__ph mono">Imagem ilustrativa</span>
                </div>
                <div className="equip-card__body">
                  <p className="equip-card__cats mono">{item.categories.map(categoryLabel).join(' · ')}</p>
                  <h3 className="equip-card__title">{item.name}</h3>
                  <p className="equip-card__desc">{item.description}</p>
                  <div className="equip-card__actions">
                    <button type="button" className="btn btn--primary btn--sm" onClick={() => onQuote(item)}>
                      Consultar<span className="sr-only"> {item.name}</span>
                    </button>
                    <button type="button" className="btn btn--line btn--sm" onClick={() => onDetails(item)}>
                      Detalhes<span className="sr-only"> de {item.name}</span>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty">
            <p className="empty__title">
              {category === 'limpeza' && !query
                ? 'Linha de limpeza a confirmar.'
                : 'Nenhum equipamento corresponde à busca.'}
            </p>
            <p className="empty__text">
              {category === 'limpeza' && !query
                ? 'A empresa divulga atendimento em limpeza, mas os equipamentos dessa linha ainda não foram confirmados para esta prévia. Consulte a Fort Rental diretamente.'
                : 'Tente outro termo ou limpe os filtros. Se não encontrar o que precisa, a empresa pode informar outras opções na consulta.'}
            </p>
            <button type="button" className="btn btn--line btn--sm" onClick={() => { onQuery(''); onCategory('todas') }}>
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
