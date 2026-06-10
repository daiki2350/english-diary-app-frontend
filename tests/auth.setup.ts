// tests/auth.setup.ts
import { test as setup, expect } from '@playwright/test'

setup('login', async ({ page }) => {
  await page.goto('/login')

  await page.getByLabel('メールアドレス').fill(process.env.E2E_EMAIL!)
  await page.getByLabel('パスワード').fill(process.env.E2E_PASSWORD!)
  await page.getByRole('button', { name: /ログイン/i }).click()

  await expect.poll(async () => {
    const cookies = await page.context().cookies()
    return cookies.find((cookie) => cookie.name === 'Auth')?.value
  }, {
    timeout: 10000,
  }).not.toBeUndefined()

  const authCookie = (await page.context().cookies())
    .find(cookie => cookie.name === 'Auth')

  if (!authCookie) {
    throw new Error('Auth cookie was not found')
  }

  await page.evaluate((token) => {
    localStorage.setItem(
      'auth-storage',
      JSON.stringify({
        state: {
          token,
          userId: 8,
          userName: 'test',
          hydrated: true,
        },
        version: 0,
      })
    )
  }, authCookie.value)

  //await expect(page).toHaveURL(/\/$/)

  await page.context().storageState({ path: 'playwright/.auth/user.json' })
})