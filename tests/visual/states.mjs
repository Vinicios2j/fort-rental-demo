// Captura estados interativos como evidência. Uso: node tests/visual/states.mjs [pasta]
import { chromium } from '@playwright/test'

const out = process.argv[2] || 'qa/evidence'
const b = await chromium.launch()
for (const w of [390, 768, 1440]) {
  const p = await b.newPage({ viewport: { width: w, height: w === 390 ? 844 : w === 768 ? 1024 : 900 } })
  await p.goto('http://127.0.0.1:4173/#equipamentos', { waitUntil: 'networkidle' })
  await p.waitForTimeout(800)
  await p.getByRole('button', { name: 'Detalhes de Betoneira' }).click()
  await p.waitForTimeout(500)
  await p.getByRole('dialog').getByTestId('wa-action').click({ force: true })
  await p.waitForTimeout(200)
  await p.screenshot({ path: `${out}/modal-${w}.png` })
  await p.keyboard.press('Escape')
  if (w < 900) {
    await p.evaluate(() => window.scrollTo(0, 0))
    await p.getByRole('button', { name: 'Abrir menu' }).click()
    await p.waitForTimeout(400)
    await p.screenshot({ path: `${out}/menu-${w}.png` })
    await p.keyboard.press('Escape')
  }
  await p.goto('http://127.0.0.1:4173/#contato', { waitUntil: 'networkidle' })
  await p.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-visible')))
  await p.getByLabel('Nome', { exact: true }).fill('Cliente Fictício')
  await p.getByLabel('Equipamento', { exact: true }).selectOption('Andaime')
  await p.getByLabel('Início', { exact: true }).fill('2099-03-01')
  await p.getByLabel('Término', { exact: true }).fill('2099-03-15')
  await p.getByRole('button', { name: 'Simular pedido de orçamento' }).click()
  await p.waitForTimeout(400)
  await p.locator('#contato').screenshot({ path: `${out}/form-ok-${w}.png` })
  await p.close()
}
await b.close()
