type GrammarIssue = {
  id: string;
  type: string;
  message: string;
  example_before?: string;
  example_after?: string;
};

type Diary = {
  id: number
  documentId: string
  locale?: string
  date?: string
  content?: string
  corrected_content?: string
  createdAt?: string
  feedback?: string
  grammar_issues?: GrammarIssue[]
  level?: string
  publishedAt?: string
  tokens_used?: number
  updatedAt?: string
  word_count?: number
}



export default async function getPrevDiary(): Promise<Diary[]> {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/diaries/getDiaries`, {
        credentials: 'include',
    })
    const data = await res.json()
    console.log(data)

    return data
}