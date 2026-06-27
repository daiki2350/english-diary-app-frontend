import { describe, it, expect, vi, beforeEach } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ChangeObject } from "diff";
import PrevDiariesComponent from "../PrevDiariesComponent";
import useFilteredPrevDiaries from "~/hooks/useFilteredPrevDiaries";
import { MemoryRouter } from "react-router";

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

type PrevDiaries = {
    diaries: Diary[],
    diffs: ChangeObject<string>[],
    counter: number,
    isLoading: boolean,
    isError: boolean,
    errorMsg: string,
    onPrevDiary: () => void,
    onNextDiary: () => void,
}

const mockDiaries: Diary[] = [
  {
    id: 1,
    documentId: "doc_1",
    content: "I go to work today",
    corrected_content: "I went to work today",
    feedback: "時制に気をつけましょう",
    grammar_issues: [
      {
        id: "issue_1",
        type: "tense",
        message: "過去形を使いましょう",
        example_before: "go",
        example_after: "went"
      },
      {
        id: "issue_2",
        type: "preposition",
        message: "前置詞の使い方に注意しましょう",
        example_before: "in",
        example_after: "at",
      },
    ],
    level: "B1",
  },
  {
    id: 2,
    documentId: "doc_2",
    content: "She is good in math",
    corrected_content: "She is good at math",
    feedback: "前置詞に注意",
    grammar_issues: [
      {
        id: "issue_2",
        type: "preposition",
        message: "前置詞の使い方に注意",
      },
    ],
    level: "B2",
  },
];

const mockDiffs: ChangeObject<string>[] = [
  { value: "I ", added: false, removed: false, count: 1 },
  { value: "go", added: false, removed: true, count: 1 },
  { value: "went", added: true, removed: false, count: 1 },
  { value: " to work today", added: false, removed: false, count: 1 },
];

const mockDiffs2: ChangeObject<string>[] = [
    { value: "She is good ", added: false, removed: false, count: 1 },
    { value: "in", added: false, removed: true, count: 1 },
    { value: "at", added: true, removed: false, count: 1 },
    { value: " math", added: false, removed: false, count: 1 },
]

const mockPrevDiariesPage1 = {
  diaries: mockDiaries,
  diffs: mockDiffs,
  counter: 0,
  isLoading: false,
  isError: false,
  errorMsg: '',
  onPrevDiary: vi.fn(),
  onNextDiary: vi.fn(),
};

const mockPrevDiariesPage2 = {
  diaries: mockDiaries,
  diffs: mockDiffs2,
  counter: 1,
  isLoading: false,
  isError: false,
  errorMsg: '',
  onPrevDiary: vi.fn(),
  onNextDiary: vi.fn(),
};

vi.mock('~/hooks/useFilteredPrevDiaries', () => ({
    default: vi.fn()
}))


describe('when user is new', () => {
    it('shows a message to write a diary', () => {
        const mockEmptyPrevDiaries: PrevDiaries = {
            diaries: [],
            diffs: [],
            counter: 0,
            isLoading: false,
            isError: false,
            errorMsg: '',
            onPrevDiary: vi.fn(),
            onNextDiary: vi.fn(),
        };
        
        vi.mocked(useFilteredPrevDiaries).mockReturnValue({
          filteredDiaries: [],
          filteredCounter: 0,
          filteredDiffs: [],
          onNextFilteredDiary: vi.fn(),
          onPrevFilteredDiary: vi.fn()
        })

        render(<PrevDiariesComponent {...mockEmptyPrevDiaries} />)

        expect(screen.getByText(/あなたの日記はまだありません。右のリンクから日記を書こう！/i)).toBeInTheDocument()
        expect(screen.getByText(/今すぐ日記を書く/)).toHaveAttribute('href', '/diaryform')
    })
})

