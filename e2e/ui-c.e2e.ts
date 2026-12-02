import { expect, test } from '@playwright/test'
import { fresh, openTab, RETURNING } from './helpers'

test.describe('Reading, tools and details', () => {
  test('search shows popular pages before typing and supports arrow keys', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/home')
    await page.getByRole('button', { name: 'Search everything' }).click()
    const panel = page.getByRole('dialog', { name: 'Search' })
    await expect(panel.getByRole('button', { name: 'Phase diagram explorer' })).toBeVisible()
    await panel.getByRole('combobox').fill('martensite')
    await expect(panel.locator('.search-result').first()).toBeVisible()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await expect(panel.locator('#search-opt-1')).toHaveAttribute('aria-selected', 'true')
    await page.keyboard.press('ArrowUp')
    await expect(panel.locator('#search-opt-0')).toHaveAttribute('aria-selected', 'true')
    await page.keyboard.press('Enter')
    await expect(panel).toBeHidden()
  })

  test('chapters show reading time and a contents list on wide screens, and Home offers to continue', async ({ page, isMobile }) => {
    await fresh(page, RETURNING)
    await page.goto('/#/library/chapter/fe-c-diagram')
    await expect(page.locator('.chapter .lesson-node')).toContainText('min read')
    const toc = page.getByRole('navigation', { name: 'On this page' })
    if (isMobile) {
      await expect(toc).toBeHidden()
    } else {
      await toc.getByRole('button', { name: 'Key terms' }).click()
      await expect(toc.getByRole('button', { name: 'Key terms' })).toHaveAttribute('aria-current', 'location')
    }
    await openTab(page, 'Home')
    const card = page.locator('.home-pick', { hasText: 'Continue reading' })
    await expect(card).toBeVisible()
    await card.click()
    await expect(page).toHaveURL(/chapter\/fe-c-diagram/)
  })

  test('on phones, tool charts open full screen', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'phone layout')
    await fresh(page)
    await page.goto('/#/tools/phase/fe-c')
    await page.getByRole('button', { name: 'Full screen' }).click()
    const frame = page.locator('.explorer-chart.is-full')
    await expect(frame).toBeVisible()
    const box = (await frame.boundingBox())!
    expect(Math.round(box.width)).toBe(390)
    expect(Math.round(box.height)).toBe(844)
    await page.keyboard.press('Escape')
    await expect(frame).toHaveCount(0)
  })

  test('badge groups have icons', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/skills')
    await expect(page.locator('.ach-group-title svg')).toHaveCount(5)
  })
  test('the micrograph gallery shows credited real images', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/library/gallery')
    await expect(page.getByRole('heading', { level: 1, name: 'Micrograph gallery' })).toBeVisible()
    const first = page.locator('.gallery-item img').first()
    await expect(first).toBeVisible()
    expect(await first.evaluate((i: HTMLImageElement) => i.decode().then(() => i.naturalWidth))).toBeGreaterThan(0)
    await expect(page.locator('.gallery-item figcaption').first()).toContainText('CC BY-NC-SA')
  })
  test('a case study step shows a real micrograph with its credit', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/cases/brittle-forging')
    await page.getByRole('button', { name: 'Start the investigation' }).click()
    await page.locator('main button', { hasText: 'Brittle fracture' }).click()
    await page.locator('main button', { hasText: 'Next step' }).click()
    const img = page.locator('.photo-figure img')
    await expect(img).toBeVisible()
    expect(await img.evaluate((i: HTMLImageElement) => i.decode().then(() => i.naturalWidth))).toBeGreaterThan(0)
    await expect(page.locator('.photo-figure figcaption')).toContainText('CC BY-NC-SA 4.0')
  })
  test('label-the-diagram questions show letters and are answered by matching', async ({ page }) => {
    await fresh(page, { version: 1, ranks: { 'classes-of-materials': 1 }, mistakes: ['cv-23'] })
    await page.goto('/#/review')
    await expect(page.locator('.lesson-body .region-label.is-static')).toHaveCount(5)
    const names = ['Chill zone', 'Columnar grains', 'Equiaxed grains', 'Shrinkage pipe', 'Gas pores']
    const cols = page.locator('.matching-col')
    for (const [i, name] of names.entries()) {
      await cols.nth(0).locator('.match-item').nth(i).click()
      await cols.nth(1).locator('.match-item', { hasText: name }).click()
    }
    // Matching checks itself once every pair is placed.
    await expect(page.locator('.feedback')).toContainText(/correct/i)
    await expect(page.locator('.matching-col').nth(0).locator('.match-item.is-correct')).toHaveCount(5)
  })
  test('motion: tab highlight slides, and nothing animates with reduced motion', async ({ page, isMobile }) => {
    await fresh(page)
    await page.goto('/#/home')
    if (isMobile) {
      const ind = page.locator('.bottom-indicator')
      await expect(ind).toBeVisible()
      expect(await ind.evaluate((e) => getComputedStyle(e).transitionDuration)).toBe('0.26s')
    }
    await page.emulateMedia({ reducedMotion: 'reduce' })
    // Load the Library as a new page (changing only the hash while the app starts up can race with its first route).
    await page.goto('about:blank')
    await page.goto('/#/library')
    // The Library is loaded on demand, which can take a moment on a slow machine.
    await expect(page.getByRole('heading', { level: 1, name: 'Library' })).toBeVisible({ timeout: 15000 })
    await expect(page.locator('.library-features .topic-card').first()).toBeVisible()
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
  })
  test('Home stays minimal for new learners and fills in later', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/home')
    await expect(page.locator('.home-continue')).toContainText('Start here')
    await expect(page.locator('.home-progress-line')).toHaveCount(0)
    await expect(page.locator('.home-summary')).toBeVisible()

    await page.evaluate((p) => localStorage.setItem('mete-learning-progress', JSON.stringify(p)), RETURNING)
    await page.reload()
    await expect(page.locator('.home-progress-line')).toContainText('skills learned')
    await expect(page.locator('.home-picks')).toBeVisible()
    await expect(page.locator('.home-more-note')).toHaveCount(0)
  })
  test('bone and implant stiffness tool rates stress shielding', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/tools/bone-implant')
    await expect(page.getByRole('heading', { level: 1, name: 'Bone and implant stiffness' })).toBeVisible()
    await expect(page.locator('.risk')).toHaveText('High')
    await page.getByRole('combobox', { name: 'Implant material' }).selectOption('cf-peek')
    await expect(page.locator('.risk')).toHaveText('Low')
  })
})
