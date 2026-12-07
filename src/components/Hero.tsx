import { useRef } from 'react'
import { Illustration } from './Illustration'
import { useParallax } from '../lib/motion'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref)
  return (
    <section id="inicio" className="hero" ref={ref} aria-labelledby="hero-title">
      <div className="hero__grid" data-depth="0.12" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__in" style={{ '--i': 0 } as React.CSSProperties}>
            Locação de equipamentos · Goiânia e região
          </p>
          <h1 id="hero-title" className="hero__title hero__in" style={{ '--i': 1 } as React.CSSProperties}>
            O equipamento certo para sua <span className="hl">obra.</span>
          </h1>
          <p className="hero__lead hero__in" style={{ '--i': 2 } as React.CSSProperties}>
            Locação de equipamentos para construção, jardinagem, limpeza e pintura em Goiânia e região.
          </p>
          <div className="hero__actions hero__in" style={{ '--i': 3 } as React.CSSProperties}>
            <a className="btn btn--primary" href="#equipamentos">Ver equipamentos</a>
            <a className="btn btn--ghost" href="#contato">Solicitar orçamento</a>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__plate" data-depth="-0.06" />
          <div className="hero__stripes" data-depth="0.18" />
          <div className="hero__machine" data-depth="-0.12">
            <Illustration id="betoneira" className="hero__art" />
          </div>
          <div className="hero__tag hero__tag--a" data-depth="0.08">
            <span className="mono">01</span> Construção
          </div>
          <div className="hero__tag hero__tag--b" data-depth="-0.04">
            <span className="mono">02</span> Jardinagem
          </div>
          <div className="hero__tag hero__tag--c" data-depth="0.14">
            <span className="mono">03–04</span> Limpeza · Pintura
          </div>
        </div>
      </div>
      <div className="hero__rule" aria-hidden="true" />
    </section>
  )
}
