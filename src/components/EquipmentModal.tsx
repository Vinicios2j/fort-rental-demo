import { useEffect, useRef } from 'react'
import { categoryLabel, type Equipment } from '../data/equipment'
import { buildQuoteMessage } from '../lib/whatsapp'
import { Illustration } from './Illustration'
import { WhatsAppAction } from './WhatsAppAction'

interface Props {
  item: Equipment | null
  onClose: () => void
  onQuote: (e: Equipment) => void
}

export function EquipmentModal({ item, onClose, onQuote }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const dlg = ref.current
    if (!dlg) return
    if (item && !dlg.open) {
      returnFocus.current = document.activeElement as HTMLElement | null
      dlg.showModal()
      document.body.classList.add('no-scroll')
    } else if (!item && dlg.open) {
      dlg.close()
    }
  }, [item])

  // <dialog> torna a página inerte, mas o Tab pode sair para a UI do navegador: circula o foco.
  const trapTab = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== 'Tab' || !ref.current) return
    const focusables = Array.from(
      ref.current.querySelectorAll<HTMLElement>('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
    ).filter((el) => !el.hasAttribute('disabled'))
    if (focusables.length === 0) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    const active = document.activeElement
    if (e.shiftKey && (active === first || !ref.current.contains(active))) {
      e.preventDefault(); last.focus()
    } else if (!e.shiftKey && active === last) {
      e.preventDefault(); first.focus()
    }
  }

  const handleClose = () => {
    document.body.classList.remove('no-scroll')
    // devolve o foco ao botão de origem, exceto quando o fluxo leva ao formulário
    const target = returnFocus.current
    returnFocus.current = null
    if (target && document.activeElement === document.body) target.focus({ preventScroll: true })
    onClose()
  }

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onClose={handleClose}
      onKeyDown={trapTab}
      onClick={(e) => { if (e.target === ref.current) ref.current?.close() }}
    >
      {item && (
        <button type="button" className="modal__close" onClick={() => ref.current?.close()}>
          <span className="sr-only">Fechar detalhes</span>
          <span aria-hidden="true">×</span>
        </button>
      )}
      {item && (
        <div className="modal__panel" key={item.id}>
          <div className="modal__media">
            <Illustration id={item.illustration} className="modal__art" title={`Ilustração: ${item.name}`} />
            <span className="equip-card__ph mono">Imagem ilustrativa · substituir por foto autorizada</span>
          </div>
          <div className="modal__body">
            <p className="equip-card__cats mono">{item.categories.map(categoryLabel).join(' · ')}</p>
            <h2 id="modal-title" className="modal__title">{item.name}</h2>
            <p>{item.description}</p>
            <div className="modal__cols">
              <div>
                <h3 className="modal__sub">Usos comuns</h3>
                <ul className="ticks">{item.uses.map((u) => <li key={u}>{u}</li>)}</ul>
              </div>
              <div>
                <h3 className="modal__sub">Confirmar com a empresa</h3>
                <ul className="ticks ticks--muted">{item.toConfirm.map((u) => <li key={u}>{u}</li>)}</ul>
              </div>
            </div>
            <p className="modal__note">Sem preços ou disponibilidade nesta prévia: valores e condições são informados pela Fort Rental.</p>
            <div className="modal__actions">
              <button type="button" className="btn btn--primary" onClick={() => onQuote(item)}>Solicitar orçamento</button>
              <WhatsAppAction message={buildQuoteMessage({ equipment: item.name })} />
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
