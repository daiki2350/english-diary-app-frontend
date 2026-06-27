import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import useSubmitDiaryForm from "../useSubmitDiaryForm";
import submitDiary from "~/api/submitDiary";


const navigateMock = vi.fn();
const invalidateQueriesMock = vi.fn();

vi.mock("react-router", () => ({
  useNavigate: () => navigateMock,
}));

vi.mock("@tanstack/react-query", () => ({
  useQueryClient: () => ({
    invalidateQueries: invalidateQueriesMock,
  }),
}));

vi.mock('~/api/submitDiary', () => ({
    default: vi.fn()
}))

describe('when users call submit function', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })
    it('submits diary and navigates with the data', async () => {
        vi.mocked(submitDiary).mockResolvedValue({
            corrected_content: "I went to work yesterday",
            grammar_issues: [
                {
                id: "issue_1",
                type: "tense",
                message: "Use past tense",
                },
            ],
            feedback: "Be careful with tense",
            level: "B1",
        });

        const { result } = renderHook(() => useSubmitDiaryForm())

        await result.current.submit("I go to work yesterday", 6)

        await waitFor(() => {
            expect(submitDiary).toHaveBeenCalledWith({
                text: "I go to work yesterday",
                wordsCount: 6,
            })

            expect(invalidateQueriesMock).toHaveBeenCalledWith({
                queryKey: ["weeklyLevel"],
            })
            expect(invalidateQueriesMock).toHaveBeenCalledWith({
                queryKey: ["monthlyWords"],
            })
            expect(invalidateQueriesMock).toHaveBeenCalledWith({
                queryKey: ["streak"],
            })
            expect(invalidateQueriesMock).toHaveBeenCalledWith({
                queryKey: ["lastDiary"],
            })

            expect(navigateMock).toHaveBeenCalledWith('/showresult', {
                state: {
                    corrected: "I went to work yesterday",
                    grammar_issues: [
                        {
                        id: "issue_1",
                        type: "tense",
                        message: "Use past tense",
                        },
                    ],
                    feedback: "Be careful with tense",
                    level: "B1",
                    original: 'I go to work yesterday'
                }
            })
        })
    })


    it("throws an error when submitDiary fails", async () => {
        vi.mocked(submitDiary).mockRejectedValue(new Error("API failed"));

        const { result } = renderHook(() => useSubmitDiaryForm());

        await act(async () => {
            await result.current.submit("I go to work yesterday", 6)
        })

        expect(result.current.errorMsg).toBe("API failed")

        expect(navigateMock).not.toHaveBeenCalled();
    });
})