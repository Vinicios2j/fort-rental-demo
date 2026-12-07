# Fort Rental Goiânia — Demonstração comercial CAVAX

Prévia navegável de um site para a **Fort Rental Goiânia** (locação de equipamentos), preparada pela
CAVAX como **proposta comercial**.

> **Não é o site oficial da Fort Rental.** Não publique como se fosse. A página traz aviso de demonstração
> no topo e no rodapé, `noindex,nofollow` e `robots.txt` bloqueando indexação.

## Stack

- React 19 + TypeScript + Vite
- CSS organizado em tokens (`src/styles/base.css`) e seções (`src/styles/sections.css`)
- Animações em CSS e IntersectionObserver; parallax leve com `requestAnimationFrame`. Tudo é desligado
  com `prefers-reduced-motion`. Não usa GSAP: o que foi pedido coube em CSS, sem dependência extra.
- Fontes auto-hospedadas via `@fontsource` (Archivo, IBM Plex Mono): nenhuma requisição a CDN
- Sem backend, login, pagamento, cookies, `localStorage` ou rastreadores

## Comandos

```bash
npm install          # instala dependências
npm run dev          # desenvolvimento em http://127.0.0.1:5173
npm run build        # checagem de tipos + build de produção em dist/
npm run preview      # serve o build em http://127.0.0.1:4173
npm test             # testes unitários (Vitest)
npm run test:e2e     # testes E2E (Playwright) em 390px, 768px e 1440px; sobe o preview sozinho
```

Na primeira execução do Playwright em outra máquina: `npx playwright install chromium`.

Utilitários de captura (com o preview rodando):

```bash
node tests/visual/pages.mjs qa/evidence    # capturas de página inteira + checagem de overflow/console
node tests/visual/states.mjs qa/evidence   # modal, menu mobile, formulário concluído
node tests/visual/sections.mjs 390 qa/evidence
```

## Modo demonstração

`src/config.ts` → `DEMO_MODE = true`

- **WhatsApp:** o link `https://wa.me/5562998032440?text=…` é montado com a mensagem codificada por
  equipamento (e, no formulário, com nome e período), mas **não é aberto**. O botão fica
  `aria-disabled` e mostra um aviso local. Para ativar na versão oficial, mude `DEMO_MODE` para
  `false` **somente após aprovação da empresa**: o botão vira um link real que abre em nova aba.
- **Formulário:** só valida e monta a mensagem no navegador. Não envia, não salva e não registra nada.

## Conteúdo: o que é real e o que é provisório

| Item | Origem / status |
|---|---|
| Nome, @fortrental_goiania, WhatsApp (62) 99803-2440, região | Observados no Instagram |
| Endereço (Av. Ville, Qd. 29, Lt. 22, Res. Center Ville, CEP 74369-023) | Divulgado no Instagram; marcado **"a confirmar"** na página |
| Segmentos: construção, jardinagem, limpeza, pintura | Observados no Instagram |
| Catálogo: betoneira, andaime, cortador de grama, compactador | Tipos vistos nas publicações. **Sem** preços, estoque, modelos ou disponibilidade |
| Descrições dos equipamentos | Texto genérico de uso típico; os itens técnicos aparecem como "confirmar com a empresa" |
| Linha de limpeza | Sem equipamentos confirmados; o catálogo mostra "a confirmar" |
| Fluxo "Como alugar" | Sugestão, sinalizada como sujeita à confirmação |
| Texto "Sobre" | Provisório, sem anos de mercado, números, clientes ou avaliações |

### Ativos provisórios (substituir antes de qualquer uso oficial)

- **Marca:** logotipo tipográfico provisório (`src/components/Brand.tsx` + `.brand__mark` em CSS).
  Usar o logotipo oficial somente com autorização.
- **Ilustrações:** vetores originais desenhados para esta demo (`src/components/Illustration.tsx`):
  betoneira, andaime, cortador de grama e compactador. Os cards indicam "Imagem ilustrativa".
  Substituir por fotos próprias da empresa ou bancos licenciados.
- **Favicon:** `public/favicon.svg` (provisório).
- **Fontes:** Archivo e IBM Plex Mono, licença SIL Open Font License.
- Nenhuma foto do Instagram foi copiada.

## Estrutura

```
src/
  config.ts              DEMO_MODE e dados de contato
  data/equipment.ts      categorias, catálogo demonstrativo, filtro/busca
  lib/whatsapp.ts        mensagem e link wa.me
  lib/quote.ts           validação do formulário
  lib/motion.ts          reveal e parallax (respeitam reduced-motion)
  components/            Header, Hero, Categories, Catalog, EquipmentModal, HowTo, About, QuoteForm, Footer…
tests/unit/              Vitest
tests/e2e/               Playwright (+ axe-core)
qa/                      plano, histórico, bugs, cobertura, relatório final, evidências
```

## Prévia publicada (GitHub Pages)

Publicada a pedido em 2026-12-06: **https://vinicios2j.github.io/fort-rental-demo/**
(repositório: https://github.com/Vinicios2j/fort-rental-demo, branch `gh-pages`).

- O link é **público**: qualquer pessoa com a URL acessa. A página tem `noindex,nofollow`, mas o
  `robots.txt` só vale na raiz do domínio, então em `/fort-rental-demo/` ele não tem efeito.
- Atualizar a prévia:
  ```bash
  npm run build:pages && touch dist/.nojekyll
  # publicar o conteúdo de dist/ na branch gh-pages (ex.: npx gh-pages -d dist --dotfiles)
  ```
- Tirar do ar: Settings → Pages → desativar (ou `gh api -X DELETE repos/Vinicios2j/fort-rental-demo/pages`).

## Publicação protegida (alternativa, mediante aprovação)

Não há domínio comprado. Se a CAVAX aprovar uma prévia online para
mostrar ao cliente, a recomendação é um link **protegido**:

1. `npm run build`; o conteúdo estático fica em `dist/`.
2. Opções de link protegido (escolher uma, com conta da CAVAX):
   - **Cloudflare Pages + Cloudflare Access:** publicar `dist/` e exigir login por e-mail para o domínio
     `*.pages.dev` do projeto.
   - **Vercel ou Netlify:** deploy de preview com proteção por senha ou autenticação (recurso de plano
     pago em alguns provedores; verificar antes).
   - **Servidor próprio:** servir `dist/` atrás de autenticação básica (ex.: Nginx `auth_basic`).
3. Manter `noindex,nofollow` e o `robots.txt` como estão.
4. Não usar domínio que sugira ser o site oficial da Fort Rental.
5. Antes de qualquer versão oficial: obter autorização de marca e fotos, confirmar endereço, catálogo
   e condições, e só então desligar `DEMO_MODE`.
