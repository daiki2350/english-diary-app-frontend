import { useLocation } from "react-router";
import LoadComponent from "~/components/Loading";
import useCorrectedDiary from "~/hooks/useCorrectedDiary";
import type { ChangeObject } from "diff";
import CorrectedDiaryComponent from "~/components/CorrectedDiaryComponent";

type GrammarIssue = {
  id: string;
  type: string;
  message: string;
  example_before?: string;
  example_after?: string;
};

type DiffPart = {
  value: string;
  added?: boolean;
  removed?: boolean;
};


type DiaryResult = {
    level: string,
    original: string,
    corrected: string,
    grammar_issues: GrammarIssue[],
    feedback: string
}

type CorrectedDiary = {
    level: string,
    original: string,
    corrected: string,
    diffs: ChangeObject<string>[];
    grammar_issues: GrammarIssue[],
    feedback: string,
    handleNavigate: () => void
}

const CorrectedDiary = () => {
    const location = useLocation();
    const diary = location.state as DiaryResult | null;

    if (!diary) return <LoadComponent />;

    const result: CorrectedDiary = useCorrectedDiary(diary);

    return ( 
        <CorrectedDiaryComponent  {...result}/>
     );
}
 
export default CorrectedDiary;