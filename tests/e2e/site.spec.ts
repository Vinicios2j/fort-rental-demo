import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

/** Coleta erros de console e requisições externas ao host local. */
function watch(page: Page) {
  const errors: string[] = []
  const external: string[] = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('request', (r) => {
    const u = new URL(r.url())
    if (!['127.0.0.1', 'localhost'].includes(u.hostname) && u.protocol !== 'data:') external.push(r.url())
  })
  return { errors, external }
}

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) < 900

async function openNav(page: Page) {
  if (isMobile(page)) await page.getByRole('button', { name: 'Abrir menu' }).click()
}

test.describe('carga e qualidade', () => {
  test('carrega sem erros de console, sem overflow e sem requisições externas', async ({ page }) => {
    const w = watch(page)
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/O equipamento certo para sua obra\./i)
    await expect(page.getByText('Locação de equipamentos para construção, jardinagem, limpeza e pintura em Goiânia e região.').first()).toBeVisible()
    // percorre a página inteira para disparar reveals e parallax
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)) }
    })
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBe(0)
    expect(w.errors).toEqual([])
    expect(w.external).toEqual([])
  })

  test('metadados noindex e aviso de demonstração', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex,\s*nofollow/)
    await expect(page).toHaveTitle(/demonstração CAVAX/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
    const disc = page.getByTestId('disclaimer')
    await disc.scrollIntoViewIfNeeded()
    await expect(disc).toHaveText('Demonstração de projeto desenvolvida pela CAVAX. Não é o site oficial da Fort Rental.')
    await expect(disc).toBeVisible()
    await expect(page.locator('.demo-strip')).toBeVisible()
    const robots = await page.request.get('/robots.txt')
    expect(await robots.text()).toContain('Disallow: /')
  })

  test('sem preços ou disponibilidade no conteúdo', async ({ page }) => {
    await page.goto('/')
    const txt = (await page.locator('body').innerText()).toLowerCase()
    expect(txt).not.toMatch(/r\$\s*\d|em estoque|pronta entrega/)
  })
})

test.describe('navegação', () => {
  for (const [label, id] of [['Equipamentos', 'equipamentos'], ['Como alugar', 'como-alugar'], ['Sobre', 'sobre'], ['Contato', 'contato']] as const) {
    test(`link "${label}" leva à seção`, async ({ page }) => {
      await page.goto('/')
      await openNav(page)
      await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: label, exact: true }).click()
      await expect(page).toHaveURL(new RegExp(`#${id}$`))
      await expect(page.locator(`#${id}`)).toBeInViewport()
    })
  }

  test('menu mobile abre, fecha com Esc e com clique em link', async ({ page }) => {
    test.skip(!isMobile(page), 'apenas em largura mobile')
    await page.goto('/')
    const toggle = page.getByRole('button', { name: 'Abrir menu' })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await expect(page.locator('#menu-principal')).toBeHidden()
    await toggle.click()
    const close = page.getByRole('button', { name: 'Fechar menu' })
    await expect(close).toHaveAttribute('aria-expanded', 'true')
    await expect(page.locator('#menu-principal')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('#menu-principal')).toBeHidden()
    await expect(page.getByRole('button', { name: 'Abrir menu' })).toBeFocused()
    await page.getByRole('button', { name: 'Abrir menu' }).click()
    await page.locator('#menu-principal').getByRole('link', { name: 'Sobre' }).click()
    await expect(page.locator('#menu-principal')).toBeHidden()
  })

  test('navegação por teclado: skip link e foco visível', async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) < 600, 'teclado físico: tablet/desktop')
    await page.goto('/')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: 'Pular para o conteúdo' })
    await expect(skip).toBeFocused()
    await expect(skip).toBeInViewport()
    await page.keyboard.press('Enter')
    await expect(page.locator('main')).toBeFocused()
  })
})

