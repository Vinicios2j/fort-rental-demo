import { describe, expect, it } from 'vitest'
import { EQUIPMENT, filterEquipment } from '../../src/data/equipment'
import { buildQuoteMessage, buildWhatsAppLink } from '../../src/lib/whatsapp'
import { validateQuote } from '../../src/lib/quote'
import { COMPANY, DEMO_MODE } from '../../src/config'

describe('catálogo', () => {
  it('contém apenas os 4 equipamentos observados', () => {
    expect(EQUIPMENT.map((e) => e.id).sort()).toEqual(['andaime', 'betoneira', 'compactador', 'cortador-de-grama'])
  })
  it('não contém preço nem disponibilidade', () => {
    const txt = JSON.stringify(EQUIPMENT).toLowerCase()
    expect(txt).not.toMatch(/r\$|preço|disponível|em estoque/)
  })
  it('filtra por categoria', () => {
    expect(filterEquipment(EQUIPMENT, 'todas', '')).toHaveLength(4)
    expect(filterEquipment(EQUIPMENT, 'construcao', '').map((e) => e.id)).toEqual(['betoneira', 'andaime', 'compactador'])
    expect(filterEquipment(EQUIPMENT, 'jardinagem', '').map((e) => e.id)).toEqual(['cortador-de-grama'])
    expect(filterEquipment(EQUIPMENT, 'pintura', '').map((e) => e.id)).toEqual(['andaime'])
    expect(filterEquipment(EQUIPMENT, 'limpeza', '')).toHaveLength(0)
  })
  it('busca ignora acentos, caixa e espaços', () => {
    expect(filterEquipment(EQUIPMENT, 'todas', '  BETONEIRA ').map((e) => e.id)).toEqual(['betoneira'])
    expect(filterEquipment(EQUIPMENT, 'todas', 'vibratoria').map((e) => e.id)).toEqual(['compactador'])
    expect(filterEquipment(EQUIPMENT, 'todas', 'grama')[0].id).toBe('cortador-de-grama')
  })
  it('combina busca e categoria e trata termos sem resultado', () => {
    expect(filterEquipment(EQUIPMENT, 'jardinagem', 'concreto')).toHaveLength(0)
    expect(filterEquipment(EQUIPMENT, 'todas', 'xyz123')).toHaveLength(0)
    expect(filterEquipment(EQUIPMENT, 'todas', '<script>')).toHaveLength(0)
  })
})

describe('WhatsApp', () => {
  it('modo demonstração está ativo', () => expect(DEMO_MODE).toBe(true))
  it('gera link wa.me com número correto e mensagem codificada', () => {
    const msg = buildQuoteMessage({ equipment: 'Betoneira' })
    const link = buildWhatsAppLink(msg)
    expect(link.startsWith('https://wa.me/5562998032440?text=')).toBe(true)
    expect(COMPANY.whatsappNumber).toBe('5562998032440')
    const decoded = decodeURIComponent(link.split('text=')[1])
    expect(decoded).toBe(msg)
    expect(decoded).toContain('Betoneira')
    expect(link).not.toMatch(/[\s\n]/)
  })
  it('codifica caracteres especiais', () => {
    const link = buildWhatsAppLink(buildQuoteMessage({ name: 'João & Cia #1?' }))
    expect(link).toContain('Jo%C3%A3o%20%26%20Cia%20%231%3F')
  })
  it('formata período em dd/mm/aaaa', () => {
    const msg = buildQuoteMessage({ equipment: 'Andaime', name: 'Ana', start: '2027-01-10', end: '2027-01-15' })
    expect(msg).toContain('Período pretendido: 10/01/2027 a 15/01/2027.')
    expect(msg).toContain('Meu nome é Ana.')
  })
})

describe('validação do formulário', () => {
  const today = '2027-01-01'
  const ok = { name: 'Ana Teste', equipment: 'Betoneira', start: '2027-01-02', end: '2027-01-05' }
  it('aceita dados válidos (inclusive início = término)', () => {
    expect(validateQuote(ok, today)).toEqual({})
    expect(validateQuote({ ...ok, end: ok.start }, today)).toEqual({})
  })
  it('exige todos os campos', () => {
    expect(Object.keys(validateQuote({ name: ' ', equipment: '', start: '', end: '' }, today)).sort()).toEqual(['end', 'equipment', 'name', 'start'])
  })
  it('rejeita nome curto/longo, data passada e término antes do início', () => {
    expect(validateQuote({ ...ok, name: 'A' }, today).name).toBeTruthy()
    expect(validateQuote({ ...ok, name: 'x'.repeat(81) }, today).name).toBeTruthy()
    expect(validateQuote({ ...ok, start: '2026-12-31' }, today).start).toBeTruthy()
    expect(validateQuote({ ...ok, end: '2027-01-01' }, today).end).toBeTruthy()
  })
})
