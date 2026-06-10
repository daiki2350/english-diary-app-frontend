type DrillLevel = {
    baseLevel: string,
    drillLevel: string
}

export default async function getLevel(): Promise<DrillLevel>{
    const res = await fetch(`${import.meta.env.VITE_API_URL}/diaries/getDrillLevel`, {
        credentials: 'include',
    })
    if (!res.ok) {
        throw new Error('Failed to fetch recent weekly levels')
    }
    return res.json()
}