test.describe('catálogo', () => {
  test('lista os 4 equipamentos e filtra por chips', async ({ page }) => {
    await page.goto('/#equipamentos')
    const cards = page.locator('.equip-card')
    await expect(cards).toHaveCount(4)
    const chips = page.getByRole('group', { name: 'Filtrar por categoria' })
    await chips.getByRole('button', { name: 'Jardinagem' }).click()
    await expect(chips.getByRole('button', { name: 'Jardinagem' })).toHaveAttribute('aria-pressed', 'true')
    await expect(cards).toHaveCount(1)
    await expect(cards.first()).toContainText('Cortador de grama')
    await chips.getByRole('button', { name: 'Construção' }).click()
    await expect(cards).toHaveCount(3)
    await chips.getByRole('button', { name: 'Pintura' }).click()
    await expect(cards).toHaveCount(1)
    await expect(cards.first()).toContainText('Andaime')
    await chips.getByRole('button', { name: 'Limpeza' }).click()
    await expect(cards).toHaveCount(0)
    await expect(page.getByText('Linha de limpeza a confirmar.')).toBeVisible()
    await page.getByRole('button', { name: 'Limpar filtros' }).click()
    await expect(cards).toHaveCount(4)
    await expect(page.getByRole('status').filter({ hasText: 'equipamentos encontrados' })).toHaveText('4 equipamentos encontrados.')
  })

  test('busca por termo, sem resultado e limpar', async ({ page }) => {
    await page.goto('/#equipamentos')
    const search = page.getByLabel('Buscar equipamento')
    await search.fill('concreto')
    await expect(page.locator('.equip-card')).toHaveCount(1)
    await expect(page.locator('.equip-card')).toContainText('Betoneira')
    await search.fill('FACHADA')
    await expect(page.locator('.equip-card')).toContainText('Andaime')
    await search.fill('<img src=x onerror=alert(1)>')
    await expect(page.locator('.equip-card')).toHaveCount(0)
    await expect(page.getByText('Nenhum equipamento corresponde à busca.')).toBeVisible()
    await page.getByRole('button', { name: 'Limpar busca' }).click()
    await expect(search).toHaveValue('')
    await expect(page.locator('.equip-card')).toHaveCount(4)
  })

  test('card de categoria filtra o catálogo e rola até ele', async ({ page }) => {
    await page.goto('/')
    await page.locator('.cat-card', { hasText: 'Jardinagem' }).click()
    await expect(page.locator('#equipamentos')).toBeInViewport()
    await expect(page.locator('.equip-card')).toHaveCount(1)
    await expect(page.locator('.cat-card', { hasText: 'Jardinagem' })).toHaveClass(/is-active/)
  })
})

