import { expect, test, type Page } from '@playwright/test'

/**
 * Drags one finger across the screen, as a real touch, from one place to another at the same
 * height. A pause between each step makes it a slow drag, and few steps make it a flick.
 */
async function swipeAcross(
  page: Page,
  from: number,
  to: number,
  { pause = 0, steps = 10, y = 300 } = {},
) {
  const touch = await page.context().newCDPSession(page)
  await touch.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x: from, y }],
  })
  for (let i = 1; i <= steps; i++) {
    const x = from + ((to - from) * i) / steps
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] })
    if (pause) await page.waitForTimeout(pause)
  }
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
}

const popup = (page: Page) => page.getByRole('dialog')
const open = (page: Page) => page.evaluate(() => decodeURIComponent(location.hash).split('/').pop())

/** Opens a letter from the matrix. */
async function openLetter(page: Page, letter: string) {
  await page.goto('/#/alphabet')
  await page.locator(`#matrix a[href="#/alphabet/letter/${encodeURIComponent(letter)}"]`).tap()
  await expect(popup(page)).toBeVisible()
}

declare global {
  interface Window {
    /** How many frames each animation the popup played has. */
    played: number[]
  }
}

/** How many frames each animation the popup plays has, from here on. */
async function watchAnimations(page: Page) {
  await page.evaluate(() => {
    const played: number[] = (window.played = [])
    const animate = Element.prototype.animate
    Element.prototype.animate = function (frames, options) {
      if (this.id === 'letter-popup')
        played.push((Object.values(frames ?? {})[0] as unknown[] | undefined)?.length ?? 0)
      return animate.call(this, frames, options)
    }
  })
  return () => page.evaluate(() => window.played)
}

test('swiping left brings in the next letter along the row', async ({ page }) => {
  await openLetter(page, 'கா')
  await swipeAcross(page, 350, 100)
  await expect.poll(() => open(page)).toBe('கி')
  await expect(popup(page)).toHaveCSS('translate', 'none')
})

test('swiping right brings in the letter before it', async ({ page }) => {
  await openLetter(page, 'கா')
  await swipeAcross(page, 50, 300)
  await expect.poll(() => open(page)).toBe('க')
})

test('a short, slow drag across springs back', async ({ page }) => {
  await openLetter(page, 'கா')
  await swipeAcross(page, 300, 240, { pause: 30 })
  await page.waitForTimeout(400)
  expect(await open(page)).toBe('கா')
  await expect(popup(page)).toHaveCSS('translate', 'none')
})

test('a quick flick goes to the next letter', async ({ page }) => {
  await openLetter(page, 'கா')
  await swipeAcross(page, 300, 220, { steps: 2 })
  await expect.poll(() => open(page)).toBe('கி')
})

test('the popup shakes at the start of a row, and stays on the letter', async ({ page }) => {
  await openLetter(page, 'க்')
  const played = await watchAnimations(page)
  await swipeAcross(page, 50, 300)
  await page.waitForTimeout(500)
  expect(await open(page)).toBe('க்')
  expect(await played()).toEqual([6])
  await expect(popup(page)).toHaveCSS('translate', 'none')
})

test('the popup shakes at the end of a row too', async ({ page }) => {
  await openLetter(page, 'கௌ')
  const played = await watchAnimations(page)
  await swipeAcross(page, 350, 100)
  await page.waitForTimeout(500)
  expect(await open(page)).toBe('கௌ')
  expect(await played()).toEqual([6])
})

test('with less motion, a swipe still goes to the next letter', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await openLetter(page, 'கா')
  await swipeAcross(page, 350, 100)
  await expect.poll(() => open(page)).toBe('கி')
})

test('swiping across a scrolled letter still goes to the next one', async ({ page }) => {
  await page.setViewportSize({ width: 412, height: 240 }) // Too short for the letter to fit.
  await openLetter(page, 'கா')
  await popup(page).evaluate((el) => el.scrollTo(0, 100))
  await swipeAcross(page, 350, 100, { y: 120 })
  await expect.poll(() => open(page)).toBe('கி')
})

test('closing the letter while it slides away keeps it closed', async ({ page }) => {
  await openLetter(page, 'கா')
  await swipeAcross(page, 350, 100)
  await page.evaluate(() => history.back())
  await page.waitForTimeout(400)
  await expect(popup(page)).toBeHidden()
})
