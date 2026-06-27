import { apiFetch } from "../utils/apiFetch"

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
    return apiFetch<savedQuestion[]>(`/saved-wrong-questions/getSavedQuestions?page=${page}`)
}