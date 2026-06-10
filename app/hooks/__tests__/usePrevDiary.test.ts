import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import usePrevDiary from "../usePrevDiary";
import getPrevDiary from "~/api/getPrevDiary";

type GrammarIssue = {
  id: string;
  type: string;
  message: string;
  example_before?: string;
  example_after?: string;
};

type Diary = {
  id: number
  documentId: string
  locale?: string
  date?: string
  content?: string
  corrected_content?: string
  createdAt?: string
  feedback?: string
  grammar_issues?: GrammarIssue[]
  level?: string
  publishedAt?: string
  tokens_used?: number
  updatedAt?: string
  word_count?: number
}

type DiaryResponse = {
    diaries: Diary[]
}

vi.mock('~/api/getPrevDiary', () => ({
    default: vi.fn()
}))

beforeEach(() => {
    vi.clearAllMocks();
});


const mockDiary: Diary[] = 
    [{
        id: 1,
        documentId: "doc_1",
        locale: "en",
        date: "2026-04-10",
        content: "I go to work yesterday",
        corrected_content: "I went to work yesterday",
        createdAt: "2026-04-10T10:00:00.000Z",
        updatedAt: "2026-04-10T10:05:00.000Z",
        publishedAt: "2026-04-10T10:05:00.000Z",
        feedback: "時制に気をつけましょう",
        grammar_issues: [
            {
                id: "issue_1",
                type: "tense",
                message: "過去の出来事には過去形を使いましょう",
                example_before: "go",
                example_after: "went",
            },
        ],
        level: "B1",
        tokens_used: 120,
        word_count: 6,
    }]


describe('when users call the functions to increase or decrease counter', () => {
    it('increases or decreases counter', () => {
        vi.mocked(getPrevDiary).mockRejectedValue(new Error('Failed to fetch'))
        
        const { result } = renderHook(() => usePrevDiary())

        expect(result.current.counter).toBe(0)

        act(() => {
            result.current.onPrevDiary()
        })

        expect(result.current.counter).toBe(1)

        act(() => {
            result.current.onNextDiary()
        })

        expect(result.current.counter).toBe(0)
    }) 
})

describe('when users call getDiary function', () => {
    it('sets diary and diff data properly', async () => {
        vi.mocked(getPrevDiary).mockResolvedValue(mockDiary)

        const { result } = renderHook(() => usePrevDiary())

        expect(result.current.isLoading).toBe(true)

        await waitFor(() => {
            expect(result.current.isLoading).toBe(false)
            expect(result.current.diaries).toEqual([{
                id: 1,
                documentId: "doc_1",
                locale: "en",
                date: "2026-04-10",
                content: "I go to work yesterday",
                corrected_content: "I went to work yesterday",
                createdAt: "2026-04-10T10:00:00.000Z",
                updatedAt: "2026-04-10T10:05:00.000Z",
                publishedAt: "2026-04-10T10:05:00.000Z",
                feedback: "時制に気をつけましょう",
                grammar_issues: [
                    {
                        id: "issue_1",
                        type: "tense",
                        message: "過去の出来事には過去形を使いましょう",
                        example_before: "go",
                        example_after: "went",
                    },
                ],
                level: "B1",
                tokens_used: 120,
                word_count: 6,
            }])
        })

        expect(result.current.diffs).toHaveLength(4)
        expect(result.current.diffs[0]).toEqual({ value: "I ", added: false, removed: false, count: 1 })
        expect(result.current.diffs[1]).toEqual({ value: "go", added: false, removed: true, count: 1 })
        expect(result.current.diffs[2]).toEqual({ value: "went", added: true, removed:false, count: 1 })
        expect(result.current.diffs[3]).toEqual({ value: " to work yesterday", added: false, removed: false, count: 3 })
    })
})

describe('when it failed to fetch data', () => {
    it('sets error states', async () => {
        vi.mocked(getPrevDiary).mockRejectedValue(new Error('Failed to fetch'))

        const { result } = renderHook(() => usePrevDiary())

        expect(result.current.isError).toBe(false)
        expect(result.current.isLoading).toBe(true)

        await waitFor(() => {
            expect(result.current.isLoading).toBe(false)
            expect(result.current.isError).toBe(true)
        })
    })
})

describe('when the data is empty', () => {
    it('sets the empty data', async () => {
        vi.mocked(getPrevDiary).mockResolvedValue([])

        const { result } = renderHook(() => usePrevDiary())

        await waitFor(() => {
            expect(result.current.diaries).toEqual([])
            expect(result.current.diffs).toEqual([])
        })
    })
})
