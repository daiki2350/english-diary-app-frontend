import { describe, it, expect, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import getGrammarIssuesDetail from "~/api/getGrammarIssuesDetail";
import useGrammarIssuesDetail from "../useGrammarIssuesDeatail";

const navigateMock = vi.fn()

vi.mock('~/api/getGrammarIssuesDetail', () => ({
    default: vi.fn()
}))

vi.mock("react-router", () => ({
  useNavigate: () => navigateMock,
}));

describe('useGrammarIssues', () => {
    it('returns grammar issues', async() => {
        vi.mocked(getGrammarIssuesDetail).mockResolvedValue({
            trends: [
                {
                    label: 'tense', count: 3
                },
                {
                    label: 'preposition', count: 6
                }
            ],
            examples: {
                tense: {
                    before: "I go to work yesterday",
                    after: "I went to work yesterday",
                },
                preposition: {
                    before: "She is good in math",
                    after: "She is good at math",
                },
            }
        })

        const { result } = renderHook(() => useGrammarIssuesDetail())

        await waitFor(() => {
            expect(result.current.issues).toHaveLength(2)
            expect(result.current.issues[0].label).toBe('tense')
            expect(result.current.issues[1].count).toBe(6)
            expect(result.current.examples.tense.before).toBe("I go to work yesterday")
            expect(result.current.examples.preposition.after).toBe('She is good at math')
        })
        
    })
})