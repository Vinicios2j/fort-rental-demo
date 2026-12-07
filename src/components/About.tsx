import { COMPANY } from '../config'

export function About() {
  return (
    <section id="sobre" className="section section--graphite" aria-labelledby="about-title">
      <div className="container about">
        <div className="about__copy" data-reveal>
          <p className="eyebrow">Sobre</p>
          <h2 id="about-title" className="section__title">Locação de equipamentos em Goiânia</h2>
          <p>
            A Fort Rental Goiânia atua na locação de equipamentos para construção, jardinagem, limpeza e
            pintura, atendendo Goiânia e região. Para quem toca uma obra, cuida de áreas verdes ou faz
            manutenção, alugar o equipamento certo evita compra desnecessária e mantém o serviço andando.
          </p>
          <p className="about__note">
            Texto provisório da demonstração. Histórico, diferenciais e números da empresa serão
            incluídos apenas com informações fornecidas pela Fort Rental.
          </p>
        </div>
        <dl className="facts" data-reveal>
          <div className="facts__row">
            <dt className="mono">Atendimento</dt>
            <dd>{COMPANY.region}</dd>
          </div>
          <div className="facts__row">
            <dt className="mono">Segmentos</dt>
            <dd>Construção, jardinagem, limpeza e pintura</dd>
          </div>
          <div className="facts__row">
            <dt className="mono">Endereço divulgado</dt>
            <dd>
              {COMPANY.address}
              <span className="badge">a confirmar</span>
            </dd>
          </div>
          <div className="facts__row">
            <dt className="mono">Instagram</dt>
            <dd>@{COMPANY.instagram}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
