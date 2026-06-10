import { describe, expect, vi, it } from "vitest";
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import DiaryFormComponent from "../DiaryFormComponent";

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

const submitMock = vi.fn()

vi.mock('~/hooks/useSubmitDiaryForm', () => ({
    default: () => ({
        submit: submitMock,
    }),
}))

describe('render dairy form properly', () => {
    it('render component', () => {
        render(<DiaryFormComponent />)
        expect(screen.getByRole('heading')).toBeInTheDocument()
        expect(screen.getByLabelText('日記')).toBeInTheDocument()
        expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('when the form is empty, the button cant be clicked', () => {
        render(<DiaryFormComponent />)
        const button = screen.getByRole('button')
        expect(button).toBeDisabled()
    })

    it('when the form isnt empty, the button can ve clicked', async () => {
        const user = userEvent.setup()
        render(<DiaryFormComponent />)
        const textarea = screen.getByLabelText("日記")
        const button = screen.getByRole('button')
        await user.type(textarea, "I wrote a diary");
        expect(button).toBeEnabled();
    })

    it("calls submit with text and word count", async () => {
    const user = userEvent.setup()
    render(<DiaryFormComponent />)

    const textarea = screen.getByLabelText("日記")
    const button = screen.getByRole("button")

    await user.type(textarea, "I wrote a diary")
    await user.click(button)

    expect(submitMock).toHaveBeenCalledWith(
        "I wrote a diary",
        4
    )
    })  
})