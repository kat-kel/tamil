import { expect, test, type Page } from '@playwright/test'

const title = (page: Page, name?: string) => page.getByRole('heading', { level: 1, name })

test('a lesson title shrinks to one line and stays at the top', async ({ page }) => {
  // A narrow phone, where the title takes two lines.
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/#/speaking/wanting')
  const heading = title(page)
  const tall = (await heading.boundingBox())!.height
  expect(tall).toBeGreaterThan(60)
  const next = page.locator('main section').first()
  const before = await next.evaluate((el) => el.getBoundingClientRect().top + scrollY)

  await page.evaluate(() => window.scrollTo(0, 800))
  await expect(heading).toHaveAttribute('data-stuck')
  const bar = (await heading.boundingBox())!
  expect(bar.y).toBe(0)
  expect(bar.height).toBeLessThan(tall)
  // Nothing under the title moved when it shrank.
  expect(await next.evaluate((el) => el.getBoundingClientRect().top + scrollY)).toBe(before)
})

test('clicking a stuck title goes back to the top', async ({ page }) => {
  await page.goto('/#/speaking/wanting')
  await page.evaluate(() => window.scrollTo(0, 800))
  await page.getByRole('button', { name: /back to the top/ }).click()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
  await expect(title(page)).not.toHaveAttribute('data-stuck')
  await expect(title(page)).toBeFocused()
})

test('on the speaking page, the phrases title pushes the building blocks away', async ({
  page,
}) => {
  // Short enough for the phrases to reach the top of the screen.
  await page.setViewportSize({ width: 412, height: 400 })
  await page.goto('/#/speaking')
  const phrases = title(page, 'Phrases')
  const top = await phrases.evaluate((el) => el.getBoundingClientRect().top + scrollY)
  await page.evaluate((top) => window.scrollTo(0, top + 100), top)
  await expect(phrases).toHaveAttribute('data-stuck')
  await expect(title(page, 'Building Blocks')).not.toBeInViewport()
})
