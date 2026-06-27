import { describe, it, expect, vi } from "vitest";
import { screen, render } from "@testing-library/react";
import GrammarDrillComponent from "../GrammarDrillComponent";
import useGrammarDrill from "~/hooks/useGrammarDrill";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";

vi.mock('~/hooks/useGrammarDrill', () => ({
    default: vi.fn()
}))

const currentQuestion = {
    id: "1",
    question: 'He gave me ___ advice that changed my life.',
    choices: ["an", "a", "the", "no article"],
    answer: "no article",
    genre: "冠詞",
    difficulty: "B2",
    explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。"
}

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

describe('when user has saved questions', () => {
    it('render component properly', () => {
        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: vi.fn(),
            handleNext: vi.fn(),
            onSaveQuestions: vi.fn()
        })

        render(<GrammarDrillComponent issues={issues} examples={examples}/>)

        expect(screen.getByLabelText("question")).toHaveTextContent(new RegExp(currentQuestion.question))
        
        const expectedChoices = ["an", "a", "the", "no article"]
        expectedChoices.forEach((choice) => {
            expect(screen.getByRole("button", { name: choice })).toBeInTheDocument()
        })
    })

})

describe("when user answer the question", () => {
    it('press the wrong answer', async () => {
        const handleAnswer = vi.fn()
        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            onSaveQuestions: vi.fn()
        })

        const { rerender } = render(<GrammarDrillComponent issues={issues} examples={examples}/>)

        const wrongButton = screen.getByRole('button', {name: /an/})
        await userEvent.click(wrongButton)

        expect(handleAnswer).toHaveBeenCalledTimes(1)

        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: "an",
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            onSaveQuestions: vi.fn()
        })

        rerender(<GrammarDrillComponent issues={issues} examples={examples}/>)

        expect(await screen.findByLabelText('wrong')).toBeInTheDocument()

        expect(await screen.findByLabelText('explanation')).toHaveTextContent(currentQuestion.explanation)
    })

    it('press the correct answer', async () => {
        const handleAnswer = vi.fn()
        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            onSaveQuestions: vi.fn()
        })

        const { rerender } = render(<GrammarDrillComponent issues={issues} examples={examples}/>)

        const correctButton = screen.getByRole('button', {name: /no article/})
        await userEvent.click(correctButton)

        expect(handleAnswer).toHaveBeenCalledTimes(1)

        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: "no article",
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            onSaveQuestions: vi.fn()
        })

        rerender(<GrammarDrillComponent issues={issues} examples={examples}/>)

        screen.debug()

        expect(await screen.findByLabelText('correct')).toBeInTheDocument()

        expect(await screen.findByLabelText('explanation')).toHaveTextContent(currentQuestion.explanation)
    })

    it('make the button disabled', async () => {
        const handleAnswer = vi.fn()
        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            onSaveQuestions: vi.fn()
        })

        const { rerender } = render(<GrammarDrillComponent issues={issues} examples={examples}/>)

        const wrongButton = screen.getByRole('button', {name: /an/})
        await userEvent.click(wrongButton)

        expect(handleAnswer).toHaveBeenCalledTimes(1)

        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: "an",
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            onSaveQuestions: vi.fn()
        })

        rerender(<GrammarDrillComponent issues={issues} examples={examples} />)

        expect(screen.getByRole('button', {name: /the/})).toBeDisabled()
    })
})

describe('when user answer every questions', () => {
    it('switch to review mode', async () => {
        const handleAnswer = vi.fn()
        const handleNext = vi.fn()
        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: handleNext,
            onSaveQuestions: vi.fn()
        })

        const { rerender } = render(<GrammarDrillComponent issues={issues} examples={examples}/>)

        const wrongButton = screen.getByRole('button', {name: /an/})
        await userEvent.click(wrongButton)

        expect(handleAnswer).toHaveBeenCalledTimes(1)

        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: "an",
            correctCounter: 0,
            reviewMode: true,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: handleNext,
            onSaveQuestions: vi.fn()
        })

        rerender(<GrammarDrillComponent issues={issues} examples={examples}/>)

        await userEvent.click(screen.getByRole('button', {name: /次の問題へ/}))

        expect(handleNext).toHaveBeenCalledTimes(1)

        expect(screen.getByLabelText('review')).toBeInTheDocument()
    })

    it('switch to finish mode', async () => {
        const handleAnswer = vi.fn()
        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            onSaveQuestions: vi.fn()
        })

        const { rerender } = render(<GrammarDrillComponent issues={issues} examples={examples}/>)

        const correctButton = screen.getByRole('button', {name: /no article/})
        await userEvent.click(correctButton)

        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: "no article",
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            onSaveQuestions: vi.fn()
        })

        rerender(<GrammarDrillComponent issues={issues} examples={examples}/>)

        
        await userEvent.click(screen.getByRole('button', {name: /次の問題へ/}))

        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: true,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            onSaveQuestions: vi.fn()
        })

        rerender(<MemoryRouter>
                    <GrammarDrillComponent issues={issues} examples={examples}/>
                </MemoryRouter>)


        expect(screen.getByLabelText('finish')).toBeInTheDocument()
    })

    it('click to link to go back to home', async () => {
        const handleAnswer = vi.fn()
        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            onSaveQuestions: vi.fn()
        })

        const { rerender } = render(<GrammarDrillComponent issues={issues} examples={examples}/>)

        const correctButton = screen.getByRole('button', {name: /no article/})
        await userEvent.click(correctButton)

        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: "no article",
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: false,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            onSaveQuestions: vi.fn()
        })

        rerender(<GrammarDrillComponent issues={issues} examples={examples}/>)

        
        await userEvent.click(screen.getByRole('button', {name: /次の問題へ/}))

        vi.mocked(useGrammarDrill).mockReturnValue({
            currentQuestion: currentQuestion,
            questionLength: 1,
            userAnswer: null,
            correctCounter: 0,
            reviewMode: false,
            isLoading: false,
            isFinished: true,
            isError: false,
            errorMsg: '',
            handleAnswer: handleAnswer,
            handleNext: vi.fn(),
            onSaveQuestions: vi.fn()
        })

        rerender(<MemoryRouter>
                    <GrammarDrillComponent issues={issues} examples={examples}/>
                </MemoryRouter>)

        expect(screen.getByRole('link', {name: /ホームに戻る/})).toHaveAttribute('href', '/')
    })

    it('call onSaveQuestion function', async () => {
        const onSaveQuestions = vi.fn()

        vi.mocked(useGrammarDrill).mockReturnValue({
        currentQuestion,
        questionLength: 1,
        userAnswer: null,
        correctCounter: 1,
        reviewMode: false,
        isLoading: false,
        isFinished: true,
        isError: false,
        errorMsg: '',
        handleAnswer: vi.fn(),
        handleNext: vi.fn(),
        onSaveQuestions,
        })

        render(
        <MemoryRouter>
            <GrammarDrillComponent issues={issues} examples={examples} />
        </MemoryRouter>
        )

        await userEvent.click(screen.getByRole('link', {name: /ホームに戻る/}))

        expect(onSaveQuestions).toHaveBeenCalled()
    })
})
