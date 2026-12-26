import { expect, test, type Locator, type Page } from '@playwright/test'

/** Drags one finger across the middle of something on the screen, as a real touch. */
async function swipeOn(page: Page, on: Locator, across: number, { down = 0 } = {}) {
  await on.scrollIntoViewIfNeeded()
  const box = (await on.boundingBox())!
  const x = box.x + box.width / 2 - across / 2
  const y = box.y + box.height / 2
  const touch = await page.context().newCDPSession(page)
  const steps = 10
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] })
  for (let i = 1; i <= steps; i++) {
    const at = { x: x + (across * i) / steps, y: y + (down * i) / steps }
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [at] })
  }
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
}

const title = (page: Page) => page.getByRole('heading', { level: 1 }).first()

test('swiping left on Speaking goes to Reading, and right comes back', async ({ page }) => {
  await page.goto('/#/speaking')
  await swipeOn(page, title(page), -200)
  await expect(page).toHaveURL(/#\/alphabet$/)
  await expect(title(page)).toHaveText('Alphabet')

  await swipeOn(page, title(page), 200)
  await expect(page).toHaveURL(/#\/speaking$/)
  await expect(title(page)).toHaveText('Building Blocks')
})

test('a swipe on the background of the page works too', async ({ page }) => {
  await page.goto('/#/alphabet')
  await swipeOn(page, page.getByText('One letter stands apart'), 200)
  await expect(page).toHaveURL(/#\/speaking$/)
})

test('on a lesson, a swipe goes to the next lesson or the one before', async ({ page }) => {
  // 3. Wanting and offering, between 2. Whose is it? and 4. Is there any? Where?
  await page.goto('/#/speaking/wanting')
  await swipeOn(page, title(page), -200)
  await expect(page).toHaveURL(/#\/speaking\/there-is$/)
  await swipeOn(page, title(page), 200)
  await expect(page).toHaveURL(/#\/speaking\/wanting$/)
  await swipeOn(page, title(page), 200)
  await expect(page).toHaveURL(/#\/speaking\/whose$/)
})

test('from the first lesson, a swipe back goes to the Speaking home page', async ({ page }) => {
  await page.goto('/#/speaking/pointing')
  await swipeOn(page, title(page), 200)
  await expect(page).toHaveURL(/#\/speaking$/)
})

test('after the last lesson, or the last building block, a swipe on goes to Speaking home', async ({
  page,
}) => {
  await page.goto('/#/speaking/everyday')
  await swipeOn(page, title(page), -200)
  await expect(page).toHaveURL(/#\/speaking$/)
  await page.goto('/#/speaking/whose-for-whom')
  await swipeOn(page, title(page), -200)
  await expect(page).toHaveURL(/#\/speaking$/)
})
test('building blocks go one to the next, apart from the lessons', async ({ page }) => {
  // The first building block, then the second.
  await page.goto('/#/speaking/near-far-which')
  await swipeOn(page, title(page), -200)
  await expect(page).toHaveURL(/#\/speaking\/questions$/)
  await page.goto('/#/speaking/near-far-which')
  await swipeOn(page, title(page), 200)
  await expect(page).toHaveURL(/#\/speaking$/)
})
test('there is nothing further left than Speaking, or right than Reading', async ({ page }) => {
  await page.goto('/#/speaking')
  await swipeOn(page, title(page), 200)
  await page.goto('/#/alphabet')
  await swipeOn(page, title(page), -200)
  await page.waitForTimeout(400)
  await expect(page).toHaveURL(/#\/alphabet$/)
  await page.goBack()
  await expect(page).toHaveURL(/#\/speaking$/)
})

test('a swipe on a card goes to the page beside it, and doesn’t turn the card', async ({
  page,
}) => {
  await page.goto('/#/speaking/wanting')
  const card = page.locator('button[aria-pressed]').first()
  const turned = await card.getAttribute('aria-pressed')
  await swipeOn(page, card, -200)
  await expect(page).toHaveURL(/#\/speaking\/there-is$/)
  await page.goBack()
  await expect(page.locator('button[aria-pressed]').first()).toHaveAttribute(
    'aria-pressed',
    turned!,
  )

  // A tile on the Speaking home page too.
  await page.goto('/#/speaking')
  await swipeOn(page, page.getByRole('link', { name: /Pointing and asking/ }), -200)
  await expect(page).toHaveURL(/#\/alphabet$/)
})
test('a swipe on the matrix slides the matrix, not the page', async ({ page }) => {
  await page.goto('/#/alphabet')
  const letters = page.locator('#matrix-letters')
  await swipeOn(page, letters.locator('td').nth(2), -200)
  await page.waitForTimeout(400)
  await expect(page).toHaveURL(/#\/alphabet$/)
  expect(await letters.evaluate((el) => el.scrollLeft)).toBeGreaterThan(50)
})

test('scrolling down the page at a slant stays on the page', async ({ page }) => {
  await page.goto('/#/speaking/wanting')
  await swipeOn(page, page.locator('main'), -100, { down: -300 })
  await page.waitForTimeout(400)
  await expect(page).toHaveURL(/#\/speaking\/wanting$/)
})
