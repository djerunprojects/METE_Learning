import { expect, test } from '@playwright/test'
import { answerOne, closeToast, fresh } from './helpers'

/** Answers every question wrong where possible (the last option), so the recap has content. */
async function playAllWrong(page: import('@playwright/test').Page) {
  for (let i = 0; i < 10; i++) {
    const choices = page.locator('.lesson-body .choices > .choice')
    if ((await choices.count()) && !(await page.locator('.lesson-body .ordering').count())) await choices.last().click()
    else await answerOne(page)
    const submit = page.locator('.submit-row .primary')
    if ((await submit.isVisible()) && (await submit.isEnabled())) await submit.click()
    await page.locator('.feedback-next').click()
    if (i < 9) await expect(page.locator('.feedback-next')).toBeHidden()
  }
}

test.describe('Learning loop', () => {
  test('results list the missed questions, and "Practice these again" reviews just those', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/practice/diffusion')
    await closeToast(page)
    await playAllWrong(page)
    const recap = page.locator('.recap')
    await expect(recap).toBeVisible()
    const missed = await recap.locator('.mock-review-item').count()
    expect(missed).toBeGreaterThan(0)
    await expect(recap.locator('.mock-review-item').first()).toContainText('Answer:')
    await recap.getByRole('button', { name: 'Practice these again' }).click()
    await expect(page).toHaveURL(/#\/review$/)
    await expect(page.locator('.lesson-count')).toHaveText(`1/${Math.min(missed, 10)}`)
  })

  test('on phones, feedback slides up as a sheet at the bottom of the screen', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'phone layout')
    await fresh(page)
    await page.goto('/#/practice/diffusion')
    await closeToast(page)
    await answerOne(page)
    const submit = page.locator('.submit-row .primary')
    if ((await submit.isVisible()) && (await submit.isEnabled())) await submit.click()
    const feedback = page.locator('.feedback')
    await expect(feedback).toBeVisible()
    expect(await feedback.evaluate((e) => getComputedStyle(e).position)).toBe('fixed')
    await feedback.evaluate((e) => Promise.all(e.getAnimations().map((a) => a.finished)))
    const box = (await feedback.boundingBox())!
    expect(Math.round(box.y + box.height)).toBe(844)
  })

  test('lesson cards can be reached by tapping the progress dots', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/learn/diffusion')
    await closeToast(page)
    const dots = page.getByRole('tab')
    await expect(dots).toHaveCount(6)
    expect((await dots.first().boundingBox())!.height).toBeGreaterThanOrEqual(44)
    await page.getByRole('tab', { name: 'Key points' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Key points')
  })
})
