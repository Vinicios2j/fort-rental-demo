# Histórico de testes

## 2026-12-06
1. Build inicial: OK.
2. Capturas 390/768/1440 (`qa/evidence/hero-*`): overflow 0, console sem erros. Inspeção visual achou o **BUG-001** (título do hero). Corrigido e recapturado.
3. Unit (Vitest): 12/12 aprovados.
4. E2E 1ª execução: 39 aprovados, 18 reprovados, 3 pulados.
   - 12 falhas por seletor ambíguo do próprio teste (`getByLabel('Equipamento')`/`'Início'`): seletores ajustados com `exact`.
   - 3 falhas reais: **BUG-002** (foco saía do modal).
   - 3 falhas pelo botão `aria-disabled`, que o Playwright não clica (OBS-001): `force: true`.
5. Após correções: 57 aprovados, 3 pulados.
6. Testes axe-core adicionados (página e modal): aprovados nos 3 viewports. Keyboard test habilitado no tablet.
7. Inspeção visual de estados (`states.mjs`) achou o **BUG-003** (contraste do selo). O teste axe **não** pegou o problema. Adicionado cálculo direto de contraste: falhou com a cor antiga (2,53:1) e passou com a nova.
8. Inspeção visual do modal em 390px achou o **BUG-004** (fechar fora da tela) e o **BUG-005** (ícone colapsado). Corrigidos, com teste e2e novo.
9. Segurança: `npm audit` → 0 vulnerabilidades. Grep em `src/`: sem rastreadores, storage, fetch, XHR, sendBeacon ou window.open. Domínios no `dist/`: wa.me e instagram.com (links), react.dev (mensagens de erro do React) e w3.org (namespace SVG).

## Validação final (3 rodadas), 2026-12-06
- **Rodada 1 (funcionalidades individuais):** build OK (`qa/evidence/build.log`); Vitest 12/12 (`unit.log`).
- **Rodada 2 (integração e jornadas):** Playwright 70 aprovados, 0 reprovados, 2 pulados por desenho (`e2e.log`):
  - menu mobile pulado em 1440px (menu não existe nessa largura);
  - teste de teclado físico pulado em 390px.
- **Rodada 3 (segurança, regressão, build):** suíte completa reexecutada após a última correção (mesmos 70/70); `npm audit` 0; checagens de rastreadores e noindex OK.

## Publicação no GitHub Pages, 2026-12-06
- `base` do Vite condicionado a `GH_PAGES` (`/fort-rental-demo/`); build local continua na raiz.
- Regressão local depois da mudança: build OK, Vitest 12/12, Playwright 70 aprovados e 2 pulados por desenho.
- Verificação da URL publicada (`tests/visual/remote-check.mjs`) em 390/768/1440: h1 correto, `noindex,nofollow` presente, fonte carregada, nenhum recurso com 4xx/5xx, console sem erros, overflow 0, nenhum link wa.me ativo (WhatsApp segue desativado). Capturas `qa/evidence/pages-*.png`.