describe('when it is loading', () => {
    it('shows loading component', () => {
        const mockPrevDiariesPage = {
            diaries: mockDiaries,
            diffs: mockDiffs,
            counter: 0,
            isLoading: true,
            isError: false,
            errorMsg: '',
            onPrevDiary: vi.fn(),
            onNextDiary: vi.fn(),
        };


        vi.mocked(useFilteredPrevDiaries).mockReturnValue({
          filteredDiaries: [],
          filteredCounter: 0,
          filteredDiffs: [],
          onNextFilteredDiary: vi.fn(),
          onPrevFilteredDiary: vi.fn()
        })

        render(<PrevDiariesComponent {...mockPrevDiariesPage} />)

        expect(screen.getByText(/loading/i)).toBeInTheDocument()
    })
})

describe('when it failed to fetch data', () => {
    it('shows error message', () => {
         const mockPrevDiariesPage = {
            diaries: mockDiaries,
            diffs: mockDiffs,
            counter: 0,
            isLoading: false,
            isError: true,
            errorMsg: 'エラー',
            onPrevDiary: vi.fn(),
            onNextDiary: vi.fn(),
        };

        vi.mocked(useFilteredPrevDiaries).mockReturnValue({
          filteredDiaries: [],
          filteredCounter: 0,
          filteredDiffs: [],
          onNextFilteredDiary: vi.fn(),
          onPrevFilteredDiary: vi.fn()
        })

        render(<MemoryRouter>
            <PrevDiariesComponent {...mockPrevDiariesPage} />
          </MemoryRouter> )

        expect(screen.getByText(/エラー/)).toBeInTheDocument()
    })
})

