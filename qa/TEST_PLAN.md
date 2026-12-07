# Plano de testes — Fort Rental Demo

## Mapeamento
- **Arquitetura:** SPA estática (React 19 + TS + Vite 8). Sem backend, API, banco, autenticação ou pagamento.
- **Integrações:** nenhuma ativa. Link wa.me apenas montado (DEMO_MODE); link do Instagram no rodapé.
- **Riscos:** contato involuntário via WhatsApp; coleta de dados no formulário; indexação da prévia; parecer site oficial; conteúdo inventado (preços/estoque); acessibilidade; overflow em mobile.

## Funcionalidades e testes
| # | Funcionalidade | Tipo | Ferramenta |
|---|---|---|---|
| F1 | Build e checagem de tipos | build | `npm run build` (tsc + vite) |
| F2 | Filtro por categoria e busca (acentos, caixa, sem resultado, entrada maliciosa) | unit + e2e | Vitest, Playwright |
| F3 | Link WhatsApp (número, codificação, mensagem por equipamento) | unit + e2e | Vitest, Playwright |
| F4 | WhatsApp desativado: sem navegação, popup ou requisição | e2e | Playwright |
| F5 | Validação do formulário (obrigatórios, datas, limites) | unit + e2e | Vitest, Playwright |
| F6 | Simulação local: sem requisições não-GET, sem storage | e2e | Playwright |
| F7 | Navegação do cabeçalho até as seções | e2e | Playwright |
| F8 | Menu mobile (abrir, Esc, link, aria-expanded, foco) | e2e | Playwright (390/768) |
| F9 | Modal (abrir, foco circular, Esc, backdrop, botão, devolução de foco, fechar sempre visível) | e2e | Playwright |
| F10 | Cards de categoria filtram o catálogo | e2e | Playwright |
| F11 | Fluxo Consultar/Solicitar → formulário preenchido | e2e | Playwright |
| F12 | Responsividade e overflow horizontal em 390/768/1440 | e2e + visual | Playwright, capturas |
| F13 | Console sem erros; sem requisições externas | e2e | Playwright |
| F14 | noindex/nofollow, robots.txt, aviso de demonstração | e2e | Playwright |
| F15 | prefers-reduced-motion | e2e | Playwright (`reducedMotion: 'reduce'`) |
| F16 | Acessibilidade WCAG A/AA (página, modal, estado de sucesso) | e2e | axe-core |
| F17 | Dependências vulneráveis; rastreadores; domínios externos | segurança | `npm audit`, grep em `src/` e `dist/` |
| F18 | Ausência de preços/estoque | unit + e2e | Vitest, Playwright |
