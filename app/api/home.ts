import { diffWords } from "diff";

type savedQuestion = {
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

export async function fetchMonthlyWords(): Promise<number> {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/diaries/monthly-word-count`, {
        credentials: 'include',
    });
    if (!res.ok) throw new Error("Failed to fetch monthly word data");
    const data = await res.json();
    return data.total ?? 0
}

export async function fetchLastDiary() {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/diaries/get-lastdiary`, {
        credentials: 'include',
    });
    if (!res.ok) throw new Error("Failed to fetch latest diary");
    const data = await res.json();
    const diary = Array.isArray(data) ? data[0] : data;

    if (!diary) {
        return null;
    }

    const diffs = diffWords(
        diary.content ?? "",
        diary.corrected_content ?? ""
    );

    return {
        feedback: diary.feedback ?? null,
        diffs,
    };

}

export async function fetchWeeklyLevel(): Promise<string> {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/diaries/weekly-level`, {
        credentials: 'include',
    });
    if (!res.ok) throw new Error("Failed to fetch weekly level");
    const data = await res.json()
    return data.avgLevel ?? null
}

export async function fetchRecentIssues() {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/diaries/recent-grammar-issues`, {
        credentials: 'include',
    });
    if (!res.ok) throw new Error("Failed to fetch grammar issues");
    const data = await res.json();
    return data.trends ?? null
}

export async function fetchStreak(): Promise<number> {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/diaries/calculate-streak`, {
        credentials: 'include',
    });
    if (!res.ok) throw new Error("Failed to fetch streak");
    const data = await res.json();
    return data.streak ?? 0
}

export async function fetchSavedQuestion(): Promise<savedQuestion> {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/saved-wrong-questions/getSavedQuestionForHome`, {
        credentials: 'include',
    })
    if (!res.ok) {
        throw new Error('Failed to fetch recent weekly levels')
    }
    return res.json()
}

