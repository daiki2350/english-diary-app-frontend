type savedQuestion = {
    id: string,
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

export default async function getSavedQuestions(page: number): Promise<savedQuestion[]> {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/saved-wrong-questions/getSavedQuestions?page=${page}`, {
        credentials: 'include',
    })
    if (!res.ok) {
        throw new Error('Failed to fetch recent weekly levels')
    }
    return res.json()
}