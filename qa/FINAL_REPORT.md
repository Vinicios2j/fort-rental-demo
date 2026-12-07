# Relatório final — Fort Rental Demo (2026-12-06)

| Métrica | Valor |
|---|---|
| Testes executados | 82 (12 unit + 70 e2e) + build + npm audit + verificações de segurança por grep |
| Aprovados | 82 |
| Reprovados | 0 |
| Não executados | 2 e2e pulados por não se aplicarem à largura (menu mobile em 1440; teclado físico em 390) |
| Bugs encontrados | 5 |
| Bugs corrigidos | 5 |
| Bugs pendentes | 0 |
| Cobertura de código | **Não medida** |
| Cobertura funcional | 18/18 funcionalidades do plano com teste executado |

## Limitações
- Somente Chromium (Playwright 1.65); sem Firefox/WebKit nem aparelho físico.
- Sem auditoria com leitor de tela real; acessibilidade verificada com axe-core e asserções de teclado/ARIA.
- Desempenho não medido com Lighthouse.
- BUG-004 e BUG-005: falha reproduzida visualmente; o teste automatizado foi criado junto com a correção.
- O axe-core não detectou o BUG-003; foi preciso um teste de contraste dedicado.

## Evidências
`qa/evidence/`: capturas `hero-*`, `full-*`, `modal-*`, `menu-*`, `form-ok-*` (390/768/1440); `build.log`, `unit.log`, `e2e.log`.

## Resultado
**APROVADO COM RESSALVAS.** Funcionalidades essenciais testadas, sem falhas pendentes. Ressalvas: as limitações de navegador, leitor de tela e desempenho acima, e o conteúdo provisório (marca, ilustrações, endereço a confirmar), que depende de autorização da empresa.
