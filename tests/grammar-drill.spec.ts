import { test, expect } from '@playwright/test';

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

  await page.route('**/api/diaries/getDrillLevel', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                baseLevel: "B1",
                drillLevel: "B2"
            })
        })
    })

    await page.route('**/api/diaries/createDrill', async route => {
        route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify([{
                id: "1",
                question: 'He gave me ___ advice that changed my life.',
                choices: ["an", "a", "the", "no article"],
                answer: "no article",
                genre: "冠詞",
                difficulty: "B2",
                explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。"
            }, {
                id: "2",
                question: "She is good ___ math.",
                choices: ["in", "on", "at", "for"],
                answer: "at",
                genre: "前置詞",
                difficulty: "B1",
                explanation: "「be good at」は「〜が得意」という意味で、前置詞は at を使います。"
            }])
        })
    })

  await page.route('**/api/diaries/recent-grammar-issues-details', async route => {
        console.log('hit')
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                trends: [{
                    label: '前置詞',
                    count: 5
                }],
                examples: [{
                    '前置詞': {
                        before: "I'm good for playing soccer",
                        after: "I'm good at playing soccer"
                    }
                }]
            })
        })
    })

    await page.goto('/issuesdetails') // or 苦手Top5ページ

    await page.getByRole('button', { name: /苦手を克服する/i }).click()

})

test('user can answer a question', async ({page}) => {
    page.on('request', req => {
        console.log('REQ:', req.method(), req.url())
    })
    await expect(page.getByText('練習問題で苦手を克服しよう')).toBeVisible()

    await expect(page.getByRole('button', {name: /an/})).toBeEnabled()
})

test('switch to next question', async ({page}) => {
    await expect(page.getByText('練習問題で苦手を克服しよう')).toBeVisible()

    await page.screenshot({ path: 'debug-grammar-drill.png', fullPage: true })

    await page.getByRole('button', {name: /an/}).click()

    await expect(page.getByText(/残念/i)).toBeVisible()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await expect(page.getByRole('button', {name: /in/})).toBeEnabled()
})

test('switch to review mode', async ({page}) => {
    await page.getByRole('button', {name: /an/}).click()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await page.getByRole('button', {name: /at/}).click()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await expect(page.getByText(/間違えた問題をもう一度解こう/)).toBeVisible()
})

test('switch to finish mode', async ({page}) => {
    await page.getByRole('button', {name: /an/}).click()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await page.getByRole('button', {name: /at/}).click()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await page.getByRole('button', {name: /no article/}).click()

    await expect(page.getByText(/正解/i)).toBeVisible()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await expect(page.getByText(/本日の練習問題は終了です/)).toBeVisible()
})

test('calls onSaveQuestions', async ({page}) => {
    await page.getByRole('button', {name: /an/}).click()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await page.getByRole('button', {name: /at/}).click()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await page.getByRole('button', {name: /no article/}).click()

    await expect(page.getByText(/正解/i)).toBeVisible()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    let saveHit = false

    await page.route('**/api/saved-wrong-questions/saveQuestions', async route => {
        saveHit = true
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({})
        })
    })

    await page.getByRole('link', {name: /ホームに戻る/i}).click()

    await expect.poll(() => saveHit).toBe(true)
})