import { expect } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'

export const PROGRESS_KEY = 'mete-learning-progress'

/** Starts with a clean browser, or with the given saved progress. */
/** Progress of a learner past the first few lessons (Home shows everything). */
export const RETURNING = { version: 1, xp: 120, ranks: { 'classes-of-materials': 1 }, stats: { lessons: 3, perfect: 0, reviewsCleared: 0, goalDays: 0, bestStreak: 1, tools: [] } }

export async function fresh(page: Page, progress?: object) {
  await page.addInitScript(
    ([key, value]) => {
      if (sessionStorage.getItem('e2e-init')) return
      sessionStorage.setItem('e2e-init', '1')
      localStorage.clear()
      // Tests skip the first-run welcome unless they ask for it.
      if (!sessionStorage.getItem('e2e-welcome')) localStorage.setItem('mete-learning-welcomed', '1')
      if (value) localStorage.setItem(key, value)
    },
    [PROGRESS_KEY, progress ? JSON.stringify(progress) : ''] as const,
  )
}

export async function closeToast(page: Page) {
  const close = page.locator('.badge-toast button')
  if (await close.isVisible().catch(() => false)) await close.click()
}

/** Answers whatever question is on screen (any type) and submits it. */
export async function answerOne(page: Page, scope: Page | Locator = page) {
  // Wait until the question's answer controls are on screen (diagrams render a moment later).
  await scope.locator('.region-label[role="radio"], .matching, .ordering, .choice').first().waitFor()
  const regions = scope.locator('.region-label[role="radio"]')
  if (await regions.count()) {
    await regions.first().click()
    return
  }
  if (await scope.locator('.matching').count()) {
    const cols = scope.locator('.matching-col')
    const n = await cols.nth(0).locator('button').count()
    for (let i = 0; i < n; i++) {
      await cols.nth(0).locator('button').nth(i).click()
      await cols.nth(1).locator('button').nth(i).click()
    }
    return
  }
  if (await scope.locator('.ordering').count()) {
    const pool = scope.locator('.order-pool .choice:not(.is-used)')
    while (await pool.count()) await pool.first().click()
    return
  }
  await scope.locator('.choice').first().click()
}

/** Plays a whole practice or review session and returns on the results screen. */
export async function playQuiz(page: Page) {
  for (let i = 0; i < 60; i++) {
    const results = page.getByRole('button', { name: 'See results' })
    const cont = page.getByRole('button', { name: 'Continue' })
    if (await results.isVisible()) {
      await results.click()
      await expect(page.locator('.results')).toBeVisible()
      return
    }
    if (await cont.isVisible()) {
      await cont.click()
      // Wait for the next question to replace the feedback before answering it.
      await expect(page.locator('.feedback-next')).toBeHidden()
      continue
    }
    await answerOne(page)
    const submit = page.locator('.submit-row .primary')
    if ((await submit.isVisible()) && (await submit.isEnabled())) await submit.click()
    await expect(page.locator('.feedback-next')).toBeVisible()
  }
  throw new Error('The quiz did not finish')
}

/** No sideways scrolling and no tap target under 44px in the main content. */
export async function layoutIssues(page: Page) {
  return page.evaluate(() => {
    const issues: string[] = []
    if (document.documentElement.scrollWidth > window.innerWidth + 1) issues.push(`page scrolls sideways (${document.documentElement.scrollWidth}px)`)
    for (const el of document.querySelectorAll('main button, main a, main select, header button')) {
      const r = el.getBoundingClientRect()
      if (r.width && (r.height < 44 || r.width < 44)) issues.push(`small target "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}" ${Math.round(r.width)}x${Math.round(r.height)}`)
    }
    return issues
  })
}

/** Opens a main section the way a user would: top tabs on wide screens, the bottom bar (or its More sheet) on phones. */
export async function openTab(page: Page, name: 'Home' | 'Skill tree' | 'My skills' | 'Library' | 'Tools' | 'Case studies' | 'Settings') {
  const top = page.getByRole('navigation', { name: 'Sections', exact: true })
  if (await top.isVisible()) {
    await top.getByRole('button', { name, exact: true }).click()
    return
  }
  const bottom = page.getByRole('navigation', { name: 'Sections (phone)' })
  const short: Record<string, string> = { 'Skill tree': 'Tree', 'My skills': 'Skills' }
  const direct = bottom.getByRole('button', { name: short[name] ?? name, exact: true })
  if (await direct.count()) {
    await direct.click()
    return
  }
  await bottom.getByRole('button', { name: 'More' }).click()
  await page.getByRole('dialog', { name: 'More sections' }).getByRole('button', { name, exact: true }).click()
}

/** The tab marked as the current page, on either layout. */
export function currentTab(page: Page) {
  return page.locator('nav[aria-label^="Sections"]:visible .is-active')
}
