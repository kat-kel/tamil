import { defineConfig, devices } from '@playwright/test'

const url = 'http://localhost:5173'

export default defineConfig({
  testDir: 'tests',
  use: { baseURL: url },
  // Only Chromium lets a test drag a finger across the screen.
  projects: [{ name: 'phone', use: devices['Pixel 7'] }],
  // Uses the preview that `npm run dev` already has open, or else starts one.
  webServer: { command: 'npm run dev', url, reuseExistingServer: true },
})
