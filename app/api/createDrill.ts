type Issue = {
  label: string;
  count: number;
};

type Question = {
    id: string,
    question: string,
    choices: string[]
    answer: string,
    genre: string,
    difficulty: string,
    explanation: string
}

export default async function createDrill(issues: Issue[], level: string): Promise<Question[]> {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/diaries/createDrill`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: 'include',
            body: JSON.stringify({
                issues: issues,
                level: level
            })
        })
        const data = res.json()
        return data
    }catch(err) {
        throw new Error('Failed to fetch grammar issues')
    }
}