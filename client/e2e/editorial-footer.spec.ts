import { expect, test } from '@playwright/test'

for (const width of [320, 390, 768, 1280, 1440]) {
  test(`new footer links and contact details at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/about')
    const footer = page.locator('footer')
    await footer.scrollIntoViewIfNeeded()
    await expect(footer.getByRole('heading', { name: /Good work starts/ })).toBeVisible()
    await expect(footer.getByRole('link', { name: 'Request a quote' })).toHaveAttribute('href', '/request-quote')
    await expect(footer.getByRole('link', { name: 'enquiries@aurumite.com', exact: true })).toHaveAttribute('href','mailto:enquiries@aurumite.com')
    await expect(footer.getByRole('link', { name: '+44 7873 933154', exact: true })).toHaveAttribute('href','tel:+447873933154')
    await expect(footer.getByRole('link', { name: 'Terms of business', exact: true })).toHaveAttribute('href','/legal/business')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await footer.getByRole('button', { name: 'Cookie settings' }).click()
    const dialog = page.getByRole('dialog', { name: 'Your cookie choices' })
    await expect(dialog).toBeVisible()
    await dialog.getByRole('button', { name: 'Reject', exact: true }).click()
    await expect(dialog).not.toBeVisible()
  })
}
