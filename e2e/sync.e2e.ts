import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { closeToast, fresh, PROGRESS_KEY } from './helpers'

const CLOUD_KEY = 'mete-learning-test-cloud'

/** Turns on the fake cloud (instead of Firebase), holding progress "from another device". */
async function withTestCloud(page: Page, cloud: object) {
  await page.addInitScript(
    ([key, value]) => {
      if (sessionStorage.getItem('e2e-sync')) return
      sessionStorage.setItem('e2e-sync', '1')
      localStorage.setItem('mete-learning-test-sync', '1')
      localStorage.setItem(key, value)
    },
    [CLOUD_KEY, JSON.stringify(cloud)] as const,
  )
}

const read = (page: Page, key: string) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), key)

test.describe('Sync across devices', () => {
  test('is offered in Settings, signed out by default', async ({ page }) => {
    await fresh(page)
    await page.goto('/#/settings')
    await expect(page.getByRole('heading', { name: 'Sync across devices' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Sign in with Google' })).toBeVisible()
  })

  test('sign in merges the account copy, uploads changes and signs out keeping progress', async ({ page }) => {
    await fresh(page, { version: 1, xp: 20, ranks: { 'classes-of-materials': 1 } })
    await withTestCloud(page, { version: 1, xp: 200, ranks: { diffusion: 2 }, courses: ['mete303'] })
    await page.goto('/#/settings')
    await closeToast(page)
    await page.getByRole('button', { name: 'Sign in with Google' }).click()
    await expect(page.getByRole('status').filter({ hasText: /Synced/ })).toBeVisible()
    await expect(page.getByText('Signed in with Google as learner@example.com.')).toBeVisible()

    // Both devices' progress, merged on this device and in the cloud.
    const local = await read(page, PROGRESS_KEY)
    expect(local.ranks).toEqual({ 'classes-of-materials': 1, diffusion: 2 })
    expect(local.xp).toBe(200)
    expect(local.courses).toEqual(['mete303'])
    expect((await read(page, CLOUD_KEY)).ranks).toEqual(local.ranks)

    // A change on this device reaches the cloud after a short pause.
    await page.goto('/#/courses/mete472')
    await closeToast(page)
    await page.getByRole('button', { name: 'Add to my courses' }).click()
    await expect.poll(async () => (await read(page, CLOUD_KEY)).courses, { timeout: 10_000 }).toEqual(['mete303', 'mete472'])

    // Still signed in after a reload.
    await page.goto('/#/settings')
    await page.reload()
    await expect(page.getByRole('button', { name: 'Sign out' })).toBeVisible()
    await page.getByRole('button', { name: 'Sign out' }).click()
    await expect(page.getByRole('button', { name: 'Sign in with Google' })).toBeVisible()
    expect((await read(page, PROGRESS_KEY)).xp).toBe(200)
  })

  test('delete my cloud data asks first, then removes the cloud copy', async ({ page }) => {
    await fresh(page, { version: 1, xp: 5 })
    await withTestCloud(page, { version: 1, xp: 5 })
    await page.goto('/#/settings')
    await closeToast(page)
    await page.getByRole('button', { name: 'Sign in with Google' }).click()
    await expect(page.getByRole('status').filter({ hasText: /Synced/ })).toBeVisible()
    await page.getByRole('button', { name: 'Delete my cloud data' }).click()
    await page.getByRole('button', { name: 'Yes, delete my cloud copy' }).click()
    await expect(page.getByRole('button', { name: 'Sign in with Google' })).toBeVisible()
    expect(await read(page, CLOUD_KEY)).toBeNull()
    expect((await read(page, PROGRESS_KEY)).xp).toBe(5)
  })
})