test.describe('modal de detalhes', () => {
  test('abre, prende o foco, fecha com Esc e devolve o foco', async ({ page }) => {
    await page.goto('/#equipamentos')
    const btn = page.getByRole('button', { name: 'Detalhes de Betoneira' })
    await btn.click()
    const dialog = page.getByRole('dialog', { name: 'Betoneira' })
    await expect(dialog).toBeVisible()
    await expect(dialog).toContainText('Confirmar com a empresa')
    // Tab permanece dentro do modal
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab')
      expect(await page.evaluate(() => !!document.activeElement?.closest('dialog'))).toBe(true)
    }
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(btn).toBeFocused()
    await expect(page.locator('body')).not.toHaveClass(/no-scroll/)
  })

  test('botão fechar continua visível após rolar o conteúdo do modal (BUG-004/005)', async ({ page }) => {
    await page.goto('/#equipamentos')
    await page.getByRole('button', { name: 'Detalhes de Betoneira' }).click()
    await page.locator('.modal__panel').evaluate((el) => el.scrollTo(0, el.scrollHeight))
    await page.waitForTimeout(200)
    await expect(page.getByRole('button', { name: 'Fechar detalhes' })).toBeInViewport({ ratio: 1 })
    const iconW = await page.getByRole('dialog').getByTestId('wa-action').locator('svg').evaluate((el) => el.getBoundingClientRect().width)
    expect(iconW).toBeGreaterThan(10)
    await page.getByRole('button', { name: 'Fechar detalhes' }).click()
    await expect(page.getByRole('dialog')).toBeHidden()
  })

  test('fecha pelo botão e pelo backdrop', async ({ page }) => {
    await page.goto('/#equipamentos')
    await page.getByRole('button', { name: 'Detalhes de Andaime' }).click()
    await page.getByRole('button', { name: 'Fechar detalhes' }).click()
    await expect(page.getByRole('dialog')).toBeHidden()
    await page.getByRole('button', { name: 'Detalhes de Compactador de solo' }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.mouse.click(3, 3)
    await expect(page.getByRole('dialog')).toBeHidden()
  })

  test('WhatsApp preparado mas desativado: nenhuma navegação ou requisição', async ({ page, context }) => {
    const w = watch(page)
    let popups = 0
    context.on('page', () => popups++)
    await page.goto('/#equipamentos')
    await page.getByRole('button', { name: 'Detalhes de Cortador de grama' }).click()
    const wa = page.getByRole('dialog').getByTestId('wa-action')
    await expect(wa).toHaveAttribute('aria-disabled', 'true')
    const href = await wa.getAttribute('data-href')
    expect(href).toMatch(/^https:\/\/wa\.me\/5562998032440\?text=/)
    expect(decodeURIComponent(href!.split('text=')[1])).toContain('Cortador de grama')
    expect(await page.getByRole('dialog').locator('a[href*="wa.me"]').count()).toBe(0)
    await wa.click({ force: true })
    await expect(page.getByRole('dialog').getByText(/Modo demonstração: envio pelo WhatsApp desativado/)).toBeVisible()
    await page.waitForTimeout(300)
    expect(popups).toBe(0)
    expect(page.url()).not.toContain('wa.me')
    expect(w.external).toEqual([])
  })

  test('"Solicitar orçamento" no modal preenche o formulário', async ({ page }) => {
    await page.goto('/#equipamentos')
    await page.getByRole('button', { name: 'Detalhes de Andaime' }).click()
    await page.getByRole('dialog').getByRole('button', { name: 'Solicitar orçamento' }).click()
    await expect(page.getByRole('dialog')).toBeHidden()
    await expect(page.getByLabel('Equipamento', { exact: true })).toHaveValue('Andaime')
    await expect(page.getByLabel('Nome', { exact: true })).toBeFocused()
  })
})

test.describe('formulário demonstrativo', () => {
  test('valida campos obrigatórios e datas', async ({ page }) => {
    await page.goto('/#contato')
    await page.getByRole('button', { name: 'Simular pedido de orçamento' }).click()
    await expect(page.getByText('Informe seu nome (mínimo de 2 caracteres).')).toBeVisible()
    await expect(page.getByText('Selecione o equipamento.')).toBeVisible()
    await expect(page.getByText('Informe a data de início.')).toBeVisible()
    await expect(page.getByLabel('Nome', { exact: true })).toBeFocused()
    await expect(page.getByLabel('Nome', { exact: true })).toHaveAttribute('aria-invalid', 'true')
    await page.getByLabel('Nome', { exact: true }).fill('Teste Fictício')
    await page.getByLabel('Equipamento', { exact: true }).selectOption('Betoneira')
    await page.getByLabel('Início', { exact: true }).fill('2099-05-10')
    await page.getByLabel('Término', { exact: true }).fill('2099-05-01')
    await page.getByRole('button', { name: 'Simular pedido de orçamento' }).click()
    await expect(page.getByText('A data de término deve ser igual ou posterior ao início.')).toBeVisible()
    await expect(page.getByLabel('Término', { exact: true })).toBeFocused()
  })

  test('simula envio localmente, sem requisições, e reinicia', async ({ page }) => {
    const w = watch(page)
    const requests: string[] = []
    await page.goto('/#contato')
    page.on('request', (r) => requests.push(r.method() + ' ' + r.url()))
    await page.getByLabel('Nome', { exact: true }).fill('Teste Fictício')
    await page.getByLabel('Equipamento', { exact: true }).selectOption('Compactador de solo')
    await page.getByLabel('Início', { exact: true }).fill('2099-05-10')
    await page.getByLabel('Término', { exact: true }).fill('2099-05-12')
    await page.getByRole('button', { name: 'Simular pedido de orçamento' }).click()
    await expect(page.getByText('Pedido simulado com sucesso')).toBeVisible()
    const preview = page.getByTestId('quote-preview')
    await expect(preview).toContainText('Compactador de solo')
    await expect(preview).toContainText('10/05/2099 a 12/05/2099')
    await expect(preview).toContainText('Meu nome é Teste Fictício.')
    await page.locator('.quote__card').getByTestId('wa-action').click({ force: true })
    await expect(page.locator('.quote__card').getByText(/envio pelo WhatsApp desativado/)).toBeVisible()
    expect(requests.filter((r) => !r.startsWith('GET'))).toEqual([])
    expect(w.external).toEqual([])
    expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0)
    await page.getByRole('button', { name: 'Nova simulação' }).click()
    await expect(page.getByLabel('Nome', { exact: true })).toHaveValue('')
    await expect(page.getByLabel('Equipamento', { exact: true })).toHaveValue('')
  })

  test('botão "Consultar" do card preseleciona o equipamento', async ({ page }) => {
    await page.goto('/#equipamentos')
    await page.getByRole('button', { name: 'Consultar Betoneira' }).click()
    await expect(page.getByLabel('Equipamento', { exact: true })).toHaveValue('Betoneira')
    await expect(page.locator('#contato')).toBeInViewport()
  })
})

