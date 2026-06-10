type WeeklyLevel = {
    week: number;
    avgLevel: string | null;
}

export default async function getRecentLevels(): Promise<WeeklyLevel[]>{
    const res = await fetch(`${import.meta.env.VITE_API_URL}/diaries/recent-weekly-levels`, {
        credentials: 'include',
    })
    if (!res.ok) {
        throw new Error('Failed to fetch recent weekly levels')
    }
    return res.json()
}