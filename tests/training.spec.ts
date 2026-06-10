import { test, expect } from '@playwright/test';

test.beforeEach(async ({page}) => {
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

    await page.route('**/api/saved-wrong-questions/getSavedQuestions**', async route => {
        const url = route.request().url()

        if (url.includes('page=2')) {
            await route.fulfill({
            status: 200,
            body: JSON.stringify([]),
            })
            return
        }
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify([{
                id: "1",
                question: 'He gave me ___ advice that changed my life.',
                choices: ["an", "a", "the", "no article"],
                answer: "no article",
                genre: "冠詞",
                difficulty: "B2",
                explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。",
                wrong_count: 1,
                learning_status: "active",
                correct_streak: 0,
                last_mistake_at: "2026-06-03"
            }, {
                id: "2",
                question: "She is good ___ math.",
                choices: ["in", "on", "at", "for"],
                answer: "at",
                genre: "前置詞",
                difficulty: "B1",
                explanation: "「be good at」は「〜が得意」という意味で、前置詞は at を使います。",
                wrong_count: 1,
                learning_status: "active",
                correct_streak: 0,
                last_mistake_at: "2026-06-03"
            }])
        })
    })

    await page.goto('/training')
})

test('user can answer questions', async ({page}) => {
    page.on('request', req => {
        console.log('REQ:', req.method(), req.url())
    })
    await expect(page.getByText(/過去に間違えた問題を復習しよう/i)).toBeVisible()

    await expect(page.getByRole('button', {name: /an/})).toBeEnabled()
})

test('switch to next question', async ({page}) => {
    await page.getByRole('button', {name: /an/}).click()

    await expect(page.getByText(/残念/i)).toBeVisible()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await expect(page.getByRole('button', {name: /in/})).toBeEnabled()
})

test('switch to finish mode', async ({page}) => {
    await page.getByRole('button', {name: /an/}).click()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await page.getByRole('button', {name: /at/}).click()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await expect(page.getByRole('button', {name: /復習を続ける/i})).toBeEnabled()
})

test('switch to empty mode', async ({page}) => {
    await page.getByRole('button', {name: /an/}).click()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await page.getByRole('button', {name: /at/}).click()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await page.getByRole('button', {name: /復習を続ける/i}).click()

    await page.screenshot({ path: 'debug-training.png', fullPage: true })

    await expect(page.getByText(/すべての復習問題を解き終わりました/i)).toBeVisible()
}) 

test('calls updateSavedQuestions', async ({page}) => {
    let updateSQ = false
    await page.route('**/saved-wrong-questions/updateSavedQuestions', async route => {
        updateSQ = true
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({})
        })
    })

    await page.getByRole('button', {name: /an/}).click()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await page.getByRole('button', {name: /at/}).click()

    await page.getByRole('button', {name: /次の問題へ/i}).click()

    await page.getByRole('button', {name: /復習を続ける/i}).click()

    await expect.poll(() => updateSQ).toBe(true)
})