# Cobertura

**Cobertura de código (linhas/branches) não foi medida.** Não há instrumentação configurada (ex.: `@vitest/coverage-v8`), e não informamos percentuais.

## Cobertura funcional (medida por casos de teste)
- 18 funcionalidades do plano (TEST_PLAN F1–F18): todas com pelo menos um teste executado.
- Unit: 12 casos (catálogo/filtro, WhatsApp, validação).
- E2E: 24 casos × 3 viewports = 72 execuções; 70 executadas e aprovadas, 2 puladas por não se aplicarem à largura.
- Viewports: 390×844 (mobile, touch), 768×1024, 1440×900. Apenas Chromium.

## Não coberto
- Firefox/Safari e dispositivos físicos.
- Leitores de tela reais (NVDA/VoiceOver): só axe-core e asserções de ARIA.
- Métricas de desempenho (Lighthouse/LCP/CLS) não medidas. Dado objetivo disponível: JS 77,9 kB gzip, CSS ~6,7 kB gzip.
