import { test, expect } from '@playwright/test';

let mockHit = false

test.beforeEach(async ({ page }) => {
  await page.route('**/api/users/me', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        id: 8,
        username: 'test',
        email: 'test@example.com',
      }),
    })
  })
})

test('user can type a diary', async ({ page }) => {
  await page.goto('/diaryform')

  
  await page.getByLabel('日記').fill('Today I went to work')

  await expect(page.getByLabel('日記')).toHaveValue('Today I went to work')
})

test('user submits a diary and sees feedback', async ({ page }) => {
  await page.route('**/api/diaries/correct-and-save', async route => {
    mockHit = true
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        corrected_content: 'I went to work yesterday.',
        feedback: '時制に気をつけましょう。',
        level: 'B1',
        grammar_issues: [],
      }),
    })
  })
  await page.goto('/diaryform')


  await expect(page.getByRole('heading', { name: '日記入力フォーム' })).toBeVisible({ timeout: 30000 })

  await page.getByLabel('日記').fill('I go to work yesterday')

  await page.getByRole('button', { name: '保存' }).click()

  await expect(page.getByText('添削結果')).toBeVisible({ timeout: 90000 })
})

test('user cannot submit empty diary', async ({ page }) => {
  await page.goto('/diaryform')

  await expect(page.getByRole('heading', { name: '日記入力フォーム' })).toBeVisible({ timeout: 30000 })

  await expect(page.getByLabel('日記')).toBeVisible()

  const button = page.getByRole('button', { name: '保存' })

  await expect(button).toBeDisabled()
})