import { expect, test } from '@playwright/test'
import { closeToast, fresh, PROGRESS_KEY } from './helpers'

test.describe('Phone navigation, tree list and welcome', () => {
  test('phones use a bottom tab bar with a More sheet; computers keep the top tabs', async ({ page, isMobile }) => {
    await fresh(page)
    await page.goto('/#/home')
    await closeToast(page)
    const bottom = page.getByRole('navigation', { name: 'Sections (phone)' })
    if (!isMobile) {
      await expect(bottom).toBeHidden()
      await expect(page.getByRole('navigation', { name: 'Sections', exact: true })).toBeVisible()
      return
    }
    await expect(page.getByRole('navigation', { name: 'Sections', exact: true })).toBeHidden()
    await bottom.getByRole('button', { name: 'More' }).click()
    const sheet = page.getByRole('dialog', { name: 'More sections' })
    await expect(sheet).toBeVisible()
    await sheet.getByRole('button', { name: 'Tools' }).click()
    await expect(page).toHaveURL(/#\/tools$/)
    await expect(sheet).toBeHidden()
    await expect(bottom.getByRole('button', { name: 'More' })).toHaveClass(/is-active/)
  })

  test('the skill tree can be shown as a list with the next skill highlighted', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/tree')
    await closeToast(page)
    await page.getByRole('radio', { name: 'List' }).click()
    const next = page.locator('.tree-row.is-next')
    await expect(next).toHaveCount(1)
    await expect(next).toContainText('Classes of Materials')
    await expect(next).toContainText('Up next')
    await next.click()
    await expect(page.getByRole('dialog')).toBeVisible()
    // The choice is remembered.
    await page.reload()
    await expect(page.getByRole('radio', { name: 'List' })).toHaveAttribute('aria-checked', 'true')
  })

  test('a brand-new learner sees the welcome once and can pick courses and a goal', async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem('e2e-welcome', '1'))
    await fresh(page)
    await page.goto('/#/home')
    const dialog = page.getByRole('dialog', { name: /Learn materials engineering/ })
    await expect(dialog).toBeVisible()
    // The page behind the welcome cannot be reached while it is open.
    await expect(page.locator('main.home')).toHaveAttribute('inert', '')
    const box = page.locator('.welcome')
    await box.getByRole('button', { name: 'Next' }).click()
    await box.getByRole('checkbox', { name: /METE 303/ }).check()
    await box.getByRole('button', { name: 'Next (1 chosen)' }).click()
    await box.getByRole('radio', { name: '5 a day' }).click()
    await box.getByRole('button', { name: 'Start learning' }).click()
    await expect(page.getByRole('dialog')).toHaveCount(0)
    const saved = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}'), PROGRESS_KEY)
    expect(saved.courses).toEqual(['mete303'])
    expect(saved.dailyGoal).toBe(5)
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Good (morning|afternoon|evening)/)
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })
})
