import { describe, it, expect, vi, beforeEach } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event"
import { useLocation } from "react-router";
import CorrectedDiaryComponent from "../CorrectedDiaryComponent";
import useCorrectedDiary from "~/hooks/useCorrectedDiary";

type GrammarIssue = {
  id: string;
  type: string;
  message: string;
  example_before?: string;
  example_after?: string;
};

const mockDiaryResult = {
  level: "B1",
  original: "I go to work today",
  corrected: "I went to work today",
  grammar_issues: [
    {
      id: "issues_1",
      type: "tense",
      message: "過去の事象には過去形を使いましょう",
      example_before: "go",
      example_after: "went",
    },
  ],
  feedback: "時制に気をつけましょう",
  handleNavigate: vi.fn()
};

const mockCorrectedDiary = {
  ...mockDiaryResult,
  diffs: [
    { value: "I ", added: false, removed: false, count: 1 },
    { value: "go", added: false, removed: true, count: 1 },
    { value: "went", added: true, removed:false, count: 1 },
    { value: " to work today", added: false, removed: false, count: 3 },
  ],
};

/*

vi.mock('react-router', () => ({
    useLocation: vi.fn()
}))

vi.mock('~/hooks/useCorrectedDiary', () => ({
    default: vi.fn()
}))

beforeEach(() => {
  vi.mocked(useLocation).mockReturnValue({
    state: mockDiaryResult,
  } as any);

  vi.mocked(useCorrectedDiary).mockReturnValue(mockCorrectedDiary);
});

*/

describe('renders the result of corrected diary properly', () => {
    it('renders component', () => {
        render(<CorrectedDiaryComponent {...mockCorrectedDiary}/>)

        const header = screen.getAllByRole('heading')
        expect(header).toHaveLength(5)
        expect(screen.getByText(mockDiaryResult.level)).toBeInTheDocument()
        expect(screen.getByText(mockDiaryResult.feedback)).toBeInTheDocument()
        expect(screen.getAllByTitle('diffs')).toHaveLength(4)
        expect(screen.getByText('I')).toHaveStyle({color: 'rgb(0, 0, 0)'})
        expect(screen.getByText('go')).toHaveStyle({color: 'rgb(255, 0, 0)'})
        expect(screen.getByText('went')).toHaveStyle({color: 'rgb(0, 128, 0)'})
        expect(screen.getByText('to work today')).toHaveStyle({color: 'rgb(0, 0, 0)'})
        expect(screen.getAllByTitle('grammar_issues')).toHaveLength(1)
    })
    

    it("changes original diary button text when toggled", async () => {
        render(<CorrectedDiaryComponent {...mockCorrectedDiary}/>);

        expect(screen.getByRole("button", { name: "あなたの日記 +" })).toBeInTheDocument();

        await userEvent.click(screen.getByRole("button", { name: "あなたの日記 +" }));

        expect(screen.getByRole("button", { name: "あなたの日記 -" })).toBeInTheDocument();
    });

    it("shows and hides original diary when button is clicked", async () => {
        render(<CorrectedDiaryComponent {...mockCorrectedDiary}/>)

        // hidden by default
        expect(screen.queryByText(mockDiaryResult.original)).not.toBeInTheDocument()

        // click
        await userEvent.click(screen.getByText("あなたの日記 +"))

        // now visible
        expect(screen.getByText(mockDiaryResult.original)).toBeInTheDocument()

        await userEvent.click(screen.getByText("あなたの日記 -"))

        expect(screen.queryByText(mockDiaryResult.original)).not.toBeInTheDocument();

    })

    it("shows and hides corrected diary when button is clicked", async () => {
        render(<CorrectedDiaryComponent {...mockCorrectedDiary}/>)

        // hidden by default
        expect(screen.queryByText(mockDiaryResult.corrected)).not.toBeInTheDocument()

        // click
        await userEvent.click(screen.getByText("添削後の日記 +"))

        // now visible
        expect(screen.getByText(mockDiaryResult.corrected)).toBeInTheDocument()

        await userEvent.click(screen.getByText("添削後の日記 -"))

        // now visible
        expect(screen.queryByText(mockDiaryResult.corrected)).not.toBeInTheDocument()
    })
})