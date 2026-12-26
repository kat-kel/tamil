import { expect, test, type Page } from '@playwright/test'

const title = (page: Page, name?: string) => page.getByRole('heading', { level: 1, name })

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
