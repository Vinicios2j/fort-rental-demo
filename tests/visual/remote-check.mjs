// Verificação rápida de uma URL publicada. Uso: node tests/visual/remote-check.mjs <url> [pasta]
import { chromium } from '@playwright/test'

const url = process.argv[2]
const out = process.argv[3]
const b = await chromium.launch()
for (const w of [390, 768, 1440]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } })
  const errs = []
  const failed = []
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
  p.on('pageerror', (e) => errs.push(e.message))
  p.on('response', (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`))
  await p.goto(url, { waitUntil: 'networkidle' })
  const h1 = await p.locator('h1').innerText()
  const robots = await p.locator('meta[name="robots"]').getAttribute('content')
  const font = await p.evaluate(() => document.fonts.check('800 20px "Archivo Variable"'))
  await p.getByRole('button', { name: 'Detalhes de Betoneira' }).click()
  const waHref = await p.getByRole('dialog').getByTestId('wa-action').getAttribute('data-href')
  const waLinks = await p.locator('a[href*="wa.me"]').count()
  await p.keyboard.press('Escape')
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  if (out) await p.screenshot({ path: `${out}/pages-${w}.png` })
  console.log(JSON.stringify({ w, h1, robots, font, waDisabled: waLinks === 0, waHref: waHref?.slice(0, 40), overflow: ov, errs, failed }))
  await p.close()
}
await b.close()
