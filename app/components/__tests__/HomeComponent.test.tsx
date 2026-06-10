import { describe, it, expect } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event"
import HomeComponent from "../HomeComponent";
import { MemoryRouter } from "react-router";

const lastDiary = {
    feedback: "時制に気をつけましょう",
    diffs: [
        { value: "I ", added: false, removed: false, count: 1 },
        { value: "go", added: false, removed: true, count: 1 },
        { value: "went", added: true, removed:false, count: 1 },
        { value: " to work today", added: false, removed: false, count: 3 },
    ],
}

const mockHomeLastMistake = {
    question: 'He gave me ___ advice that changed my life.',
    choices: ["an", "a", "the", "no article"],
    answer: "no article",
    genre: "冠詞",
    difficulty: "B2",
    explanation: "「advice」は不可算名詞なので、通常冠詞はつけません。",
    wrong_count: 1,
    learning_status: "active",
    correct_streak: 0,
    last_mistake_at: "05/12/2026"
}

const mockHomeResult = {
    words: 5,
    streak: 1,
    lastDiary: lastDiary,
    weeklyLevel: 'A1',
    grammarIssues: [
        {
            label: "tense",
            count: 1
        },
        {
            label: 'preposition', 
            count: 3
        }
    ],
    question: mockHomeLastMistake,
    subject: 'What is your strength?'
}

const mockHomeNullResult = {
    words: 0,
    streak: 0,
    lastDiary: null,
    weeklyLevel: null,
    grammarIssues: [],
    question: null,
    subject: "What is your strength?"
}

const mockHomeLastResult = {
    words: 5,
    streak: 0,
    lastDiary: lastDiary,
    weeklyLevel: null,
    grammarIssues: [
        {
            label: "tense",
            count: 1
        },
        {
            label: 'preposition', 
            count: 3
        }
    ],
    question: mockHomeLastMistake,
    subject: 'What is your strength?'
}



describe('renders the dashboard correctly', () => {
    it('renders component', async () => {
        render(<MemoryRouter>
                <HomeComponent {...mockHomeResult}/>
            </MemoryRouter>)

        expect(screen.getByLabelText("streak")).toHaveTextContent(new RegExp(`${mockHomeResult.streak}`))
        expect(screen.getByLabelText('level')).toHaveTextContent(new RegExp(`${mockHomeResult.weeklyLevel}`))
        expect(screen.getByLabelText("words")).toHaveTextContent(new RegExp(`${mockHomeResult.words}`))
        expect(screen.getByRole('button', { name: 'テーマをもらう ▼'})).toBeInTheDocument()
        expect(screen.getByText(/tense\s*:\s*1回/)).toBeInTheDocument();
        expect(screen.getByText(/preposition\s*:\s*3回/)).toBeInTheDocument();
        expect(screen.getByLabelText("feedback")).toHaveTextContent(new RegExp(`${mockHomeResult.lastDiary.feedback}`))
        expect(screen.getByText("I")).toBeInTheDocument();
        expect(screen.getByText("go")).toBeInTheDocument();
        expect(screen.getByText("went")).toBeInTheDocument();
        expect(screen.getByText("to work today")).toBeInTheDocument();
        expect(screen.getByLabelText("question")).toHaveTextContent(new RegExp(`${mockHomeResult.question.question}`))
    })

    it('press the button to see a subject', async () => {
        render(<MemoryRouter>
                <HomeComponent {...mockHomeResult}/>
            </MemoryRouter>)

        const button = screen.getByRole('button', { name: 'テーマをもらう ▼'})
        await userEvent.click(button)
        expect(screen.getByLabelText("subject")).toHaveTextContent(new RegExp(`${mockHomeResult.subject}`))
        const closeButton = screen.getByRole('button', { name: '閉じる ▲'})
        await userEvent.click(closeButton)
        expect(screen.queryByLabelText("subject")).not.toBeInTheDocument()
    })

    it('if there is no diary in the database', () => {
        render(<MemoryRouter>
                <HomeComponent {...mockHomeNullResult}/>
            </MemoryRouter>)

        expect(screen.getByLabelText("streak")).toHaveTextContent(new RegExp(`${mockHomeNullResult.streak}`))
        expect(screen.getByLabelText("level")).toHaveTextContent("今週の英語はこれから。今日の一文から始めましょう。")
        expect(screen.getByLabelText("words")).toHaveTextContent(new RegExp(`${mockHomeNullResult.words}`))
        expect(screen.getByLabelText("issue-msg")).toHaveTextContent("あなたの記録はありません。")
        expect(screen.getByLabelText("feedback-msg")).toHaveTextContent("右下の＋ボタンから日記を書こう!")
        expect(screen.getByLabelText("diff-msg")).toHaveTextContent("AIがあなたの英語を、より自然で伝わる表現に整えます。")
    })
})

describe('works link properly', () => {
    it('click link on the dashboard', () => {
        render(
            <MemoryRouter>
                <HomeComponent {...mockHomeResult}/>
            </MemoryRouter>
        )

        expect(screen.getByRole('link', { name: /今週の平均レベル/i })).toHaveAttribute('href', '/cefrdetails')
        expect(screen.getByRole('link', { name: /あなたの苦手 Top5/i})).toHaveAttribute('href', '/issuesdetails')
    })

    it('click link to write a diary', () => {
        render(
            <MemoryRouter>
                <HomeComponent {...mockHomeResult}/>
            </MemoryRouter>
        )

        expect(screen.getByLabelText('dairy-link')).toHaveAttribute('href', '/diaryform')
    })

    it('click link to check the questions', () => {
        render(
            <MemoryRouter>
                <HomeComponent {...mockHomeResult}/>
            </MemoryRouter>
        )

        expect(screen.getByRole('link', {name: /前回間違えた問題/i})).toHaveAttribute('href', '/training')
    }) 
})

describe('render diffs properly', () => {
    it('show style of diff properly', () => {
        render(
            <MemoryRouter>
                <HomeComponent {...mockHomeResult}/>
            </MemoryRouter>
        )

        expect(screen.getByText('I')).toHaveStyle({color: 'rgb(0, 0, 0)'})
        expect(screen.getByText('go')).toHaveStyle({color: 'rgb(255, 0, 0)'})
        expect(screen.getByText('went')).toHaveStyle({color: 'rgb(0, 128, 0)'})
        expect(screen.getByText('to work today')).toHaveStyle({color: 'rgb(0, 0, 0)'})
    })
})

describe('if it has a lastDiary but it does not have a weeklyLevel, renders component properly', () => {
    it('renders fallback level and last diary info', () => {
        render(
            <MemoryRouter >
                <HomeComponent {...mockHomeLastResult} />
            </MemoryRouter>
        )

        expect(screen.getByLabelText("streak")).toHaveTextContent(new RegExp(`${mockHomeLastResult.streak}`))
        expect(screen.getByLabelText("level")).toHaveTextContent("今週の英語はこれから。今日の一文から始めましょう。")
        expect(screen.getByLabelText("words")).toHaveTextContent(new RegExp(`${mockHomeLastResult.words}`))
        expect(screen.getByText(/tense\s*:\s*1回/)).toBeInTheDocument();
        expect(screen.getByText(/preposition\s*:\s*3回/)).toBeInTheDocument();
        expect(screen.getByLabelText("feedback")).toHaveTextContent(new RegExp(`${mockHomeLastResult.lastDiary.feedback}`))
    })
})
