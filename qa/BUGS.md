# Registro de bugs — Fort Rental Demo

> Registros não devem ser apagados. Atualize status e reteste.

## BUG-001 — Título do hero invade a ilustração (desktop) e expande a coluna (mobile)
- **Gravidade:** Média (visual/layout)
- **Data:** 2026-12-06
- **Arquivo:** `src/styles/sections.css` (`.hero__title`, `.hero__copy`)
- **Funcionalidade:** Hero
- **Passos:** abrir `/` em 1440px e em 390px.
- **Esperado:** título contido na coluna de texto; botões dentro da margem.
- **Encontrado:** "EQUIPAMENTO" sobrepunha a composição visual em 1440px; em 390px a palavra longa alargava a coluna do grid e os botões encostavam na borda direita (cortados pelo `overflow: hidden` do hero, por isso o teste de overflow não acusou).
- **Evidência:** inspeção de captura `qa/evidence/hero-1440.png` / `hero-390.png` (versão anterior sobrescrita; ver TEST_HISTORY).
- **Causa raiz:** `font-size` com `clamp(..., 8.2vw, 104px)` grande demais para a palavra mais longa com `font-stretch: 112%`; item de grid com `min-width: auto`.
- **Correção:** `min-width: 0` em `.hero__copy`; tamanho `min(10.2vw, 84px)` no mobile e `min(4.8vw, 76px)` a partir de 1000px.
- **Reteste:** capturas novas em 390/768/1440 sem sobreposição; overflow horizontal = 0.
- **Status:** CORRIGIDO

## BUG-002 — Foco do teclado escapa do modal de detalhes
- **Gravidade:** Média (acessibilidade)
- **Data:** 2026-12-06
- **Arquivo:** `src/components/EquipmentModal.tsx`
- **Funcionalidade:** Modal de detalhes / navegação por teclado
- **Passos:** abrir "Detalhes" de qualquer equipamento; pressionar Tab 4+ vezes.
- **Esperado:** foco circula entre os controles do modal.
- **Encontrado:** após o último controle o foco sai do documento (vai para a interface do navegador); `document.activeElement` deixa de estar no `<dialog>`.
- **Evidência:** teste e2e `modal de detalhes › abre, prende o foco…` falhou nos 3 viewports (Expected true, Received false).
- **Causa raiz:** `<dialog>.showModal()` torna o resto da página inerte, mas não faz o foco circular: ele segue para a interface do navegador.
- **Correção:** tratamento de Tab/Shift+Tab no `<dialog>`, que circula o foco entre os elementos focáveis.
- **Reteste:** teste e2e "abre, prende o foco…" aprovado nos 3 viewports (rodada final: 70/70).
- **Status:** CORRIGIDO

## Observação de teste (não é bug do produto) — OBS-001
- Playwright considera `aria-disabled="true"` como desabilitado e não clica (timeout de 30s). O botão de WhatsApp em modo demo é propositalmente `aria-disabled` mas clicável, para exibir o aviso. Teste ajustado para `click({ force: true })`, sem enfraquecer as asserções.

## BUG-003 — Contraste insuficiente no selo "Simulação concluída"
- **Gravidade:** Baixa (acessibilidade, WCAG 1.4.3)
- **Data:** 2026-12-06
- **Arquivo:** `src/styles/base.css` (`.badge--ok`, cor `--ok: #3fae6a`)
- **Funcionalidade:** Formulário — estado de sucesso
- **Passos:** enviar o formulário com dados válidos; observar o selo verde sobre fundo claro.
- **Esperado:** contraste ≥ 4.5:1 para texto pequeno.
- **Encontrado:** ≈ 2.7:1 (verde #3fae6a sobre #f4f3ef). O axe não pegou porque o estado só aparece depois do envio.
- **Evidência:** `qa/evidence/form-ok-768.png` (captura antes da correção, sobrescrita depois).
- **Causa raiz:** token de cor pensado para fundo escuro e usado no cartão claro.
- **Correção:** `--ok` escurecido para #1d7a43; teste do estado de sucesso com axe + cálculo direto de contraste.
- **Reteste:** com a cor antiga o teste falha (contraste 2,53:1); com a nova, passa (rodada final aprovada).
- **Status:** CORRIGIDO

## BUG-004 — Botão "Fechar" do modal some ao rolar no mobile
- **Gravidade:** Média (usabilidade mobile: sem Esc no celular)
- **Data:** 2026-12-06
- **Arquivo:** `src/components/EquipmentModal.tsx`, `src/styles/sections.css` (`.modal`, `.modal__close`)
- **Funcionalidade:** Modal de detalhes
- **Passos:** em 390px abrir "Detalhes de Betoneira" e rolar o modal até o fim.
- **Esperado:** botão de fechar sempre visível.
- **Encontrado:** o botão (absoluto dentro do conteúdo rolável) sai da tela.
- **Evidência:** `qa/evidence/modal-390.png` (antes da correção).
- **Causa raiz:** a rolagem acontecia no próprio `<dialog>` e o botão era filho do conteúdo que rola.
- **Correção:** o `<dialog>` deixa de rolar (`overflow: hidden`); a rolagem passa para `.modal__panel`; o botão fica fora do painel, fixo no canto do diálogo. Teste e2e de visibilidade após rolagem.
- **Reteste:** teste "botão fechar continua visível…" aprovado nos 3 viewports; captura `qa/evidence/modal-390.png` atualizada. Obs.: o teste foi escrito junto com a correção (sem git para reverter); a reprodução da falha foi visual.
- **Status:** CORRIGIDO

## BUG-005 — Ícone do botão de WhatsApp colapsa em larguras estreitas
- **Gravidade:** Baixa (visual)
- **Data:** 2026-12-06
- **Arquivo:** `src/styles/base.css` (`.btn`)
- **Passos:** em 390px abrir o modal e observar o botão "Consultar pelo WhatsApp".
- **Esperado:** ícone visível.
- **Encontrado:** o ícone encolhe até largura 0.
- **Causa raiz:** o SVG é item flex com `flex-shrink: 1` e `max-width: 100%`, dentro de botão com `white-space: nowrap`.
- **Correção:** `.btn svg { flex: none; }`.
- **Reteste:** o mesmo teste e2e verifica largura do ícone > 10px; aprovado. Reprodução apenas visual.
- **Status:** CORRIGIDO
