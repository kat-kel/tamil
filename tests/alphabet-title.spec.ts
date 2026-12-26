import { expect, test } from '@playwright/test'

test('the title shrinks and stays above the vowels once the page scrolls', async ({ page }) => {
  await page.goto('/#/alphabet')
  const title = page.getByRole('heading', { level: 1, name: 'Alphabet' })
  const vowels = page.locator('#matrix thead')
  const size = () => title.evaluate((el) => parseFloat(getComputedStyle(el).fontSize))
  const big = await size()
  await expect(title).not.toHaveAttribute('data-stuck')

  await page.evaluate(() => window.scrollTo(0, 600))
  await expect(title).toHaveAttribute('data-stuck')
  await expect.poll(size).toBeLessThan(big)
  const bar = (await title.boundingBox())!
  expect(bar.y).toBe(0)
  // The vowels freeze right under the title, not under or over it.
  expect((await vowels.boundingBox())!.y).toBeCloseTo(bar.height, 0)

  await page.evaluate(() => window.scrollTo(0, 0))
  await expect(title).not.toHaveAttribute('data-stuck')
  await expect.poll(size).toBe(big)
})

test('the title scrolls away with the matrix', async ({ page }) => {
  // Short enough for the end of the matrix to reach the top of the screen.
  await page.setViewportSize({ width: 412, height: 400 })
  await page.goto('/#/alphabet')
  const title = page.getByRole('heading', { level: 1, name: 'Alphabet' })
  const end = await page
    .locator('#matrix')
    .evaluate((el) => el.getBoundingClientRect().bottom + scrollY)
  await page.evaluate((end) => window.scrollTo(0, end), end)
  await expect(title).not.toBeInViewport()
})

test('clicking the stuck title goes back to the top', async ({ page }) => {
  await page.goto('/#/alphabet')
  await page.evaluate(() => window.scrollTo(0, 600))
  await page.getByRole('button', { name: /back to the top/ }).click()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})
