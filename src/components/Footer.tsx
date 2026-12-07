import { COMPANY } from '../config'
import { Brand } from './Brand'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <Brand compact />
          <p className="site-footer__tag">Locação de equipamentos para construção, jardinagem, limpeza e pintura.</p>
        </div>
        <div>
          <h2 className="site-footer__h mono">Região</h2>
          <p>{COMPANY.region}</p>
        </div>
        <div>
          <h2 className="site-footer__h mono">Instagram</h2>
          <p>
            <a href={COMPANY.instagramUrl} target="_blank" rel="noopener noreferrer">
              @{COMPANY.instagram}<span className="sr-only"> (abre em nova aba)</span>
            </a>
          </p>
        </div>
        <div>
          <h2 className="site-footer__h mono">Contato comercial</h2>
          <p>WhatsApp {COMPANY.whatsappDisplay}</p>
        </div>
      </div>
      <div className="container site-footer__legal">
        <p className="disclaimer" data-testid="disclaimer">
          Demonstração de projeto desenvolvida pela CAVAX. Não é o site oficial da Fort Rental.
        </p>
        <p className="site-footer__small">
          Marca tipográfica e ilustrações provisórias. Sem rastreadores. Conteúdo sujeito à aprovação da empresa.
        </p>
      </div>
    </footer>
  )
}
