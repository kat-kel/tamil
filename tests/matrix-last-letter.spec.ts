import { expect, test, type Page } from '@playwright/test'

const cell = (page: Page, letter: string) =>
  page.locator(`#matrix a[href="#/alphabet/letter/${encodeURIComponent(letter)}"]`)
const colour = (page: Page, letter: string) =>
  cell(page, letter).evaluate((el) => getComputedStyle(el).backgroundColor)
const popup = (page: Page) => page.getByRole('dialog')

/** Opens a letter from the matrix, and reads its colour while it is open. */
async function openLetter(page: Page, letter: string) {
  await cell(page, letter).tap()
  await expect(popup(page)).toBeVisible()
  return colour(page, letter)
}

async function close(page: Page) {
  await page.getByRole('button', { name: 'Close' }).tap()
  await expect(popup(page)).toBeHidden()
}

test.beforeEach(async ({ page }) => {
  await page.goto('/#/alphabet')
})

test('the last letter opened stays lit once its popup closes', async ({ page }) => {
  const unlit = await colour(page, 'கா')
  const lit = await openLetter(page, 'கா')
  expect(lit).not.toBe(unlit)
  await close(page)
  expect(await colour(page, 'கா')).toBe(lit)
  // Lit, but no longer the open one.
  await expect(cell(page, 'கா')).not.toHaveAttribute('aria-current')
})

test('only the last letter opened is lit', async ({ page }) => {
  const unlit = await colour(page, 'கா')
  const lit = await openLetter(page, 'கா')
  await close(page)
  await openLetter(page, 'நி')
  await close(page)
  expect(await colour(page, 'நி')).toBe(lit)
  expect(await colour(page, 'கா')).toBe(unlit)
})

test('a letter swiped to counts as opened', async ({ page }) => {
  const lit = await openLetter(page, 'கா')
  const touch = await page.context().newCDPSession(page)
  await touch.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x: 350, y: 300 }],
  })
  for (let i = 1; i <= 10; i++)
    await touch.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: 350 - 25 * i, y: 300 }],
    })
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await expect(page).toHaveURL(/%E0%AE%95%E0%AE%BF$/) // கி
  await close(page)
  expect(await colour(page, 'கி')).toBe(lit)
})

test('it is still lit after going to Speaking and back', async ({ page }) => {
  const lit = await openLetter(page, 'கா')
  await close(page)
  await page.getByRole('link', { name: 'Speaking' }).tap()
  await page.getByRole('link', { name: 'Reading' }).tap()
  expect(await colour(page, 'கா')).toBe(lit)
})
