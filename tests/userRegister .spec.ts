import { test, expect } from '@playwright/test';

test.use({
  storageState: { cookies: [], origins: [] }
})

test('register a new user', async ({page}) => {
    await page.route('**/api/auth/local/register', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                jwt: 'test-token',
                user: {
                    id: 999,
                    username: 'e2e-test',
                    email: 'e2e-test@example.com',
                },
            }),
        })
    })

    await page.goto('/register')

    await page.getByLabel('ユーザーネーム').fill('e2e-test')
    await page.getByLabel('メールアドレス').fill('e2e-test@example.com')
    await page.getByLabel('パスワード').fill('e2e-test')
    await page.getByRole('button', { name: /登録/i }).click()

    await page.screenshot({ path: 'debug-user-register.png', fullPage: true })
    await expect(page).toHaveURL(/\/resend-email/)

    await expect(page.getByRole('button', {name: /認証メールを再送/i})).toBeVisible()
})