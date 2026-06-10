import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import useRecentLevel from "../useRecentLevel";
import getRecentLevels from "~/api/getRecentLevels";

type WeeklyLevel = {
    week: number;
    avgLevel: string | null;
}

vi.mock('~/api/getRecentLevels', () => ({
    default: vi.fn()
}))

const mockWeeklyLevels = [
    {
        week: 1,
        avgLevel: 'B1',
    },
    {
        week: 2,
        avgLevel: 'B1',
    },
    {
        week: 3,
        avgLevel: 'B1',
    },
    {
        week: 4,
        avgLevel: 'B2'
    },
    {
        week: 5,
        avgLevel: 'B2'
    },
    {
        week: 6,
        avgLevel: 'B2'
    },
    {
        week: 7,
        avgLevel: 'C1',
    },
    {
        week: 8, 
        avgLevel: 'C1',
    },
    {
        week: 9,
        avgLevel: 'C1'
    },
    {
        week: 10,
        avgLevel: 'C1'
    },
    {
        week: 11,
        avgLevel: 'C2'
    },
    {
        week: 12,
        avgLevel: 'C2'
    }
]

const mockEmptyWeeklyLevels = [
  { week: 1, avgLevel: null },
  { week: 2, avgLevel: null },
  { week: 3, avgLevel: null },
  { week: 4, avgLevel: null },
  { week: 5, avgLevel: null },
  { week: 6, avgLevel: null },
  { week: 7, avgLevel: null },
  { week: 8, avgLevel: null },
  { week: 9, avgLevel: null },
  { week: 10, avgLevel: null },
  { week: 11, avgLevel: null },
  { week: 12, avgLevel: null },
];

beforeEach(() => {
    vi.clearAllMocks()
})

describe('when users call getRecentLevels function', () => {
    it('sets the data of weekly level', async () => {
        vi.mocked(getRecentLevels).mockResolvedValue(mockWeeklyLevels)

        const { result } = renderHook(() => useRecentLevel())

        expect(result.current.loading).toBe(true)

        await waitFor(() => {
            expect(result.current.loading).toBe(false)
            expect(result.current.weeks).toHaveLength(12)
            expect(result.current.levels[0]).toEqual('B1')
            expect(result.current.levels[11]).toEqual('C2')
        })
    })

    it('sets 12 null levels when there is no diary data in 12 weeks', async () => {
        vi.mocked(getRecentLevels).mockResolvedValue(mockEmptyWeeklyLevels)

        const { result } = renderHook(() => useRecentLevel())

        await waitFor(() => {
            expect(result.current.weeks).toHaveLength(12)
            expect(result.current.levels.every((level) => level === null)).toBe(true);
        })
    })
})
