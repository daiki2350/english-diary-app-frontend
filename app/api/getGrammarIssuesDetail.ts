type trend = {
    label: string;
    count: number;
}

type example = {
    before: string;
    after: string;
}

type GrammarIssuesDetailResponse = {
  trends: trend[]
  examples: Record<string, example>
}

export default async function getGrammarIssuesDetail(): Promise<GrammarIssuesDetailResponse> {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/diaries/recent-grammar-issues-details`,{
            credentials: 'include',
        })
        const data = await res.json()
        return data
    }
    catch(err) {
        throw new Error('Failed to fetch grammar issues')
    }
}