import { COMPANY } from '../config'

export interface QuoteMessageInput {
  equipment?: string
  name?: string
  start?: string
  end?: string
}

const formatDate = (iso: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso
}

export function buildQuoteMessage({ equipment, name, start, end }: QuoteMessageInput): string {
  const lines = ['Olá, Fort Rental!']
  lines.push(
    equipment
      ? `Gostaria de consultar a locação de: ${equipment}.`
      : 'Gostaria de consultar a locação de equipamentos.',
  )
  if (start && end) lines.push(`Período pretendido: ${formatDate(start)} a ${formatDate(end)}.`)
  else if (start) lines.push(`A partir de: ${formatDate(start)}.`)
  if (name) lines.push(`Meu nome é ${name.trim()}.`)
  lines.push('Poderiam me informar disponibilidade e condições?')
  return lines.join('\n')
}

export function buildWhatsAppLink(message: string, phone: string = COMPANY.whatsappNumber): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
