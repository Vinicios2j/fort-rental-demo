/** Marca tipográfica PROVISÓRIA — substituir pelo logotipo oficial somente com autorização. */
export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand${compact ? ' brand--compact' : ''}`}>
      <span className="brand__mark" aria-hidden="true" />
      <span className="brand__text">
        <span className="brand__name">Fort Rental</span>
        <span className="brand__city">Goiânia</span>
      </span>
    </span>
  )
}
