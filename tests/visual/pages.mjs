import { chromium } from '@playwright/test'
const out = process.argv[2]
const b = await chromium.launch()
for (const w of [390, 768, 1440]) {
  const p = await b.newPage({ viewport: { width: w, height: w === 390 ? 844 : 900 } })
  const errs = []
  p.on('console', m => m.type() === 'error' && errs.push(m.text()))
  p.on('pageerror', e => errs.push(e.message))
  await p.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' })
  await p.waitForTimeout(1500)
  await p.screenshot({ path: `${out}/hero-${w}.png` })
  await p.evaluate(() => document.querySelectorAll('[data-reveal]').forEach(e => e.classList.add('is-visible')))
  await p.waitForTimeout(900)
  await p.screenshot({ path: `${out}/full-${w}.png`, fullPage: true })
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  console.log(w, 'overflow', ov, 'errors', errs)
  await p.close()
}
await b.close()
