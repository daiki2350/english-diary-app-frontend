import { useState, useEffect, useMemo } from "react";
import { diffWords } from "diff";
import getPrevDiary from "~/api/getPrevDiary";
import { getErrorMessage } from "~/utils/getErrorMessage";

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

export default function usePrevDiary() {
    const [diaries, setDiaries] = useState<Diary[]>([])
    const [counter, setCounter] = useState(0)
    const [isLoading, setIsLoading] = useState(true)
    const [isError, setIsError] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')

    const onPrevDiary = () => setCounter(counter+1) //降順だからcounter小さい方が最近

    const onNextDiary = () => setCounter(counter-1)

    const getDiaries = async () => {
      try{
        setIsLoading(true);
        setIsError(false);
        const data = await getPrevDiary()
        console.log(data)
        setDiaries(data)
      } catch(err) {
        setErrorMsg(getErrorMessage(err))
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    }

    

    useEffect(() => {
       getDiaries()
       console.log("getDiaries called") 
       console.log(diaries)
    }, [])

    const diffs = useMemo(() => {
        const d = diaries[counter]
        if (!d?.content || !d?.corrected_content) return []
        return diffWords(d.content, d.corrected_content)
    }, [diaries, counter])

    return { diaries, diffs, counter, isLoading, errorMsg, isError, onPrevDiary, onNextDiary }
}