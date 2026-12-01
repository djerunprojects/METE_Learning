import { expect, test } from '@playwright/test'
import { closeToast, fresh } from './helpers'

test.use({ serviceWorkers: 'allow' })

test.describe('Installable app', () => {
  test('has a manifest with icons', async ({ page, request }) => {
    await page.goto('/')
    const href = await page.locator('link[rel="manifest"]').getAttribute('href')
    expect(href).toBe('./manifest.webmanifest')
    const manifest = await (await request.get('/manifest.webmanifest')).json()
    expect(manifest.name).toBe('METE Learning')
    expect(manifest.display).toBe('standalone')
    for (const icon of manifest.icons) expect((await request.get(`/${icon.src}`)).ok(), icon.src).toBe(true)
    expect(manifest.icons.some((i: { purpose: string }) => i.purpose === 'maskable')).toBe(true)
  })

  test('works offline once loaded', async ({ page, context }) => {
    await fresh(page)
    await page.goto('/')
    // The service worker stores every file, then takes control of the page.
    await page.waitForFunction(() => !!navigator.serviceWorker && navigator.serviceWorker.controller !== null, null, { timeout: 30_000 })
    await context.setOffline(true)
    await page.goto('/#/courses/mete303')
    await closeToast(page)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mechanical Behavior of Materials')
    await page.goto('/#/library/chapter/fe-c-diagram')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.goto('/#/settings')
    await expect(page.getByText('Ready to work offline on this device.')).toBeVisible()
    // Questions load offline too (last: leaving a quiz asks first).
    await page.goto('/#/practice/diffusion')
    await expect(page.locator('.lesson-body .lesson-node')).toHaveText('Diffusion')
    await context.setOffline(false)
  })
})
