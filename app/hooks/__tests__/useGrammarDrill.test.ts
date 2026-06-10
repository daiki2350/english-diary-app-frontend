import { describe, it, expect, vi } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import createDrill from "~/api/createDrill";
import getLevel from "~/api/getDrillLevel";
import saveQuestions from "~/api/saveQuestions";
import useGrammarDrill from "../useGrammarDrill";

vi.mock('~/api/createDrill', () => ({
    default: vi.fn()
}))

vi.mock('~/api/getDrillLevel', () => ({
    default: vi.fn()
}))

vi.mock('~/api/saveQuestions', () => ({
    default: vi.fn()
}))


const issues = [
    { label: "tense", count: 5 },
    { label: "preposition", count: 3 },
]

const examples = {
    tense: {
        before: "I go to work yesterday",
        after: "I went to work yesterday",
    },
    preposition: {
        before: "She is good in math",
        after: "She is good at math",
    },
}

const GrammarIssues = {
    issues: issues,
    examples: examples
}

describe('when this hook is called', () => {
    it('return values properly', async () => {
        vi.mocked(createDrill).mockResolvedValue([{
            id: "1",
            question: 'He gave me ___ advice that changed my life.',
            choices: ["an", "a", "the", "no article"],
            answer: "no article",
            genre: "冠詞",
            difficulty: "B2",
            explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。"
        }])

        vi.mocked(getLevel).mockResolvedValue({
            baseLevel: 'B1',
            drillLevel: 'B2'
        })

        vi.mocked(saveQuestions).mockResolvedValue(undefined)

        const { result } = renderHook(() => useGrammarDrill(GrammarIssues))

        await waitFor(() => {
            expect(result.current.currentQuestion).toEqual({
                id: "1",
                question: 'He gave me ___ advice that changed my life.',
                choices: ["an", "a", "the", "no article"],
                answer: "no article",
                genre: "冠詞",
                difficulty: "B2",
                explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。"
            })
        })
        
    })
})


describe('when called handleAnswer', () => {
    it('choose the correct answer', async () => {
        vi.mocked(createDrill).mockResolvedValue([{
            id: "1",
            question: 'He gave me ___ advice that changed my life.',
            choices: ["an", "a", "the", "no article"],
            answer: "no article",
            genre: "冠詞",
            difficulty: "B2",
            explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。"
        }])

        vi.mocked(getLevel).mockResolvedValue({
            baseLevel: 'B1',
            drillLevel: 'B2'
        })

        const { result } = renderHook(() => useGrammarDrill(GrammarIssues))

        await waitFor(() => {
            expect(result.current.currentQuestion).toBeDefined()
        })

        act(() => {
            result.current.handleAnswer('no article')
        })

        expect(result.current.userAnswer).toEqual('no article')
        expect(result.current.correctCounter).toBe(1)
    }) 

    it('choose the wrong answer', async () => {
        vi.mocked(createDrill).mockResolvedValue([{
            id: "1",
            question: 'He gave me ___ advice that changed my life.',
            choices: ["an", "a", "the", "no article"],
            answer: "no article",
            genre: "冠詞",
            difficulty: "B2",
            explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。"
        }])

        vi.mocked(getLevel).mockResolvedValue({
            baseLevel: 'B1',
            drillLevel: 'B2'
        })

        const { result } = renderHook(() => useGrammarDrill(GrammarIssues))

        await waitFor(() => {
            expect(result.current.currentQuestion).toBeDefined()
        })

        act(() => {
            result.current.handleAnswer('a')
        })

        expect(result.current.userAnswer).toEqual('a')
        expect(result.current.correctCounter).toBe(0)
    })
})

