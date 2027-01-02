// Only what is easy to miss while running the app on a computer is tested: the swipes, which a mouse
// can't make, and the widest letter on a narrow phone.

import { expect, test, type Page } from '@playwright/test'

type Point = { x: number; y: number }

/** Drags one finger from one place on the screen to another, as a real touch. */
async function swipe(page: Page, from: Point, { across = 0, down = 0 }) {
  const touch = await page.context().newCDPSession(page)
  const steps = 10
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] })
  for (let i = 1; i <= steps; i++) {
    const at = { x: from.x + (across * i) / steps, y: from.y + (down * i) / steps }
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [at] })
  }
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
}

const popup = (page: Page) => page.getByRole('dialog')

async function openLetter(page: Page, letter: string) {
  await page.goto('/#/alphabet')
  await page.locator('#matrix').getByRole('link', { name: letter }).tap()
  await expect(popup(page)).toBeVisible()
}

const letterPage = (letter: string) => `/#/alphabet/letter/${encodeURIComponent(letter)}`

test('in a letter, a swipe across goes along the row, and a swipe down closes it', async ({
  page,
}) => {
  await openLetter(page, 'கா')
  await swipe(page, { x: 350, y: 300 }, { across: -250 })
  await expect(page).toHaveURL(letterPage('கி'))
  await expect(popup(page)).toHaveCSS('translate', 'none')
  await swipe(page, { x: 50, y: 300 }, { across: 250 })
  await expect(page).toHaveURL(letterPage('கா'))
  await swipe(page, { x: 150, y: 200 }, { down: 300 })
  await expect(popup(page)).toBeHidden()
})

test('a swipe down a scrolled letter scrolls it, and only closes it from the top', async ({
  page,
}) => {
  await page.setViewportSize({ width: 412, height: 240 }) // Too short for the letter to fit.
  await openLetter(page, 'கா')
  const scrolled = () =>
    popup(page)
      .locator('[data-page]:not([inert])')
      .evaluate((el) => el.scrollTop)
  await swipe(page, { x: 150, y: 180 }, { down: -140 })
  await expect.poll(scrolled).toBeGreaterThan(50)
  await swipe(page, { x: 150, y: 40 }, { down: 190 })
  await expect.poll(scrolled).toBe(0)
  await expect(popup(page)).toBeVisible()
  await swipe(page, { x: 150, y: 40 }, { down: 190 })
  await expect(popup(page)).toBeHidden()
})

test('zoomed in, a finger looks around the letter instead of closing it', async ({ page }) => {
  await openLetter(page, 'கா')
  const zoom = await page.context().newCDPSession(page)
  await zoom.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 })
  await expect.poll(() => page.evaluate(() => visualViewport!.scale)).toBe(2)
  await swipe(page, { x: 150, y: 200 }, { down: 300 })
  await page.waitForTimeout(300) // As long as closing takes.
  await expect(popup(page)).toBeVisible()
})

test('on a lesson, a swipe across goes to the next one and back, even from a card', async ({
  page,
}) => {
  await page.goto('/#/speaking/near-far-which')
  const next = await page.getByRole('link', { name: /^Next:/ }).getAttribute('href')
  const onCard = async () => {
    const card = page.locator('button[aria-pressed]').first()
    await card.scrollIntoViewIfNeeded()
    const box = (await card.boundingBox())!
    return { x: page.viewportSize()!.width / 2, y: box.y + box.height / 2 }
  }
  await swipe(page, await onCard(), { across: -200 })
  await expect(page).toHaveURL('/' + next)
  await expect(page.locator('html')).not.toHaveAttribute('data-swipe') // The slide has finished.
  await swipe(page, await onCard(), { across: 200 })
  await expect(page).toHaveURL('/#/speaking/near-far-which')
})

test('scrolling at a slant, or sliding the matrix, stays on the page', async ({ page }) => {
  await page.goto('/#/speaking/near-far-which')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await swipe(page, { x: 250, y: 600 }, { across: -100, down: -300 })
  await page.waitForTimeout(400) // As long as a slide takes.
  await expect(page).toHaveURL('/#/speaking/near-far-which')

  await page.goto('/#/alphabet')
  const letters = page.locator('#matrix-letters')
  const box = (await letters.boundingBox())!
  // To the right, which goes to Speaking anywhere else on the page.
  await letters.evaluate((el) => (el.scrollLeft = 300))
  await swipe(page, { x: box.x + 50, y: box.y + 100 }, { across: 200 })
  await expect.poll(() => letters.evaluate((el) => el.scrollLeft)).toBeLessThan(250)
  await page.waitForTimeout(400)
  await expect(page).toHaveURL('/#/alphabet')
})

test('the widest letter fits a narrow phone, so there is nothing to scroll sideways', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await openLetter(page, 'ணௌ')
  const extra = await popup(page).evaluate((el) => el.scrollWidth - el.clientWidth)
  expect(extra).toBe(0)
})
