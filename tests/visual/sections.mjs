// Utilitário de inspeção visual: captura cada seção em uma largura.
// Uso: node tests/visual/sections.mjs <largura> <pasta-saida>
import { chromium } from '@playwright/test'

const w = Number(process.argv[2] || 390)
const out = process.argv[3] || 'qa/evidence'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: w, height: 900 } })
await p.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' })
await p.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-visible')))
await p.waitForTimeout(1500)
const secs = await p.$$('main > section, footer')
for (let i = 0; i < secs.length; i++) await secs[i].screenshot({ path: `${out}/s${w}-${i}.png` })
await b.close()
