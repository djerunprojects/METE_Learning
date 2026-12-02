import { expect, test } from '@playwright/test'
import { RETURNING, fresh, layoutIssues } from './helpers'

// Home's "Your microstructure": one grain per skill, grain cards, the week strip and the cover story.
test.describe('Home microstructure', () => {
  test('shows the specimen and opens a grain card from the keyboard', async ({ page }) => {
    await fresh(page, { ...RETURNING, sessions: { 'classes-of-materials': 4 } })
    await page.goto('/#/home')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('1 of 96 grains etched.')
    await expect(page.locator('.home-plate-caption')).toContainText('1/96 etched')
    await expect(page.locator('.home-milestone')).toContainText('1 more session on Classes of Materials and its grain grows facets')
    await expect(page.locator('.home-week li')).toHaveCount(7)

    const canvas = page.locator('.specimen-canvas')
    await canvas.focus()
    await page.keyboard.press('Enter')
    const card = page.getByRole('dialog', { name: 'Classes of Materials' })
    await expect(card).toBeVisible()
    await expect(card).toContainText('Learned · 4 sessions')
    await expect(card.locator('.grain-ladder li.is-next')).toContainText('Facets')
    await page.keyboard.press('Escape')
    await expect(card).toHaveCount(0)
    await expect(canvas).toBeFocused()

    // Arrow keys move to another grain; clicking a grain opens its card too.
    await page.keyboard.press('ArrowRight')
    await expect(page.locator('#specimen-live')).not.toBeEmpty()
    const box = (await canvas.boundingBox())!
    await canvas.click({ position: { x: box.width * 0.5, y: box.height * 0.97 } })
    await expect(page.locator('.grain-card')).toBeVisible()
    await expect(page.locator('.grain-card')).toContainText('Locked')
    await page.locator('.grain-card').evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)))
    expect(await layoutIssues(page)).toEqual([])
  })

  test('the card starts practice and the cover story shows a credited micrograph', async ({ page }) => {
    await fresh(page, { ...RETURNING, ranks: { 'classes-of-materials': 1, 'processing-structure-properties': 1, 'materials-data-units': 1, 'atomic-bonding': 1, 'crystal-structures': 1, 'defects-dislocations': 1 } })
    await page.goto('/#/home')
    await expect(page.locator('.home-continue h2')).toHaveText('Microstructure & Grains')
    await expect(page.locator('.home-cover-photo img')).toBeVisible()
    await expect(page.locator('.home-cover-photo figcaption')).toContainText('DoITPoMS')
    await page.locator('.specimen-canvas').focus()
    await page.keyboard.press('Enter')
    await page.locator('.grain-card').getByRole('button', { name: 'Practice' }).click()
    await expect(page).toHaveURL(/#\/practice\/classes-of-materials/)
  })
})
