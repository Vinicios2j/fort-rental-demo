/**
 * Configuração da demonstração.
 * DEMO_MODE = true mantém o envio pelo WhatsApp DESATIVADO: o link é montado e
 * exibido, mas nunca é aberto nem disparado. Só altere após aprovação da empresa.
 */
export const DEMO_MODE = true

export const COMPANY = {
  name: 'Fort Rental Goiânia',
  instagram: 'fortrental_goiania',
  instagramUrl: 'https://www.instagram.com/fortrental_goiania/',
  whatsappDisplay: '(62) 99803-2440',
  whatsappNumber: '5562998032440',
  region: 'Goiânia e região',
  // Endereço divulgado no Instagram — confirmar antes de publicação oficial.
  address: 'Av. Ville, Qd. 29, Lt. 22, Residencial Center Ville, Goiânia – GO, CEP 74369-023',
} as const
