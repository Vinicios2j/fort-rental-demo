export type CategoryId = 'construcao' | 'jardinagem' | 'limpeza' | 'pintura'

export interface Category {
  id: CategoryId
  label: string
  summary: string
}

export const CATEGORIES: Category[] = [
  { id: 'construcao', label: 'Construção', summary: 'Mistura, acesso em altura e compactação para obras e reformas.' },
  { id: 'jardinagem', label: 'Jardinagem', summary: 'Manutenção de gramados e áreas verdes.' },
  { id: 'limpeza', label: 'Limpeza', summary: 'Itens desta linha a confirmar com a empresa.' },
  { id: 'pintura', label: 'Pintura', summary: 'Apoio para pintura de fachadas e áreas altas.' },
]

export type IllustrationId = 'betoneira' | 'andaime' | 'cortador' | 'compactador'

export interface Equipment {
  id: string
  name: string
  categories: CategoryId[]
  /** Uso típico, em termos gerais. Sem especificações técnicas inventadas. */
  description: string
  uses: string[]
  /** Pontos que precisam ser confirmados com a empresa antes da locação. */
  toConfirm: string[]
  illustration: IllustrationId
  keywords: string[]
}

/**
 * Catálogo DEMONSTRATIVO: apenas os tipos de equipamento visíveis nas
 * publicações do Instagram. Não há preços, estoque, modelos nem disponibilidade.
 */
export const EQUIPMENT: Equipment[] = [
  {
    id: 'betoneira',
    name: 'Betoneira',
    categories: ['construcao'],
    description: 'Equipamento para preparar concreto e argamassa no próprio canteiro, com mistura mais uniforme e menos esforço braçal.',
    uses: ['Concreto para lajes, pisos e calçadas', 'Argamassa de assentamento e reboco', 'Obras e reformas de pequeno e médio porte'],
    toConfirm: ['Capacidade e modelo disponíveis', 'Tensão elétrica', 'Condições e prazo de locação'],
    illustration: 'betoneira',
    keywords: ['concreto', 'argamassa', 'massa', 'misturador', 'obra'],
  },
  {
    id: 'andaime',
    name: 'Andaime',
    categories: ['construcao', 'pintura'],
    description: 'Estrutura modular para trabalho em altura com apoio estável, usada em alvenaria, reboco, pintura e manutenção de fachadas.',
    uses: ['Pintura de fachadas e muros altos', 'Reboco e acabamento externo', 'Manutenção de telhados e calhas'],
    toConfirm: ['Tipo e quantidade de peças', 'Altura de montagem necessária', 'Acessórios, entrega e montagem'],
    illustration: 'andaime',
    keywords: ['altura', 'fachada', 'tubular', 'estrutura', 'pintura', 'reboco'],
  },
  {
    id: 'cortador-de-grama',
    name: 'Cortador de grama',
    categories: ['jardinagem'],
    description: 'Para corte e manutenção de gramados residenciais, condomínios e terrenos, com acabamento regular.',
    uses: ['Gramados residenciais', 'Áreas comuns de condomínios', 'Limpeza de terrenos com grama baixa'],
    toConfirm: ['Modelo (elétrico ou a combustão)', 'Largura de corte', 'Condições e prazo de locação'],
    illustration: 'cortador',
    keywords: ['grama', 'gramado', 'jardim', 'roçar', 'terreno'],
  },
  {
    id: 'compactador',
    name: 'Compactador de solo',
    categories: ['construcao'],
    description: 'Compacta solo, brita e base antes de pisos, calçadas e pavimentos, reduzindo recalques e rachaduras.',
    uses: ['Base para contrapiso e calçadas', 'Valas e reaterros', 'Preparação de pavimentos intertravados'],
    toConfirm: ['Tipo (placa vibratória ou percussão)', 'Combustível e potência', 'Condições e prazo de locação'],
    illustration: 'compactador',
    keywords: ['solo', 'sapo', 'placa', 'vibratória', 'piso', 'pavimento', 'terra'],
  },
]

const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

export function filterEquipment(
  list: Equipment[],
  category: CategoryId | 'todas',
  query: string,
): Equipment[] {
  const q = normalize(query)
  return list.filter((item) => {
    if (category !== 'todas' && !item.categories.includes(category)) return false
    if (!q) return true
    const haystack = normalize([item.name, item.description, ...item.uses, ...item.keywords].join(' '))
    return q.split(/\s+/).every((term) => haystack.includes(term))
  })
}

export const categoryLabel = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.label ?? id
