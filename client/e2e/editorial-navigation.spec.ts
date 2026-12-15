import { expect, test } from '@playwright/test'

async function dismissCookies(page: import('@playwright/test').Page) {
  const popup = page.getByRole('dialog', { name: 'Your cookie choices' })
  if (await popup.isVisible()) await popup.getByRole('button', { name: 'Reject', exact: true }).click()
}

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`editorial header and menu fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('/')
    await dismissCookies(page)
    await expect(page.getByRole('heading', { name: /More time building/ })).toBeVisible()
    await expect(page.getByText('Flexible commercial support for construction', { exact: true })).toHaveCount(0)
    const toggle = page.getByRole('button', { name: 'Open navigation' })
    await expect(toggle).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    const header = page.locator('.aurum-nav-header')
    const logo = header.getByRole('link', { name: 'Aurum Project Controls home' })
    const quote = header.getByRole('link', { name: 'Request a quote' })
    for (const el of [logo, quote, toggle]) {
      const box = await el.boundingBox()
      expect(box).not.toBeNull()
      expect(box!.x).toBeGreaterThanOrEqual(0)
      expect(box!.x + box!.width).toBeLessThanOrEqual(width + 1)
    }
    await toggle.click()
    const menu = page.getByRole('dialog', { name: 'Site navigation' })
    await expect(menu).toBeVisible()
    const close = menu.getByRole('button', { name: 'Close navigation' })
    await expect(close).toHaveAttribute('aria-expanded', 'true')
    await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe('hidden')
    await page.keyboard.press('Escape')
    await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused()
    await expect.poll(() => page.evaluate(() => document.body.style.overflow)).not.toBe('hidden')
    await toggle.click()
    await menu.getByRole('navigation', { name: 'Expanded navigation' }).getByRole('link', { name: 'Pricing' }).click()
    await expect(page).toHaveURL(/#pricing$/)
    await expect.poll(() => page.locator('#pricing').evaluate(el => Math.abs(el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop))), { timeout: 8000 }).toBeLessThan(12)
    await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible()
    await expect(page.locator('#pricing').getByText('£800/month', { exact: true })).toBeVisible()
    expect(errors).toEqual([])
  })
}

test('sample tabs and reduced motion work without autoplay', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await dismissCookies(page)
  await expect(page.locator('.ae-hero video')).toHaveCount(0)
  await page.getByRole('tab', { name: /Refurbishment Building BOQ/ }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tab', { name: /5 Unit 2 Bedroom/ })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel').locator('img')).toHaveAttribute('src', '/samples/previews/boq-client-completed/page-1.webp')
  await expect(page.getByRole('tabpanel').getByRole('link', { name: 'Read sample 2', exact: true })).toHaveAttribute('href', '/boq-samples/2')
})
