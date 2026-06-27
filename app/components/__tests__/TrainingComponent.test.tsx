import { describe, it, expect, vi } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TrainingComponent from "../TrainingComponent";
import useTraining from "~/hooks/useTraining";
import { MemoryRouter } from "react-router";

vi.mock('~/hooks/useTraining', () => ({
    default: vi.fn()
}))

const currentQuestion = {
    id: "1",
    question: 'He gave me ___ advice that changed my life.',
    choices: ["an", "a", "the", "no article"],
    answer: "no article",
    genre: "冠詞",
    difficulty: "B2",
    explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。",
    wrong_count: 1,
    learning_status: 'active',
    correct_streak: 0,
    last_mistake_at: '2026-05-16'
}

describe('when user have some questions', () => {
    it('render component properly', () => {
        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: vi.fn(),
            handleNext: vi.fn(),
            loadNextPage: vi.fn()
        })

        render(<TrainingComponent />)

        expect(screen.getByLabelText("question")).toHaveTextContent(new RegExp(currentQuestion.question))
                
        const expectedChoices = ["an", "a", "the", "no article"]
        expectedChoices.forEach((choice) => {
            expect(screen.getByRole("button", { name: choice })).toBeInTheDocument()
        })
    })
})

describe('when user answer a question', () => {
    it('choose correct answer', async () => {
        const handleAnswer = vi.fn()

        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            loadNextPage: vi.fn()
        })

        const { rerender } = render(<TrainingComponent />)

        await userEvent.click(screen.getByRole('button', {name: /no article/}))

        expect(handleAnswer).toHaveBeenCalledTimes(1)

        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: 'no article',
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: vi.fn(),
            handleNext: vi.fn(),
            loadNextPage: vi.fn()
        })

        rerender(<TrainingComponent />)

        expect(screen.getByLabelText('correct')).toBeInTheDocument()
    })

    it('choose wrong answer', async () => {
        const handleAnswer = vi.fn()

        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            loadNextPage: vi.fn()
        })

        const { rerender } = render(<TrainingComponent />)

        await userEvent.click(screen.getByRole('button', {name: /an/}))

        expect(handleAnswer).toHaveBeenCalledTimes(1)

        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: 'an',
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: vi.fn(),
            handleNext: vi.fn(),
            loadNextPage: vi.fn()
        })

        rerender(<TrainingComponent />)

        expect(screen.getByLabelText('wrong')).toBeInTheDocument()
    })
})

describe('when you finish current questions', () => {
    it('switch to finish mode', async () => {
        const handleNext = vi.fn()

        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: vi.fn(),
            handleNext: handleNext,
            loadNextPage: vi.fn()
        })

        const { rerender } = render(<TrainingComponent />)

        await userEvent.click(screen.getByRole('button', {name: /an/}))

        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: 'an',
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: vi.fn(),
            handleNext: handleNext,
            loadNextPage: vi.fn()
        })

        rerender(<TrainingComponent />)

        await userEvent.click(screen.getByRole('button', {name: /次の問題へ/}))

        expect(handleNext).toHaveBeenCalledTimes(1)

        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: false,
            isLoading: false,
            isFinished: true,
            isError: false,
            errorMsg: '',
            handleAnswer: vi.fn(),
            handleNext: handleNext,
            loadNextPage: vi.fn()
        })

        rerender(<MemoryRouter>
                    <TrainingComponent />
                </MemoryRouter>)

        expect(screen.getByLabelText('accuracy')).toBeInTheDocument()
    })
})

describe('when there is no more question', () => {
    it('switch to empty mode', async () => {
        const handleNext = vi.fn()
        const loadNextPage = vi.fn()

        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: vi.fn(),
            handleNext: handleNext,
            loadNextPage: loadNextPage
        })

        const { rerender } = render(<TrainingComponent />)

        await userEvent.click(screen.getByRole('button', {name: /an/}))

        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: 'an',
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: vi.fn(),
            handleNext: handleNext,
            loadNextPage: loadNextPage
        })

        rerender(<TrainingComponent />)

        await userEvent.click(screen.getByRole('button', {name: /次の問題へ/}))
    
        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: false,
            isLoading: false,
            isFinished: true,
            isError: false,
            errorMsg: '',
            handleAnswer: vi.fn(),
            handleNext: handleNext,
            loadNextPage: loadNextPage
        })

        rerender(<MemoryRouter>
                    <TrainingComponent />
                </MemoryRouter>)

        await userEvent.click(screen.getByRole('button', {name: /復習を続ける/}))

        expect(loadNextPage).toHaveBeenCalledTimes(1)

        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: true,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: vi.fn(),
            handleNext: handleNext,
            loadNextPage: loadNextPage
        })

        rerender(<MemoryRouter>
                    <TrainingComponent />
                </MemoryRouter>)


        expect(screen.getByLabelText('done')).toBeInTheDocument()
    })
})

describe('when it is finish mode', () => {
    it('click link to go back to home', () => {
        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: false,
            isLoading: false,
            isFinished: true,
            isError: false,
            errorMsg: '',
            handleAnswer: vi.fn(),
            handleNext: vi.fn(),
            loadNextPage: vi.fn()
        })

        render(<MemoryRouter>
            <TrainingComponent />
        </MemoryRouter>)

        expect(screen.getByRole('link', {name: /ホームに戻る/i})).toHaveAttribute('href', '/')
    })

    it('click button to get another drill', async () => {
        const loadNextPage = vi.fn()
        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            questionsToSave: [],
            isEmpty: false,
            isLoading: false,
            isFinished: true,
            isError: false,
            errorMsg: '',
            handleAnswer: vi.fn(),
            handleNext: vi.fn(),
            loadNextPage: loadNextPage
        })

        render(<MemoryRouter>
            <TrainingComponent />
        </MemoryRouter>)

        await userEvent.click(screen.getByRole('button', {name: /復習を続ける/i}))

        expect(loadNextPage).toHaveBeenCalledTimes(1)
    })
})
 
describe('when it is empty mode', () => {
    it('click link to go back to home', async () => {
        vi.mocked(useTraining).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            isEmpty: false,
            isLoading: false,
            isFinished: true,
            isError: false,
            errorMsg: '',
            questionsToSave: [],
            handleAnswer: vi.fn(),
            handleNext: vi.fn(),
            loadNextPage: vi.fn()
        })

        render(<MemoryRouter>
            <TrainingComponent />
        </MemoryRouter>)

        expect(screen.getByRole('link', {name: /ホームに戻る/i})).toHaveAttribute('href', '/')
    })
})