describe('when it has proper data', () => {
    it('shows the latest data of the diary', () => {
      vi.mocked(useFilteredPrevDiaries).mockReturnValue({
          filteredDiaries: mockDiaries,
          filteredCounter: 0,
          filteredDiffs: mockDiffs,
          onNextFilteredDiary: vi.fn(),
          onPrevFilteredDiary: vi.fn()
      })

      render(<PrevDiariesComponent {...mockPrevDiariesPage1} />)

      expect(screen.getByRole('button', {name: /前の日記/})).toBeInTheDocument()
      expect(screen.queryByRole('button', {name: /次の日記/})).not.toBeInTheDocument()

      expect(screen.getByLabelText('level')).toHaveTextContent(mockPrevDiariesPage1.diaries[mockPrevDiariesPage1.counter].level ?? '')

      expect(screen.queryByText(mockPrevDiariesPage1.diaries[mockPrevDiariesPage1.counter].content!)).not.toBeInTheDocument()

      expect(screen.queryByText(mockPrevDiariesPage1.diaries[mockPrevDiariesPage1.counter].corrected_content!)).not.toBeInTheDocument()

      expect(screen.getAllByTitle('diffs')).toHaveLength(4)
      expect(screen.getByText('I')).toHaveStyle({color: 'rgb(0, 0, 0)'})
      expect(screen.getByText('go')).toHaveStyle({color: 'rgb(255, 0, 0)'})
      expect(screen.getByText('went')).toHaveStyle({color: 'rgb(0, 128, 0)'})
      expect(screen.getByText('to work today')).toHaveStyle({color: 'rgb(0, 0, 0)'})

      const issues = screen.getAllByLabelText('issues')
      expect(issues).toHaveLength(2)
      expect(issues[0]).toHaveTextContent(/過去形を使いましょう/)
      expect(issues[1]).toHaveTextContent(/前置詞の使い方に注意しましょう/)

      expect(screen.getByLabelText('feedback')).toHaveTextContent(/時制に気をつけましょう/)
    })

    it('clicks the button to see both the original diary and corrected diary', async () => {
      vi.mocked(useFilteredPrevDiaries).mockReturnValue({
          filteredDiaries: mockDiaries,
          filteredCounter: 0,
          filteredDiffs: mockDiffs,
          onNextFilteredDiary: vi.fn(),
          onPrevFilteredDiary: vi.fn()
      })

      render(<PrevDiariesComponent {...mockPrevDiariesPage1} />)

      const mybutton = screen.getByRole('button', {name: /あなたの日記/})

      await userEvent.click(mybutton)

      expect(screen.getByText(mockPrevDiariesPage1.diaries[mockPrevDiariesPage1.counter].content!)).toBeInTheDocument()

      await userEvent.click(mybutton)

      expect(screen.queryByText(mockPrevDiariesPage1.diaries[mockPrevDiariesPage1.counter].content!)).not.toBeInTheDocument()
        
      const correcter_button = screen.getByRole('button', {name: /添削後の日記/})

      await userEvent.click(correcter_button)

      expect(screen.getByText(mockPrevDiariesPage1.diaries[mockPrevDiariesPage1.counter].corrected_content!)).toBeInTheDocument()

      await userEvent.click(correcter_button)

      expect(screen.queryByText(mockPrevDiariesPage1.diaries[mockPrevDiariesPage1.counter].corrected_content!)).not.toBeInTheDocument()
    })

    it('clicks the button to look a diary before the diary that it shows now', async () => {
      const mockOnNext = vi.fn()
      const mockOnPrev = vi.fn()
      vi.mocked(useFilteredPrevDiaries).mockReturnValue({
          filteredDiaries: mockDiaries,
          filteredCounter: 0,
          filteredDiffs: mockDiffs,
          onNextFilteredDiary: vi.fn(),
          onPrevFilteredDiary: mockOnPrev
      })

      const { rerender } = render(<PrevDiariesComponent {...mockPrevDiariesPage1} />)

      const before_button = screen.getByRole('button', {name: /前の日記/})
      expect(screen.queryByRole('button', {name: /次の日記/})).not.toBeInTheDocument()

      await userEvent.click(before_button)

      expect(mockOnPrev).toHaveBeenCalledTimes(1)

      vi.mocked(useFilteredPrevDiaries).mockReturnValue({
          filteredDiaries: mockDiaries,
          filteredCounter: 1,
          filteredDiffs: mockDiffs2,
          onNextFilteredDiary: mockOnNext,
          onPrevFilteredDiary: vi.fn()
      })

      rerender(<PrevDiariesComponent {...mockPrevDiariesPage2} />)

      expect(screen.getByLabelText('level')).toHaveTextContent(mockPrevDiariesPage2.diaries[mockPrevDiariesPage2.counter].level ?? '')

      expect(screen.getByLabelText('feedback')).not.toHaveTextContent(/時制に気をつけましょう/)
      expect(screen.getByLabelText('feedback')).toHaveTextContent(/前置詞に注意/)
    })

    it('clcks the button to look a diary afterthe diary that it shows now', async () => {
      const mockOnNext = vi.fn()
      const mockOnPrev = vi.fn()

      vi.mocked(useFilteredPrevDiaries).mockReturnValue({
          filteredDiaries: mockDiaries,
          filteredCounter: 1,
          filteredDiffs: mockDiffs2,
          onNextFilteredDiary: mockOnNext,
          onPrevFilteredDiary: vi.fn()
      })

      const { rerender } = render(<PrevDiariesComponent {...mockPrevDiariesPage2} />)

      const after_button = screen.getByRole('button', {name: /次の日記/i})

      expect(screen.queryByRole('button', {name: /前の日記/})).not.toBeInTheDocument()

      await userEvent.click(after_button)

      expect(mockOnNext).toHaveBeenCalledTimes(1)

      vi.mocked(useFilteredPrevDiaries).mockReturnValue({
          filteredDiaries: mockDiaries,
          filteredCounter: 0,
          filteredDiffs: mockDiffs,
          onNextFilteredDiary: vi.fn(),
          onPrevFilteredDiary: mockOnPrev
      })

      rerender(<PrevDiariesComponent {...mockPrevDiariesPage1} />)

      expect(screen.getByLabelText('level')).toHaveTextContent(mockPrevDiariesPage1.diaries[mockPrevDiariesPage1.counter].level ?? '')

      expect(screen.getByLabelText('feedback')).toHaveTextContent(/時制に気をつけましょう/)
      expect(screen.getByLabelText('feedback')).not.toHaveTextContent(/前置詞に注意/)
    })
})