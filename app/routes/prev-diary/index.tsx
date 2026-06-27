import type { ChangeObject } from "diff";
import PrevDiariesComponent from "~/components/PrevDiariesComponent";
import usePrevDiary from "~/hooks/usePrevDiary";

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

type PrevDiaries = {
    diaries: Diary[],
    diffs: ChangeObject<string>[],
    counter: number,
    isLoading: boolean,
    isError: boolean,
    errorMsg: string,
    onPrevDiary: () => void,
    onNextDiary: () => void,
}

const prevDiary = () => {
    const prevDiaries: PrevDiaries = usePrevDiary()
    return ( 
        <PrevDiariesComponent {...prevDiaries}/>
     );
}
 
export default prevDiary;