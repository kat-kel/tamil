import { expect, test, type Page } from '@playwright/test'

const card = (page: Page) => page.locator('button[aria-pressed]').first()
const side = (page: Page, i: number) => card(page).locator('> span > span').nth(i)

test.beforeEach(async ({ page }) => {
  await page.goto('/#/speaking/wanting')
})

test('a card starts on its Tamil side, and only the side facing up is drawn', async ({ page }) => {
  // English on the front, Tamil on the back.
  await expect(side(page, 1)).toBeVisible()
  await expect(side(page, 0)).toBeHidden()
  await card(page).tap()
  await expect(side(page, 0)).toBeVisible()
  await expect(side(page, 1)).toBeHidden()
  await card(page).tap()
  await expect(side(page, 1)).toBeVisible()
  await expect(side(page, 0)).toBeHidden()
})

test('with less motion, the card turns at once', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await card(page).tap()
  // No turn to wait for.
  await expect(side(page, 0)).toBeVisible({ timeout: 50 })
  await expect(side(page, 1)).toBeHidden({ timeout: 50 })
})

test('every card on a page starts on Tamil, so there is nothing to turn to Tamil', async ({
  page,
}) => {
  await expect(page.getByRole('button', { name: 'All to Tamil' })).toBeDisabled()
  await expect(page.getByRole('button', { name: 'All to English' })).toBeEnabled()
})

test('a question to answer starts on the question, not its answers', async ({ page }) => {
  await page.goto('/#/speaking/whose')
  const reply = page.locator('button[aria-pressed]').last()
  await expect(reply).toHaveAttribute('aria-pressed', 'false')
})
