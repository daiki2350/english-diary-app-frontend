import { useState, useEffect, useMemo } from "react";
import { diffWords } from "diff";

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

export default function useFilteredPrevDiaries(diaries: Diary[], filteredLevel: string, filteredDayFrom: string, filteredDayTo: string) {
    const [filteredCounter, setCounter] = useState(0)

    const dayFrom = new Date(filteredDayFrom)
    const dayTo = new Date(filteredDayTo)

    const onPrevFilteredDiary = () => setCounter(filteredCounter+1) //降順だからcounter小さい方が最近

    const onNextFilteredDiary = () => setCounter(filteredCounter-1)

    useEffect(() => {
        setCounter(0)
    }, [filteredLevel, filteredDayFrom, filteredDayTo])


    const filteredDiaries = useMemo(() => {
        const matchesLevelDiary = diaries.filter((diary) => {
            if(filteredLevel === 'All') return true
            return diary.level === filteredLevel
        })
        const matchesDateDiary = matchesLevelDiary.filter((diary) => {
            if (!diary.createdAt) return false
            
            const diaryDate = new Date(diary.createdAt!)
            return (
                (!filteredDayFrom || diaryDate >= dayFrom) &&
                (!filteredDayTo || diaryDate <= dayTo)
            )
        })

        return matchesDateDiary
    }, [diaries, filteredLevel, filteredDayFrom, filteredDayTo])

    const filteredDiffs = useMemo(() => {
        const d = filteredDiaries[filteredCounter]
        if (!d?.content || !d?.corrected_content) return []
        return diffWords(d.content, d.corrected_content)
    }, [filteredDiaries, filteredCounter])

    console.log(filteredDiaries)
    return { filteredDiaries, filteredDiffs, filteredCounter, onPrevFilteredDiary, onNextFilteredDiary }

    
}