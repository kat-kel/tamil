import { expect, test, type Page } from '@playwright/test'

const card = (page: Page) => page.locator('[data-card]').first()
const side = (page: Page, i: number) => card(page).locator('> span > span').nth(i)

test.beforeEach(async ({ page }) => {
  await page.goto('/#/speaking/wanting')
})

test('only the side facing up is drawn, before and after a turn', async ({ page }) => {
  await expect(side(page, 0)).toBeVisible()
  await expect(side(page, 1)).toBeHidden()
  await card(page).tap()
  await expect(side(page, 1)).toBeVisible()
  await expect(side(page, 0)).toBeHidden()
  await card(page).tap()
  await expect(side(page, 0)).toBeVisible()
  await expect(side(page, 1)).toBeHidden()
})

test('with less motion, the card turns at once', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await card(page).tap()
  // No turn to wait for.
  await expect(side(page, 1)).toBeVisible({ timeout: 50 })
  await expect(side(page, 0)).toBeHidden({ timeout: 50 })
})
