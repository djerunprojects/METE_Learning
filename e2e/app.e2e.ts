import { expect, test } from '@playwright/test'
import { closeToast, fresh, layoutIssues, playQuiz, PROGRESS_KEY } from './helpers'

test.describe('METE Learning', () => {
  test('home loads without errors', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    await fresh(page)
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Good (morning|afternoon|evening)/)
    await expect(page.locator('.home-fact-text')).not.toBeEmpty()
    await expect(page.locator('.home-picks')).toBeVisible()
    await expect(page.locator('.site-footer')).toContainText('Mustafa Egemen Şahin')
    expect(errors).toEqual([])
  })

  test('first skill: read the lesson, practice and save XP', async ({ page }) => {
    await fresh(page)
    await page.goto('/')
    await page.locator('.home-continue .primary').click()
    await expect(page).toHaveURL(/#\/learn\/classes-of-materials\?practice/)
    for (let i = 0; i < 6; i++) {
      const startPractice = page.getByRole('button', { name: 'Start practice' })
      if (await startPractice.isVisible()) break
      await page.getByRole('button', { name: 'Next' }).click()
    }
    await page.getByRole('button', { name: 'Start practice' }).click()
    await expect(page).toHaveURL(/#\/practice\/classes-of-materials/)
    await playQuiz(page)
    await expect(page).toHaveURL(/#\/results/)
    const saved = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}'), PROGRESS_KEY)
    expect(saved.xp).toBeGreaterThan(0)
    expect(saved.stats.lessons).toBe(1)
    await page.locator('.results').getByRole('button', { name: /Back to/ }).click()
    await expect(page).toHaveURL(/#\/home/)
  })

  test('mistake review plays and updates the list', async ({ page }) => {
    await fresh(page, { version: 1, ranks: { 'classes-of-materials': 1 }, mistakes: ['com-001', 'com-002'] })
    await page.goto('/#/review')
    await playQuiz(page)
    await expect(page.locator('.results')).toContainText(/mistakes cleared|left to review/)
  })

  test('back and forward move between screens; deep links open directly', async ({ page }) => {
    await fresh(page)
    await page.goto('/')
    await closeToast(page)
    await page.getByRole('navigation', { name: 'Sections' }).getByRole('button', { name: 'Library', exact: true }).click()
    await expect(page).toHaveURL(/#\/library$/)
    await page.getByRole('navigation', { name: 'Sections' }).getByRole('button', { name: 'Tools', exact: true }).click()
    await expect(page).toHaveURL(/#\/tools$/)
    await page.locator('.tool-card', { hasText: 'Phase diagram' }).click()
    await expect(page).toHaveURL(/#\/tools\/phase$/)
    await page.getByRole('radio', { name: /Fe–Fe₃C/ }).click()
    await expect(page).toHaveURL(/#\/tools\/phase\/fe-c$/)
    await page.goBack()
    await expect(page).toHaveURL(/#\/tools$/)
    await page.goBack()
    await expect(page).toHaveURL(/#\/library$/)
    await page.goForward()
    await expect(page.getByRole('heading', { name: 'Tools', level: 1 })).toBeVisible()

    await page.goto('/#/library/chapter/fe-c-diagram')
    await expect(page.locator('.chapter h1')).toContainText(/Fe/)
    await page.reload()
    await expect(page.locator('.chapter h1')).toContainText(/Fe/)
    await page.goto('/#/tools/compare?m=steel-1020,ti-6al-4v')
    await expect(page.locator('.compare-names')).toContainText('Ti-6Al-4V')
  })

  test('Tools and Case studies have their own tabs; old case links redirect', async ({ page }) => {
    await fresh(page)
    await page.goto('/')
    await closeToast(page)
    await page.getByRole('navigation', { name: 'Sections' }).getByRole('button', { name: 'Case studies', exact: true }).click()
    await expect(page).toHaveURL(/#\/cases$/)
    await expect(page.getByRole('navigation', { name: 'Sections' }).getByRole('button', { name: 'Case studies', exact: true })).toHaveAttribute('aria-current', 'page')
    await page.locator('.chapter-list button').first().click()
    await expect(page).toHaveURL(/#\/cases\/[a-z0-9-]+$/)
    await page.getByRole('navigation', { name: 'Sections' }).getByRole('button', { name: 'Tools', exact: true }).click()
    await expect(page.locator('.tools-grid')).toBeVisible()
    await page.goBack()
    await expect(page).toHaveURL(/#\/cases\/[a-z0-9-]+$/)
    await expect(page.locator('.library-features')).toHaveCount(0)
    await page.goto('/#/library/cases/pump-shaft')
    await expect(page).toHaveURL(/#\/cases\/pump-shaft$/)
    await page.goto('/#/library')
    await expect(page.locator('.library-features .topic-card')).toHaveCount(3)
  })

  test('leaving a lesson with Back asks first', async ({ page }) => {
    await fresh(page, { version: 1, ranks: { 'classes-of-materials': 1 }, lastPlayed: { 'classes-of-materials': '2026-01-01T00:00:00Z' } })
    await page.goto('/#/home')
    await closeToast(page)
    await page.locator('.home-continue .primary').click()
    await expect(page).toHaveURL(/#\/practice\//)
    page.once('dialog', (d) => d.dismiss())
    await page.goBack()
    await expect(page).toHaveURL(/#\/practice\//)
    await expect(page.locator('.prompt')).toBeVisible()
    page.once('dialog', (d) => d.accept())
    await page.goBack()
    await expect(page).toHaveURL(/#\/home/)
  })

  test('unknown addresses show Page not found', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/library/chapter/no-such-chapter')
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
    await page.goto('/#/nowhere')
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
    await page.getByRole('button', { name: 'Go to Home' }).click()
    await expect(page).toHaveURL(/#\/home/)
  })

  test('search opens a result', async ({ page }) => {
    await fresh(page)
    await page.goto('/')
    await closeToast(page)
    await page.getByRole('button', { name: 'Search everything' }).click()
    await page.getByRole('searchbox', { name: 'Search everything' }).fill('titanium')
    const materialsGroup = page.locator('.search-group').filter({ has: page.locator('.search-group-title', { hasText: /^\s*Materials\s*\d+$/ }) })
    await materialsGroup.locator('.search-result').first().click()
    await expect(page).toHaveURL(/#\/library\/material\//)
    await expect(page.locator('.search-overlay')).toHaveCount(0)
  })

  test('the four tools render and respond', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/tools/compare')
    await expect(page.locator('.compare-card').first()).toBeVisible()
    await page.goto('/#/tools/chart')
    await expect(page.locator('.ashby .marker').first()).toBeVisible()
    await page.locator('.guide-controls select').selectOption('0')
    await expect(page.locator('.guide-explain')).toContainText('E/ρ')
    await page.goto('/#/tools/phase/cu-ni')
    await expect(page.locator('.explorer-panel')).toContainText('Two phases')
    await page.getByLabel(/Temperature/).fill('1500')
    await expect(page.locator('.explorer-panel')).toContainText('One phase')
    await page.goto('/#/tools/ttt')
    await page.getByRole('radio', { name: /Continuous/ }).click()
    await page.getByRole('button', { name: /Water quench/ }).click()
    await expect(page.locator('.explorer-panel')).toContainText('Martensite')
    const saved = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}'), PROGRESS_KEY)
    expect(saved.stats.tools.sort()).toEqual(['chart', 'compare', 'phase', 'ttt'])
  })

  test('the hardenability, Ellingham, XRD and crack growth tools respond', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/tools/ellingham')
    await closeToast(page)
    await expect(page.locator('.compare-card h2').first()).toContainText('can reduce FeO above about')
    await page.getByLabel('Reducing agent').selectOption('al2o3')
    await page.getByLabel('Oxide to reduce').selectOption('cr2o3')
    await expect(page.locator('.compare-card h2').first()).toContainText('at every temperature')

    await page.goto('/#/tools/jominy')
    await expect(page.locator('.chart-legend li')).toHaveCount(3)
    await page.getByRole('checkbox', { name: /1080/ }).check()
    await expect(page.locator('.chart-legend')).toContainText('1080')

    await page.goto('/#/tools/xrd')
    await expect(page.locator('.ell-table tbody tr').first()).toContainText('(110)')
    await page.getByRole('radio', { name: 'Face-centered cubic' }).click()
    await expect(page.locator('.ell-table tbody tr').first()).toContainText('(111)')

    await page.goto('/#/tools/fatigue-crack')
    await expect(page.locator('.compare-card h2').first()).toContainText('Life:')
  })

  test('the new tools render and respond', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/tools/stress-strain')
    await expect(page.locator('.ss-svg .curve-line')).toHaveCount(3)
    await page.getByRole('radio', { name: 'Resilience' }).click()
    await page.getByRole('button', { name: /Zoom to elastic region/ }).click()
    await expect(page.locator('.explorer-panel')).toContainText('Resilience')

    await page.goto('/#/tools/unit-cell')
    await expect(page.locator('.cell-atom')).toHaveCount(14)
    await page.getByRole('radio', { name: 'BCC' }).click()
    await expect(page.locator('.cell-atom')).toHaveCount(9)
    await page.getByRole('button', { name: '(1 1 0)' }).click()
    await expect(page.locator('.explorer-panel')).toContainText('Plane (1 1 0)')
    await page.getByRole('textbox', { name: /^Direction/ }).fill('1 -1 1')
    await expect(page.locator('.miller-dir')).toHaveCount(2)
    await page.getByRole('button', { name: 'Turn right' }).click()

    await page.goto('/#/tools/diffusion')
    const depth = async () => Number((await page.locator('.explorer-panel h2').textContent())!.match(/[\d.]+/)![0])
    const before = await depth()
    await page.getByLabel(/Temperature/).fill('1050')
    expect(await depth()).toBeGreaterThan(before)
    await page.getByRole('button', { name: /Keep this profile/ }).click()
    await expect(page.locator('.cool-path.is-kept')).toHaveCount(2)

    await page.goto('/#/tools/composite')
    await expect(page.locator('.explorer-panel')).toContainText('Stiffness along the fibers')
    await page.getByLabel('Matrix').selectOption('al-6061')
    await expect(page.locator('.explorer-panel')).toContainText('6061')
    const saved = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}'), PROGRESS_KEY)
    expect(saved.stats.tools.sort()).toEqual(['cell', 'composite', 'diffusion', 'stress'])
  })

  test('settings: theme, text size, backup, restore and reset', async ({ page }) => {
    await fresh(page, { version: 1, xp: 345 })
    await page.goto('/#/settings')
    await closeToast(page)
    await page.getByRole('radio', { name: 'Dark' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await page.getByRole('radio', { name: 'Larger' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-text', 'larger')
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

    const download = page.waitForEvent('download')
    await page.getByRole('button', { name: 'Download backup' }).click()
    const file = await (await download).path()
    const backup = (await import('node:fs')).readFileSync(file, 'utf8')
    expect(JSON.parse(backup).xp).toBe(345)

    page.once('dialog', (d) => d.accept())
    await page.locator('input[type=file]').setInputFiles({ name: 'p.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ version: 1, xp: 999 })) })
    await expect(page.locator('.settings-msg')).toHaveText('Progress restored.')
    await expect(page.locator('.player-bar')).toContainText('999 XP')

    await page.getByRole('button', { name: 'Reset progress' }).click()
    await page.getByRole('button', { name: 'Yes, delete everything' }).click()
    await expect(page.locator('.player-bar')).toContainText('0 XP')
  })

  test('a crash shows the error page and recovers', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/skills')
    await closeToast(page)
    await page.evaluate(() => localStorage.setItem('mete-learning-test-crash', '1'))
    await page.locator('.tab', { hasText: 'Home' }).click()
    await expect(page.getByRole('heading', { name: 'Something went wrong on this page' })).toBeVisible()
    await expect(page.locator('.player-bar')).toBeVisible()
    await page.evaluate(() => localStorage.removeItem('mete-learning-test-crash'))
    await page.getByRole('button', { name: 'Try again' }).click()
    await expect(page.locator('.home-fact')).toBeVisible()
  })

  test('if the questions fail to download, the page says so and Try again recovers', async ({ page }) => {
    await fresh(page)
    let block = true
    await page.route(/\/assets\/bank-.*\.js$/, (route) => (block ? route.abort() : route.continue()))
    await page.goto('/#/practice/classes-of-materials')
    await expect(page.getByRole('heading', { name: 'Couldn’t load this page' })).toBeVisible()
    block = false
    await page.getByRole('button', { name: 'Try again' }).click()
    await expect(page.locator('.prompt')).toBeVisible()
  })

  test('unreadable saved data is kept and offered in Settings', async ({ page }) => {
    await page.addInitScript(() => {
      if (sessionStorage.getItem('e2e-init')) return
      sessionStorage.setItem('e2e-init', '1')
      localStorage.clear()
      localStorage.setItem('mete-learning-progress', '{not json')
    })
    await page.goto('/#/settings')
    await expect(page.getByRole('heading', { name: 'Unreadable saved data' })).toBeVisible()
    expect(await page.evaluate(() => localStorage.getItem('mete-learning-progress-unreadable'))).toBe('{not json')
  })

  test('main screens have no sideways scrolling or small tap targets', async ({ page }) => {
    await fresh(page)
    for (const path of ['/#/home', '/#/tree', '/#/skills', '/#/library', '/#/tools', '/#/tools/chart', '/#/tools/phase/fe-c', '/#/tools/ttt', '/#/tools/stress-strain', '/#/tools/unit-cell', '/#/tools/diffusion', '/#/tools/composite', '/#/tools/ellingham', '/#/tools/jominy', '/#/tools/xrd', '/#/tools/fatigue-crack', '/#/cases', '/#/courses', '/#/courses/mete303', '/#/courses/mete303/sheet', '/#/mock/mete303', '/#/settings']) {
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      await closeToast(page)
      expect(await layoutIssues(page), path).toEqual([])
    }
  })
})
