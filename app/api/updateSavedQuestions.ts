type SavedQuestion = {
    question: string,
    choices: string[]
    answer: string,
    genre: string,
    difficulty: string,
    explanation: string,
    wrong_count: number,
    learning_status: string,
    correct_streak: number,
    last_mistake_at: string
}

type QuestionToSave = {
    question: SavedQuestion,
    isCorrect: boolean
}

export default async function updateSavedQuestions(questions: QuestionToSave[]) {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/saved-wrong-questions/updateSavedQuestions`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: 'include',
            body: JSON.stringify(questions)
        })
    }catch(err) {
        throw new Error('Failed to fetch grammar issues')
    }
}