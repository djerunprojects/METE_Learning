import { expect, test } from '@playwright/test'
import { answerOne, closeToast, fresh, playQuiz, PROGRESS_KEY } from './helpers'

test.describe('Course paths', () => {
  test('switch from the tree, add a course to My courses and see it on Home', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/tree')
    await closeToast(page)
    await page.getByRole('navigation', { name: 'Skill tree views' }).getByRole('button', { name: 'Course paths' }).click()
    await expect(page).toHaveURL(/#\/courses$/)
    await expect(page.getByRole('heading', { level: 2, name: 'Technical electives' })).toBeVisible()
    await page.getByRole('searchbox').fill('303')
    await page.locator('.course-card', { hasText: 'Mechanical Behavior of Materials' }).locator('.course-open').click()
    await expect(page).toHaveURL(/#\/courses\/mete303$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mechanical Behavior of Materials')
    await page.getByRole('button', { name: 'Add to my courses' }).click()
    await expect(page.getByRole('button', { name: 'In my courses' })).toHaveAttribute('aria-pressed', 'true')
    const saved = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}'), PROGRESS_KEY)
    expect(saved.courses).toEqual(['mete303'])
    await page.getByRole('navigation', { name: 'Sections' }).getByRole('button', { name: 'Home', exact: true }).click()
    await expect(page.locator('.home-course')).toContainText('METE 303')
  })

  test('a skill that is locked in the tree can be started from a course page', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/courses/mete472')
    await closeToast(page)
    const row = page.locator('.course-skill', { hasText: 'Forms of Corrosion' })
    await expect(row).toContainText('Locked in the tree')
    await row.getByRole('button', { name: /Start/ }).click()
    await expect(page).toHaveURL(/#\/learn\/forms-of-corrosion\?practice/)
  })

  test('exam practice mixes the course skills and returns to the course', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/courses/mete303')
    await closeToast(page)
    await page.getByRole('button', { name: 'Exam practice' }).click()
    await expect(page).toHaveURL(/#\/exam\/mete303$/)
    await playQuiz(page)
    await expect(page).toHaveURL(/#\/results/)
    await expect(page.locator('.results')).toContainText('METE 303 exam practice')
    const saved = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}'), PROGRESS_KEY)
    expect(saved.xp).toBeGreaterThanOrEqual(0)
    expect(saved.ranks ?? {}).toEqual({})
    await page.locator('.results').getByRole('button', { name: 'Back to course' }).click()
    await expect(page).toHaveURL(/#\/courses\/mete303$/)
  })

  test('an unknown course shows Page not found', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/courses/mete999')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/not found/i)
  })
})

test.describe('Course study tools', () => {
  test('the cheat sheet lists every skill with key points, formulas and terms', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/courses/mete303')
    await closeToast(page)
    await page.getByRole('button', { name: 'Cheat sheet' }).click()
    await expect(page).toHaveURL(/#\/courses\/mete303\/sheet$/)
    await expect(page.locator('.sheet-section')).toHaveCount(7)
    await expect(page.locator('.sheet-formula').first()).toBeVisible()
    await expect(page.getByRole('button', { name: 'Print or save as PDF' })).toBeVisible()
  })

  test('a mock exam runs without feedback, keeps answers when moving around, then scores and saves', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/courses/mete472')
    await closeToast(page)
    await page.getByRole('button', { name: 'Mock exam' }).click()
    await expect(page).toHaveURL(/#\/mock\/mete472$/)
    await page.getByRole('radio', { name: '20 questions' }).click()
    await page.getByRole('button', { name: 'Start the mock exam' }).click()

    // Answer question 1, flag question 2, then come back: the answer is still marked.
    await answerOne(page, page.locator('.mock-question:not([hidden])'))
    await expect(page.locator('.feedback')).toHaveCount(0)
    await page.getByRole('button', { name: 'Next' }).click()
    await page.getByRole('button', { name: 'Flag' }).click()
    await page.getByRole('button', { name: 'Question 1, answered' }).click()
    await expect(page.getByRole('button', { name: 'Question 2, not answered, flagged' })).toBeVisible()

    // Submit early: unanswered questions are counted and the learner is asked first.
    await page.getByRole('button', { name: 'Submit exam now' }).click()
    await expect(page.getByRole('alert')).toContainText('19 questions are not answered')
    await page.getByRole('button', { name: 'Submit and see results' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/of 20 correct/)
    await expect(page.locator('.mock-review-item')).toHaveCount(20)
    const saved = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}'), PROGRESS_KEY)
    expect(saved.mocks.mete472.length).toBe(1)
    expect(saved.mocks.mete472[0].total).toBe(20)

    await page.getByRole('button', { name: 'Back to course' }).click()
    await expect(page).toHaveURL(/#\/courses\/mete472$/)
    await expect(page.locator('.course-mocks')).toContainText('1 taken')
  })
})
