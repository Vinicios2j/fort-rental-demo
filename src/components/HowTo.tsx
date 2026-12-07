const STEPS = [
  { n: '01', title: 'Escolha o equipamento', text: 'Veja os tipos de equipamento no catálogo ou descreva o serviço que precisa fazer.' },
  { n: '02', title: 'Solicite o orçamento', text: 'Informe o equipamento e o período pretendido. A empresa retorna com disponibilidade e valores.' },
  { n: '03', title: 'Combine as condições', text: 'Prazo, retirada ou entrega e demais condições da locação são acertados diretamente com a Fort Rental.' },
]

export function HowTo() {
  return (
    <section id="como-alugar" className="section section--light" aria-labelledby="howto-title">
      <div className="container">
        <header className="section__head" data-reveal>
          <p className="eyebrow">Como alugar</p>
          <h2 id="howto-title" className="section__title">Três passos até o canteiro</h2>
          <p className="section__lead">Fluxo sugerido para a versão oficial, sujeito à confirmação da empresa.</p>
        </header>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.n} className="step" data-reveal style={{ '--d': i } as React.CSSProperties}>
              <span className="step__n mono" aria-hidden="true">{s.n}</span>
              <h3 className="step__title">{s.title}</h3>
              <p className="step__text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
