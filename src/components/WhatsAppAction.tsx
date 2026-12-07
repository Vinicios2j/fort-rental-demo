import { useState } from 'react'
import { DEMO_MODE } from '../config'
import { buildWhatsAppLink } from '../lib/whatsapp'

interface Props {
  message: string
  label?: string
  className?: string
}

const WaIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
    <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8A4 4 0 0 1 10.7 11l.8-1-1-2z" />
  </svg>
)

/**
 * Ação de WhatsApp. Em DEMO_MODE o link é montado e guardado em data-href,
 * mas NUNCA é aberto: o clique apenas exibe um aviso local de envio desativado.
 */
export function WhatsAppAction({ message, label = 'Consultar pelo WhatsApp', className = '' }: Props) {
  const href = buildWhatsAppLink(message)
  const [tried, setTried] = useState(false)
  if (DEMO_MODE) {
    return (
      <div className={`wa-demo ${className}`}>
        <button
          type="button"
          className="btn btn--wa is-demo"
          aria-disabled="true"
          data-href={href}
          data-testid="wa-action"
          onClick={() => setTried(true)}
        >
          <WaIcon />
          <span>{label}</span>
          <span className="btn__badge">demo</span>
        </button>
        <p className="wa-demo__note" role="status" aria-live="polite">
          {tried ? 'Modo demonstração: envio pelo WhatsApp desativado. O link já está preparado para a versão oficial.' : ''}
        </p>
      </div>
    )
  }
  return (
    <a className={`btn btn--wa ${className}`} href={href} target="_blank" rel="noopener noreferrer">
      <WaIcon />
      <span>{label}</span>
    </a>
  )
}
