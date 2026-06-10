type QuestionToSave = {
    question: string,
    choices: string[]
    answer: string,
    genre: string,
    difficulty: string,
    explanation: string,
    wrong_count: number,
    correct_streak: number,
    last_mistake_at: string
}

export default async function saveQuestions(questionsToSave: QuestionToSave[]) {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/saved-wrong-questions/saveQuestions`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: 'include',
            body: JSON.stringify({
                questionsToSave: questionsToSave
            })
        })
        const data = res.json()
        return data
    }catch(err) {
        throw new Error('Failed to fetch grammar issues')
    }
}