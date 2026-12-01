import { expect, test } from '@playwright/test'
import { answerOne, closeToast, fresh, PROGRESS_KEY } from './helpers'

test.describe('Navigation and keyboard', () => {
  test('every screen has its own tab title, and focus moves to the new heading', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/home')
    await expect(page).toHaveTitle('METE Learning')
    await closeToast(page)
    for (const [hash, title] of [
      ['#/tree', 'Skill tree · METE Learning'],
      ['#/courses/mete303', 'METE 303 Mechanical Behavior of Materials · METE Learning'],
      ['#/tools/xrd', 'XRD pattern simulator · METE Learning'],
      ['#/library/chapter/fe-c-diagram', 'The Fe–C Diagram · METE Learning'],
      ['#/library/material/ti-6al-4v', /Ti-6Al-4V.* · METE Learning/],
      ['#/cases/pump-shaft', 'The cracked pump shaft · METE Learning'],
    ] as const) {
      await page.evaluate((h) => (window.location.hash = h), hash)
      await expect(page).toHaveTitle(title)
    }
    await expect(page.locator('h1')).toBeFocused()
  })

  test('the skip link moves focus to the page heading', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/skills')
    await closeToast(page)
    await page.keyboard.press('Tab')
    await expect(page.getByRole('button', { name: 'Skip to content' })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('h1')).toBeFocused()
  })

  test('quiz questions can be answered with the keyboard', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard shortcuts are for computers')
    await fresh(page)
    await page.goto('/#/practice/diffusion')
    await expect(page.locator('.lesson-body h1')).toBeVisible()
    for (let i = 0; i < 10; i++) {
      // Matching, ordering and diagram questions need the mouse; skip past them with a click.
      const options = await page.locator('.lesson-body .choices > .choice').count()
      if (await page.locator('.lesson-body .ordering').count()) {
        // Place every step by its number, then check.
        for (let k = 1; k <= options; k++) await page.keyboard.press(String(k))
        await page.keyboard.press('Enter')
      } else if (options) {
        await page.keyboard.press('1')
        if (await page.locator('.submit-row .primary').isVisible()) await page.keyboard.press('Enter')
      } else {
        await answerOne(page)
        const submit = page.locator('.submit-row .primary')
        if (await submit.isVisible()) await submit.click()
      }
      await expect(page.locator('.feedback-next')).toBeVisible()
      await page.keyboard.press('Enter')
      if (i < 9) await expect(page.locator('.feedback-next')).toBeHidden()
    }
    await expect(page.locator('.results')).toBeVisible()
    const saved = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}'), PROGRESS_KEY)
    expect(saved.stats.lessons).toBe(1)
  })
})
