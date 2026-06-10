import { describe, it, expect, vi } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import useFilteredPrevDiaries from "../useFilteredPrevDiaries";

const mockDiaries = [
  {
    id: 1,
    documentId: "doc_1",
    content: "I go to work",
    corrected_content: "I went to work",
    createdAt: "2026-05-10",
    level: "B1",
    feedback: "時制に気をつけましょう",
    grammar_issues: [
      {
        id: "g1",
        type: "tense",
        message: "過去形を使いましょう",
        example_before: "go",
        example_after: "went",
      },
    ],
  },
  {
    id: 2,
    documentId: "doc_2",
    content: "She is good in math",
    corrected_content: "She is good at math",
    createdAt: "2026-05-12",
    level: "B2",
    feedback: "前置詞に注意",
    grammar_issues: [
      {
        id: "g2",
        type: "preposition",
        message: "前置詞の使い方に注意",
        example_before: "in",
        example_after: "at",
      },
    ],
  },
  {
    id: 3,
    documentId: "doc_3",
    content: "I am happy",
    corrected_content: "I am very happy",
    createdAt: "2026-05-15",
    level: "B1",
    feedback: "副詞を使うとより自然",
    grammar_issues: [],
  },
]

describe('when filtered level is all', () => {
    it('return every diaries', () => {
        const filteredLevel = 'All'
        const FilteredDayFrom = ''
        const filteredDayTo = ''

        const {result} = renderHook(() => useFilteredPrevDiaries(mockDiaries, filteredLevel, FilteredDayFrom, filteredDayTo))

        expect(result.current.filteredDiaries).toHaveLength(3)
        expect(result.current.filteredDiaries).toEqual(mockDiaries)
        expect(result.current.filteredDiffs.length).toBeGreaterThan(0)
    })
})

describe('when filtered level is set', () => {
    it('return the diaries which have the same level as filtered level', () => {
        const filteredLevel = 'B1'
        const FilteredDayFrom = ''
        const filteredDayTo = ''

        const {result} = renderHook(() => useFilteredPrevDiaries(mockDiaries, filteredLevel, FilteredDayFrom, filteredDayTo))

        const filteredDiaries = [
            {
                id: 1,
                documentId: "doc_1",
                content: "I go to work",
                corrected_content: "I went to work",
                createdAt: "2026-05-10",
                level: "B1",
                feedback: "時制に気をつけましょう",
                grammar_issues: [
                    {
                        id: "g1",
                        type: "tense",
                        message: "過去形を使いましょう",
                        example_before: "go",
                        example_after: "went",
                    },
                ],
            },
            {
                id: 3,
                documentId: "doc_3",
                content: "I am happy",
                corrected_content: "I am very happy",
                createdAt: "2026-05-15",
                level: "B1",
                feedback: "副詞を使うとより自然",
                grammar_issues: [],
            }
        ]

        expect(result.current.filteredDiaries).toHaveLength(2)
        expect(result.current.filteredDiaries).toEqual(filteredDiaries)
    })

    it('return empty array', () => {
        const filteredLevel = 'C1'
        const FilteredDayFrom = ''
        const filteredDayTo = ''

        const {result} = renderHook(() => useFilteredPrevDiaries(mockDiaries, filteredLevel, FilteredDayFrom, filteredDayTo))

        expect(result.current.filteredDiaries).toHaveLength(0)
        expect(result.current.filteredDiaries).toEqual([])
    })
})

