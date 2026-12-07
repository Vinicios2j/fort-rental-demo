import { useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Categories } from './components/Categories'
import { Catalog } from './components/Catalog'
import { EquipmentModal } from './components/EquipmentModal'
import { HowTo } from './components/HowTo'
import { About } from './components/About'
import { QuoteForm } from './components/QuoteForm'
import { Footer } from './components/Footer'
import { EQUIPMENT, type CategoryId, type Equipment } from './data/equipment'
import { useReveal } from './lib/motion'

export type CategoryFilter = CategoryId | 'todas'

const scrollToId = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function App() {
  const [category, setCategory] = useState<CategoryFilter>('todas')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Equipment | null>(null)
  const [quoteEquipment, setQuoteEquipment] = useState('')

  useReveal()

  const pickCategory = (id: CategoryFilter) => {
    setCategory(id)
    scrollToId('equipamentos')
  }

  const requestQuote = (equipmentName: string) => {
    setSelected(null)
    setQuoteEquipment(equipmentName)
    // aguarda o fechamento do modal antes de rolar e focar
    requestAnimationFrame(() => {
      scrollToId('contato')
      document.getElementById('quote-name')?.focus({ preventScroll: true })
    })
  }

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Categories items={EQUIPMENT} onPick={pickCategory} active={category} />
        <Catalog
          items={EQUIPMENT}
          category={category}
          query={query}
          onCategory={setCategory}
          onQuery={setQuery}
          onDetails={setSelected}
          onQuote={(e) => requestQuote(e.name)}
        />
        <HowTo />
        <About />
        <QuoteForm items={EQUIPMENT} equipment={quoteEquipment} onEquipment={setQuoteEquipment} />
      </main>
      <Footer />
      <EquipmentModal
        item={selected}
        onClose={() => setSelected(null)}
        onQuote={(e) => requestQuote(e.name)}
      />
    </>
  )
}
