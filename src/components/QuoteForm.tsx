import { useRef, useState } from 'react'
import type { Equipment } from '../data/equipment'
import { buildQuoteMessage } from '../lib/whatsapp'
import { WhatsAppAction } from './WhatsAppAction'
import { todayISO, validateQuote, type Errors, type Field } from '../lib/quote'

interface Props {
  items: Equipment[]
  equipment: string
  onEquipment: (v: string) => void
}

const OTHER = 'Outro / ainda não sei'

export function QuoteForm({ items, equipment, onEquipment }: Props) {
  const [name, setName] = useState('')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [result, setResult] = useState<string | null>(null)
  const resultRef = useRef<HTMLDivElement>(null)
  const today = todayISO()

  const submit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const errs = validateQuote({ name, equipment, start, end }, today)
    setErrors(errs)
    const first = (['name', 'equipment', 'start', 'end'] as Field[]).find((f) => errs[f])
    if (first) {
      document.getElementById(`quote-${first}`)?.focus()
      return
    }
    // MODO DEMONSTRAÇÃO: nada é enviado nem armazenado. Apenas monta a mensagem localmente.
    setResult(buildQuoteMessage({ name, equipment: equipment === OTHER ? undefined : equipment, start, end }))
    requestAnimationFrame(() => resultRef.current?.focus())
  }

  const reset = () => {
    setName(''); setStart(''); setEnd(''); onEquipment(''); setErrors({}); setResult(null)
    requestAnimationFrame(() => document.getElementById('quote-name')?.focus())
  }

  const fieldProps = (f: Field) => ({
    id: `quote-${f}`,
    'aria-invalid': errors[f] ? true : undefined,
    'aria-describedby': errors[f] ? `quote-${f}-err` : undefined,
  })
  const err = (f: Field) =>
    errors[f] ? <span id={`quote-${f}-err`} className="field__error">{errors[f]}</span> : null

  return (
    <section id="contato" className="section section--dark" aria-labelledby="quote-title">
      <div className="container quote">
        <header className="quote__intro" data-reveal>
          <p className="eyebrow">Contato</p>
          <h2 id="quote-title" className="section__title">Solicite um orçamento</h2>
          <p className="section__lead">
            Diga qual equipamento e por quanto tempo. Na versão oficial, o pedido seguiria para o
            WhatsApp comercial da empresa.
          </p>
          <div className="demo-callout" role="note">
            <strong>Modo demonstração.</strong> Este formulário é uma simulação: nenhum dado é enviado,
            salvo ou compartilhado. Use dados fictícios.
          </div>
        </header>

        <div className="quote__card" data-reveal>
          {result === null ? (
            <form noValidate onSubmit={submit} aria-describedby="quote-hint">
              <p id="quote-hint" className="quote__hint mono">Todos os campos são obrigatórios.</p>
              <div className="field">
                <label htmlFor="quote-name">Nome</label>
                <input {...fieldProps('name')} type="text" autoComplete="off" maxLength={80}
                  value={name} onChange={(e) => setName(e.target.value)} />
                {err('name')}
              </div>
              <div className="field">
                <label htmlFor="quote-equipment">Equipamento</label>
                <select {...fieldProps('equipment')} value={equipment} onChange={(e) => onEquipment(e.target.value)}>
                  <option value="">Selecione…</option>
                  {items.map((i) => <option key={i.id} value={i.name}>{i.name}</option>)}
                  <option value={OTHER}>{OTHER}</option>
                </select>
                {err('equipment')}
              </div>
              <fieldset className="field-row">
                <legend>Período pretendido</legend>
                <div className="field">
                  <label htmlFor="quote-start">Início</label>
                  <input {...fieldProps('start')} type="date" min={today} value={start}
                    onChange={(e) => setStart(e.target.value)} />
                  {err('start')}
                </div>
                <div className="field">
                  <label htmlFor="quote-end">Término</label>
                  <input {...fieldProps('end')} type="date" min={start || today} value={end}
                    onChange={(e) => setEnd(e.target.value)} />
                  {err('end')}
                </div>
              </fieldset>
              <button type="submit" className="btn btn--primary btn--block">Simular pedido de orçamento</button>
            </form>
          ) : (
            <div className="quote__done" ref={resultRef} tabIndex={-1} aria-labelledby="quote-done-title">
              <p className="badge badge--ok">Simulação concluída</p>
              <h3 id="quote-done-title" className="quote__done-title">Pedido simulado com sucesso</h3>
              <p>Nenhum dado foi enviado ou armazenado. Esta seria a mensagem preparada para o WhatsApp comercial:</p>
              <pre className="quote__preview" data-testid="quote-preview">{result}</pre>
              <div className="quote__done-actions">
                <WhatsAppAction message={result} label="Enviar pelo WhatsApp" />
                <button type="button" className="btn btn--line" onClick={reset}>Nova simulação</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