test.describe('movimento reduzido', () => {
  test.use({ reducedMotion: 'reduce' })
  test('conteúdo visível sem animações e sem parallax', async ({ page }) => {
    await page.goto('/')
    await page.locator('#sobre').scrollIntoViewIfNeeded()
    await expect(page.locator('#sobre [data-reveal]').first()).toHaveCSS('opacity', '1')
    const py = await page.locator('.hero__machine').evaluate((el) => el.style.getPropertyValue('--py'))
    expect(py).toBe('')
    const dur = await page.locator('.hero__title').evaluate((el) => getComputedStyle(el).animationDuration)
    expect(parseFloat(dur)).toBeLessThan(0.01)
  })
})

test.describe('acessibilidade automatizada (axe-core)', () => {
  test('página sem violações sérias/críticas (WCAG 2.1 A/AA)', async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-visible')))
    await page.waitForTimeout(1500)
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    const bad = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([])
  })
  test('modal aberto sem violações sérias/críticas', async ({ page }) => {
    await page.goto('/#equipamentos')
    await page.getByRole('button', { name: 'Detalhes de Betoneira' }).click()
    await page.waitForTimeout(500)
    const r = await new AxeBuilder({ page }).include('dialog').withTags(['wcag2a', 'wcag2aa']).analyze()
    const bad = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(bad.map((v) => v.id)).toEqual([])
  })
  test('estado de sucesso do formulário sem violações sérias/críticas', async ({ page }) => {
    await page.goto('/#contato')
    await page.getByLabel('Nome', { exact: true }).fill('Teste Fictício')
    await page.getByLabel('Equipamento', { exact: true }).selectOption('Betoneira')
    await page.getByLabel('Início', { exact: true }).fill('2099-05-10')
    await page.getByLabel('Término', { exact: true }).fill('2099-05-12')
    await page.getByRole('button', { name: 'Simular pedido de orçamento' }).click()
    await page.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-visible')))
    await page.waitForTimeout(900)
    const r = await new AxeBuilder({ page }).include('#contato').withTags(['wcag2a', 'wcag2aa']).analyze()
    const bad = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(bad.map((v) => v.id)).toEqual([])
    // BUG-003: verificação direta de contraste do selo (o axe não reportou este caso)
    const ratio = await page.locator('.badge--ok').evaluate((el) => {
      const rgb = (c: string) => (c.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number)
      const lum = (c: number[]) => {
        const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 })
        return 0.2126 * r + 0.7152 * g + 0.0722 * b
      }
      const fg = lum(rgb(getComputedStyle(el).color))
      const bg = lum(rgb(getComputedStyle(el.closest('.quote__card')!).backgroundColor))
      return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05)
    })
    expect(ratio).toBeGreaterThanOrEqual(4.5)
  })
})
