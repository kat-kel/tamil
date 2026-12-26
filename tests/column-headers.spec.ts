import { expect, test, type Page } from '@playwright/test'

const header = (page: Page, title: string) => page.getByText(title, { exact: true }).first()
const top = (page: Page, title: string) =>
  header(page, title).evaluate((el) => el.getBoundingClientRect().top)

test.beforeEach(async ({ page }) => {
  await page.goto('/#/speaking/near-far-which')
})

test('the column titles stay at the top while their table is on the screen', async ({ page }) => {
  await page.evaluate(() => window.scrollTo(0, 700))
  // Each is at the top of the screen, as its page has scrolled.
  for (const title of ['i-', 'a-', 'e-']) expect(await top(page, title)).toBeLessThan(10)
  // The page's own title has gone.
  await expect(page.getByRole('heading', { level: 1 })).not.toBeInViewport()
})

test('each column title stays over its own column', async ({ page }) => {
  await page.evaluate(() => window.scrollTo(0, 700))
  const cards = page.locator('button[aria-pressed]')
  const middle = (box: { x: number; width: number } | null) => box!.x + box!.width / 2
  // The first row of cards: here, there, which?
  for (const [i, title] of ['i-', 'a-', 'e-'].entries())
    expect(middle(await header(page, title).boundingBox())).toBeCloseTo(
      middle(await cards.nth(i).boundingBox()),
      0,
    )
})

test('the column titles go with their table once it ends', async ({ page }) => {
  // Short enough for the end of the table to reach the top of the screen.
  await page.setViewportSize({ width: 412, height: 150 })
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  // Pushed up past the top of the screen with the end of the table.
  expect(await top(page, 'i-')).toBeLessThan(0)
})
