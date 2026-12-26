import { expect, test, type Page } from '@playwright/test'

/**
 * Drags one finger from one height on the screen to another, as a real touch. A second finger can
 * join it at the end, before both let go.
 */
async function swipe(page: Page, from: number, to: number, { secondFinger = false } = {}) {
  const touch = await page.context().newCDPSession(page)
  const x = 150
  const steps = 10
  await touch.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x, y: from }],
  })
  for (let i = 1; i <= steps; i++) {
    const y = from + ((to - from) * i) / steps
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] })
  }
  if (secondFinger)
    await touch.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [
        { x, y: to, id: 0 },
        { x: x + 100, y: to, id: 1 },
      ],
    })
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
}

const popup = (page: Page) => page.getByRole('dialog')
// Each letter in the popup scrolls by itself.
const scrolled = (page: Page) =>
  popup(page)
    .locator('[data-page]:not([inert])')
    .evaluate((el) => el.scrollTop)

test.beforeEach(async ({ page }) => {
  await page.goto('/#/alphabet')
  await page.locator('#matrix').getByRole('link', { name: 'கா' }).tap()
  await expect(popup(page)).toBeVisible()
})

test('the page is no wider than the phone', async ({ page }) => {
  await page.goto('/#/alphabet')
  const width = await page.evaluate(() => document.documentElement.scrollWidth)
  expect(width).toBe(page.viewportSize()!.width)
})

test('the ✕ closes the letter', async ({ page }) => {
  await page.getByRole('button', { name: 'Close' }).tap()
  await expect(popup(page)).toBeHidden()
})

test('swiping down closes the letter and goes back to the matrix', async ({ page }) => {
  await swipe(page, 200, 500)
  await expect(popup(page)).toBeHidden()
  await expect(page).toHaveURL(/#\/alphabet$/)
})

/** Checks that the popup is still open, and back in place, once a close would have finished. */
async function expectStillOpen(page: Page) {
  await page.waitForTimeout(300)
  await expect(popup(page)).toBeVisible()
  await expect(popup(page)).toHaveCSS('translate', 'none')
}

test('a short pull springs back', async ({ page }) => {
  await swipe(page, 200, 250)
  await expectStillOpen(page)
})

test('a second finger cancels the swipe', async ({ page }) => {
  await swipe(page, 200, 500, { secondFinger: true })
  await expectStillOpen(page)
})

test('dragging down while zoomed in looks around the letter', async ({ page }) => {
  const zoom = await page.context().newCDPSession(page)
  await zoom.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 })
  await expect.poll(() => page.evaluate(() => visualViewport!.scale)).toBe(2)
  await swipe(page, 200, 500)
  await expectStillOpen(page)
})

test('swiping down a scrolled letter scrolls it, and only closes it from the top', async ({
  page,
}) => {
  await page.setViewportSize({ width: 412, height: 240 }) // Too short for the letter to fit.
  await swipe(page, 180, 40) // Above the map of the vowels.
  await expect.poll(() => scrolled(page)).toBeGreaterThan(50)

  await swipe(page, 40, 230)
  await expect.poll(() => scrolled(page)).toBe(0)
  await expect(popup(page)).toBeVisible()

  await swipe(page, 40, 230)
  await expect(popup(page)).toBeHidden()
})