describe('when called handleNext', () => {
    it('switch to next question', async () => {
        vi.mocked(createDrill).mockResolvedValue([{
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

        vi.mocked(getLevel).mockResolvedValue({
            baseLevel: 'B1',
            drillLevel: 'B2'
        })

        const { result } = renderHook(() => useGrammarDrill(GrammarIssues))

        await waitFor(() => {
            expect(result.current.currentQuestion).toBeDefined()
        })

        act(() => {
            result.current.handleNext()
        })

        expect(result.current.currentQuestion).toEqual({
            id: "2",
            question: "She is good ___ math.",
            choices: ["in", "on", "at", "for"],
            answer: "at",
            genre: "前置詞",
            difficulty: "B1",
            explanation: "「be good at」は「〜が得意」という意味で、前置詞は at を使います。"
        })
    })

    it('switch to review mode', async () => {
        vi.mocked(createDrill).mockResolvedValue([{
            id: "1",
            question: 'He gave me ___ advice that changed my life.',
            choices: ["an", "a", "the", "no article"],
            answer: "no article",
            genre: "冠詞",
            difficulty: "B2",
            explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。"
        }])

        vi.mocked(getLevel).mockResolvedValue({
            baseLevel: 'B1',
            drillLevel: 'B2'
        })

        const { result } = renderHook(() => useGrammarDrill(GrammarIssues))

        await waitFor(() => {
            expect(result.current.currentQuestion).toBeDefined()
        })

        act(() => {
            result.current.handleAnswer('a')
        })

        await waitFor(() => {
            expect(result.current.userAnswer).toBe('a')
        })

        act(() => {
            result.current.handleNext()
        })

        expect(result.current.reviewMode).toBe(true)
    })

    it('switch to review mode', async () => {
        vi.mocked(createDrill).mockResolvedValue([{
            id: "1",
            question: 'He gave me ___ advice that changed my life.',
            choices: ["an", "a", "the", "no article"],
            answer: "no article",
            genre: "冠詞",
            difficulty: "B2",
            explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。"
        }])

        vi.mocked(getLevel).mockResolvedValue({
            baseLevel: 'B1',
            drillLevel: 'B2'
        })

        const { result } = renderHook(() => useGrammarDrill(GrammarIssues))

        await waitFor(() => {
            expect(result.current.currentQuestion).toBeDefined()
        })

        act(() => {
            result.current.handleAnswer('no article')
        })

        await waitFor(() => {
            expect(result.current.userAnswer).toBe('no article')
        })

        act(() => {
            result.current.handleNext()
        })

        expect(result.current.isFinished).toBe(true)
    })
})

describe('when it is review mode', () => {
    it('unable to increase correct counter', async () => {
        vi.mocked(createDrill).mockResolvedValue([{
            id: "1",
            question: 'He gave me ___ advice that changed my life.',
            choices: ["an", "a", "the", "no article"],
            answer: "no article",
            genre: "冠詞",
            difficulty: "B2",
            explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。"
        }])

        vi.mocked(getLevel).mockResolvedValue({
            baseLevel: 'B1',
            drillLevel: 'B2'
        })

        const { result } = renderHook(() => useGrammarDrill(GrammarIssues))

        await waitFor(() => {
            expect(result.current.currentQuestion).toBeDefined()
        })

        act(() => {
            result.current.handleAnswer('a')
        })

        await waitFor(() => {
            expect(result.current.userAnswer).toBe('a')
        })

        act(() => {
            result.current.handleNext()
        })

        expect(result.current.reviewMode).toBe(true)

        act(() => {
            result.current.handleAnswer('no article')
        })

        await waitFor(() => {
            expect(result.current.userAnswer).toBe('no article')
            expect(result.current.correctCounter).toBe(0)
        })
    })
})

describe('when called onSaveQuestions', () => {
    it('saves wrong questions without id', async () => {
        vi.mocked(createDrill).mockResolvedValue([{
            id: "1",
            question: 'He gave me ___ advice that changed my life.',
            choices: ["an", "a", "the", "no article"],
            answer: "no article",
            genre: "冠詞",
            difficulty: "B2",
            explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。"
        }])

        vi.mocked(getLevel).mockResolvedValue({
            baseLevel: 'B1',
            drillLevel: 'B2'
        })

        const { result } = renderHook(() => useGrammarDrill(GrammarIssues))

        await waitFor(() => {
            expect(result.current.currentQuestion).toBeDefined()
        })

        act(() => {
            result.current.handleAnswer('a')
        })

        await waitFor(() => {
            expect(result.current.userAnswer).toEqual('a')
        })

        await act(async () => {
            await result.current.onSaveQuestions()
        })

        expect(saveQuestions).toHaveBeenCalledTimes(1);

        expect(saveQuestions).toHaveBeenCalledWith([
            expect.objectContaining({
                question: 'He gave me ___ advice that changed my life.',
                choices: ["an", "a", "the", "no article"],
                answer: "no article",
                genre: "冠詞",
                difficulty: "B2",
                explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。",
                wrong_count: 1,
                correct_streak: 0,
                last_mistake_at: expect.any(String),
            }),
        ]);
    })
})