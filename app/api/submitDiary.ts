type submitDiary = {
    text: string,
    wordsCount: number
}

export default async function submitDiary({text, wordsCount}: submitDiary) {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/diaries/correct-and-save`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: 'include',
            body: JSON.stringify({
                content: text,
                word_count: wordsCount,
            }),
        })

        if (!res.ok) throw new Error('Failed to post to GPT')

        const data = await res.json()

        return data
}