describe('when filtered date is set', () => {
    it('return the diaries which are written after the date', () => {
        const filteredLevel = 'All'
        const FilteredDayFrom = '2026-05-12'
        const filteredDayTo = ''

        const {result} = renderHook(() => useFilteredPrevDiaries(mockDiaries, filteredLevel, FilteredDayFrom, filteredDayTo))


        const filteredDiaries = [
            {
                id: 2,
                documentId: "doc_2",
                content: "She is good in math",
                corrected_content: "She is good at math",
                createdAt: "2026-05-12",
                level: "B2",
                feedback: "前置詞に注意",
                grammar_issues: [
                    {
                        id: "g2",
                        type: "preposition",
                        message: "前置詞の使い方に注意",
                        example_before: "in",
                        example_after: "at",
                    },
                ],
            },
            {
                id: 3,
                documentId: "doc_3",
                content: "I am happy",
                corrected_content: "I am very happy",
                createdAt: "2026-05-15",
                level: "B1",
                feedback: "副詞を使うとより自然",
                grammar_issues: [],
            }
        ]

        expect(result.current.filteredDiaries).toHaveLength(2)
        expect(result.current.filteredDiaries).toEqual(filteredDiaries)
    })

    it('return the diaries which are written before the date', () => {
        const filteredLevel = 'All'
        const FilteredDayFrom = ''
        const filteredDayTo = '2026-05-12'

        const {result} = renderHook(() => useFilteredPrevDiaries(mockDiaries, filteredLevel, FilteredDayFrom, filteredDayTo))


        const filteredDiaries = [
            {
                id: 1,
                documentId: "doc_1",
                content: "I go to work",
                corrected_content: "I went to work",
                createdAt: "2026-05-10",
                level: "B1",
                feedback: "時制に気をつけましょう",
                grammar_issues: [
                    {
                        id: "g1",
                        type: "tense",
                        message: "過去形を使いましょう",
                        example_before: "go",
                        example_after: "went",
                    },
                ],
            },
            {
                id: 2,
                documentId: "doc_2",
                content: "She is good in math",
                corrected_content: "She is good at math",
                createdAt: "2026-05-12",
                level: "B2",
                feedback: "前置詞に注意",
                grammar_issues: [
                    {
                        id: "g2",
                        type: "preposition",
                        message: "前置詞の使い方に注意",
                        example_before: "in",
                        example_after: "at",
                    },
                ],
            },
        ]

        expect(result.current.filteredDiaries).toHaveLength(2)
        expect(result.current.filteredDiaries).toEqual(filteredDiaries)
    })    

    it('return empty array', () => {
        const filteredLevel = 'All'
        const FilteredDayFrom = ''
        const filteredDayTo = '2026-04-10'

        const {result} = renderHook(() => useFilteredPrevDiaries(mockDiaries, filteredLevel, FilteredDayFrom, filteredDayTo))

        expect(result.current.filteredDiaries).toHaveLength(0)
        expect(result.current.filteredDiaries).toEqual([])
    })
})

describe('when called function to increase or decrease the counter', () => {
    it('calls onPrevFilteredDiary', () => {
        const filteredLevel = 'All'
        const FilteredDayFrom = ''
        const filteredDayTo = ''

        const {result} = renderHook(() => useFilteredPrevDiaries(mockDiaries, filteredLevel, FilteredDayFrom, filteredDayTo))

        act(() => {
            result.current.onPrevFilteredDiary()
        })

            
        expect(result.current.filteredCounter).toBe(1)
    })

    it('calls onPNextFilteredDiary', () => {
        const filteredLevel = 'All'
        const FilteredDayFrom = ''
        const filteredDayTo = ''

        const {result} = renderHook(() => useFilteredPrevDiaries(mockDiaries, filteredLevel, FilteredDayFrom, filteredDayTo))

        act(() => {
            result.current.onNextFilteredDiary()
        })

            
        expect(result.current.filteredCounter).toBe(-1)
    })
})

describe('when filter is changed', () => {
    it('reset the counter', () => {

        const { result, rerender } = renderHook(
            ({ filteredLevel, filteredDayFrom, filteredDayTo }) =>
                useFilteredPrevDiaries(
                mockDiaries,
                filteredLevel,
                filteredDayFrom,
                filteredDayTo
            ),
            {
                initialProps: {
                filteredLevel: 'All',
                filteredDayFrom: '',
                filteredDayTo: '',
                },
            }
        )

        act(() => {
            result.current.onPrevFilteredDiary()
        })

        expect(result.current.filteredCounter).toBe(1)

        rerender({
            filteredLevel: 'B1',
            filteredDayFrom: '',
            filteredDayTo: '',
        })

        expect(result.current.filteredCounter).toBe(0)
    })
})