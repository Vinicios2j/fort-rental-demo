export type Field = 'name' | 'equipment' | 'start' | 'end'
export type Errors = Partial<Record<Field, string>>

export const todayISO = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

export function validateQuote(v: { name: string; equipment: string; start: string; end: string }, today: string): Errors {
  const e: Errors = {}
  const name = v.name.trim()
  if (name.length < 2) e.name = 'Informe seu nome (mínimo de 2 caracteres).'
  else if (name.length > 80) e.name = 'Use no máximo 80 caracteres.'
  if (!v.equipment) e.equipment = 'Selecione o equipamento.'
  if (!v.start) e.start = 'Informe a data de início.'
  else if (v.start < today) e.start = 'A data de início não pode estar no passado.'
  if (!v.end) e.end = 'Informe a data de término.'
  else if (v.start && v.end < v.start) e.end = 'A data de término deve ser igual ou posterior ao início.'
  return e
}
