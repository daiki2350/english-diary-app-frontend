import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act, queries } from "@testing-library/react";
import getSavedQuestions from "~/api/getSavedQuestions";
import updateSavedQuestions from "~/api/updateSavedQuestions";
import useTraining from "../useTraining";

vi.mock('~/api/getSavedQuestions', () => ({
    default: vi.fn()
}))

vi.mock('~/api/updateSavedQuestions', () => ({
    default: vi.fn()
}))

beforeEach(() => {
  vi.clearAllMocks()
})

describe('when called useTraining', () => {
    it('return values properly', async () => {
        vi.mocked(getSavedQuestions).mockResolvedValue([{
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
            last_mistake_at: "2026-05-20"
        }])

        const { result } = renderHook(() => useTraining())

        await waitFor(() => {
            expect(result.current.currentQuestion).toEqual({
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
                last_mistake_at: "2026-05-20"
            })
        })
    })
})

describe('when answer a question', () => {
    it('choose the correct answer', async () => {
        vi.mocked(getSavedQuestions).mockResolvedValue([{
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
            last_mistake_at: "2026-05-20"
        }])

        const { result } = renderHook(() => useTraining())

        await waitFor(() => {
            expect(result.current.currentQuestion).toBeDefined()
        })

        act(() => {
            result.current.handleAnswer('no article')
        })

        await waitFor(() => {
            expect(result.current.userAnswer).toEqual('no article')
            expect(result.current.correctCounter).toBe(1)
            expect(result.current.questionsToSave).toEqual([{
                question: {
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
                    last_mistake_at: "2026-05-20"
                },
                isCorrect: true
            }])
        })
    })

    it('choose the wrong answer', async () => {
        vi.mocked(getSavedQuestions).mockResolvedValue([{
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
            last_mistake_at: "2026-05-20"
        }])

        const { result } = renderHook(() => useTraining())

        await waitFor(() => {
            expect(result.current.currentQuestion).toBeDefined()
        })

        act(() => {
            result.current.handleAnswer('a')
        })

        await waitFor(() => {
            expect(result.current.userAnswer).toEqual('a')
            expect(result.current.correctCounter).toBe(0)
            expect(result.current.questionsToSave).toEqual([{
                question: {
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
                    last_mistake_at: "2026-05-20"
                },
                isCorrect: false
            }])
        })
    })

    it('switch to next question', async () => {
        vi.mocked(getSavedQuestions).mockResolvedValue([{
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
            last_mistake_at: "2026-05-20"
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
            last_mistake_at: "2026-05-20"
        }])

        const { result } = renderHook(() => useTraining())

        await waitFor(() => {
            expect(result.current.currentQuestion).toBeDefined()
        })

        act(() => {
            result.current.handleAnswer('no article')
        })

        await waitFor(() => {
            expect(result.current.userAnswer).toEqual('no article')
        })

        act(() => {
            result.current.handleNext()
        })

        await waitFor(() => {
            expect(result.current.currentQuestion).toEqual({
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
                last_mistake_at: "2026-05-20"
            })
        })
    })
})

describe('when answer every questions', () => {
    it('switch to finish mode', async () => {
        vi.mocked(getSavedQuestions).mockResolvedValue([{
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
            last_mistake_at: "2026-05-20"
        }])

        const { result } = renderHook(() => useTraining())

        await waitFor(() => {
            expect(result.current.currentQuestion).toBeDefined()
        })

        act(() => {
            result.current.handleAnswer('no article')
        })

        act(() => {
            result.current.handleNext()
        })

        await waitFor(() => {
            expect(result.current.isFinished).toBe(true)
        })
    })

    it('calls updatedSavedQuestions', async () => {
        vi.mocked(getSavedQuestions).mockResolvedValue([{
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
            last_mistake_at: "2026-05-20"
        }])

        const { result } = renderHook(() => useTraining())

        await waitFor(() => {
            expect(result.current.currentQuestion).toBeDefined()
        })

        act(() => {
            result.current.handleAnswer('no article')
        })

        act(() => {
            result.current.handleNext()
        })

        await waitFor(() => {
            expect(updateSavedQuestions).toHaveBeenCalledTimes(1)
            expect(updateSavedQuestions).toHaveBeenCalledWith([{
                question: {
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
                    last_mistake_at: "2026-05-20"
                },
                isCorrect: true
            }])
        })
    })
})

describe('when getSavedQuestions returns empty array', () => {
    it('switch to empty mode', async () => {
        vi.mocked(getSavedQuestions).mockResolvedValue([])

        const { result } = renderHook(() => useTraining())

        await waitFor(() => {
            expect(result.current.isEmpty).toBe(true)
        })
    })
})