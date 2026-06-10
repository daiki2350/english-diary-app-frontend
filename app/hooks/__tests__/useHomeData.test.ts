import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import React from "react";
import { hydrate, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import useHomeData from "../useHomeData";
import { fetchMonthlyWords, fetchLastDiary, fetchWeeklyLevel, fetchRecentIssues, fetchStreak, fetchSavedQuestion } from "~/api/home";
import { useAuthStore } from "~/stores/auth";



vi.mock('~/api/home', () => ({
    fetchMonthlyWords: vi.fn(),
    fetchLastDiary: vi.fn(),
    fetchWeeklyLevel: vi.fn(),
    fetchRecentIssues: vi.fn(),
    fetchStreak: vi.fn(),
    fetchSavedQuestion: vi.fn()
}))

vi.mock('~/stores/auth', () => ({
    useAuthStore: vi.fn(() => ({ hydrated: true }))
}))

beforeEach(() => {
    vi.clearAllMocks();
    console.log('cleared')
});

describe('when called every api', () => {
    it('returns combine data', async () => {
        vi.mocked(fetchMonthlyWords).mockResolvedValue(100)
        vi.mocked(fetchLastDiary).mockResolvedValue({
        feedback: "時制に気をつけましょう",
        diffs: [
            { value: "I ", added: false, removed: false, count: 1 },
            { value: "go", added: false, removed: true, count: 1 },
            { value: "went", added: true, removed:false, count: 1 },
            { value: " to work today", added: false, removed: false, count: 3 },
        ],
        })
        vi.mocked(fetchWeeklyLevel).mockResolvedValue('B2')
        vi.mocked(fetchRecentIssues).mockResolvedValue([
            { label: "tense", count: 5 },
            { label: "preposition", count: 3 },
        ])
        vi.mocked(fetchStreak).mockResolvedValue(2)
        vi.mocked(fetchSavedQuestion).mockResolvedValue({
            question: 'He gave me ___ advice that changed my life.',
            choices: ["an", "a", "the", "no article"],
            answer: "no article",
            genre: "冠詞",
            difficulty: "B2",
            explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。",
            wrong_count: 1,
            learning_status: "active",
            correct_streak: 0,
            last_mistake_at: "05/12/2026"
        })

        const queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
            },
        });

        const wrapper = ({ children }: { children: React.ReactNode }) =>
            React.createElement(QueryClientProvider, { client: queryClient }, children);

        const { result } = renderHook(() => useHomeData(), { wrapper });

        await waitFor(() => {
            expect(result.current.words).toEqual(100)
            expect(result.current.weeklyLevel).toEqual('B2')
            expect(result.current.lastDiary).toEqual({feedback: "時制に気をつけましょう",
                diffs: [
                    { value: "I ", added: false, removed: false, count: 1 },
                    { value: "go", added: false, removed: true, count: 1 },
                    { value: "went", added: true, removed:false, count: 1 },
                    { value: " to work today", added: false, removed: false, count: 3 },
            ]})
            expect(result.current.grammarIssues).toEqual([
                { label: "tense", count: 5 },
                { label: "preposition", count: 3 },
            ])
            expect(result.current.streak).toEqual(2)
            expect(result.current.question).toEqual({
                question: 'He gave me ___ advice that changed my life.',
                choices: ["an", "a", "the", "no article"],
                answer: "no article",
                genre: "冠詞",
                difficulty: "B2",
                explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。",
                wrong_count: 1,
                learning_status: "active",
                correct_streak: 0,
                last_mistake_at: "05/12/2026"
            })

            expect(fetchMonthlyWords).toHaveBeenCalledTimes(1)
            expect(fetchLastDiary).toHaveBeenCalledTimes(1)
            expect(fetchWeeklyLevel).toHaveBeenCalledTimes(1)
            expect(fetchRecentIssues).toHaveBeenCalledTimes(1)
            expect(fetchStreak).toHaveBeenCalledTimes(1)
            expect(fetchSavedQuestion).toHaveBeenCalledTimes(1)
        })
    })
})

describe('when hydrated is false', () => {
    it('does not call api', async () => {
        vi.mocked(useAuthStore).mockReturnValue({ hydrated: false })

        const queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
            },
        });

        const wrapper = ({ children }: { children: React.ReactNode }) =>
            React.createElement(QueryClientProvider, { client: queryClient }, children);

        const { result } = renderHook(() => useHomeData(), { wrapper });

        expect(fetchLastDiary).not.toHaveBeenCalled()
    })
})