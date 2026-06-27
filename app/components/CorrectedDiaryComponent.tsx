import { useState } from "react";
import type { Change } from "diff";
import { useLocation } from "react-router";
import useCorrectedDiary from "~/hooks/useCorrectedDiary";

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
    original: string,
    corrected: string,
    grammar_issues: GrammarIssue[],
    feedback: string,
    level: string,
}


type CorrectedDiary = {
    level: string,
    original: string,
    corrected: string,
    diffs: DiffPart[],
    grammar_issues: GrammarIssue[],
    feedback: string,
    handleNavigate: () => void
}


const CorrectedDiaryComponent = (result: CorrectedDiary) => {
    const [isShowOriginal, setIsShowOriginal] = useState(false)
    const [isShowCorrected, setIsShowCorrected] = useState(false)

    return ( 
        <div>
            <h2 className="text-center text-xl font-bold">添削結果</h2>
            <div>
                <h3 className="text-center font-semibold p-4">今回の日記のレベル(CEFR)</h3>
                 <p className="text-center border border-gray-200 p-2">{result.level}</p>
            </div>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 justify-items-center p-4 mb-4">
                <div className="w-full max-w-md">
                    <button onClick={() => setIsShowOriginal(!isShowOriginal)} className="bg-orange-500 w-full text-white p-4 mb-4 rounded-lg cursor-pointer hover:bg-orange-600">
                        {!isShowOriginal ? "あなたの日記 +" : "あなたの日記 -"}
                    </button>
                    {isShowOriginal ? <p className="text-center border border-gray-200 p-2">{result.original}</p> : null}
                </div>
                <div className="w-full max-w-md">
                    <button onClick={() => setIsShowCorrected(!isShowCorrected)} className="bg-orange-500 w-full text-white p-4 mb-4 rounded-lg cursor-pointer hover:bg-orange-600">
                        {!isShowCorrected ? "添削後の日記 +" : "添削後の日記 -"}
                    </button>
                    {isShowCorrected ? <p className="text-center border border-gray-200 p-2">{result.corrected}</p> : null}
                </div>
            </div>
            <div>
                <h3 className="text-center font-semifold p-4">添削前後の比較</h3>
                { result.diffs.map((part, index) => (
                    <span 
                        title="diffs"
                        key={index} 
                        style={{
                            color: part.added ? 'green' : part.removed ? 'red' : 'black',
                            textDecoration: part.removed ? 'line-through' : 'none',
                        }}
                    >
                        { part.value }
                    </span>
                ))}
            </div>
            <div>
                <h3 className="text-center font-semibold p-4">気をつけるべき文法</h3>
                {result.grammar_issues.map((issue: GrammarIssue) => (
                    <p title="grammar_issues" key={issue.id} className="text-center border border-gray-200 p-2">
                        {issue.message}
                    </p>
                ))}
            </div>
            <div>
                <h3 className="text-center font-semibold p-4">フィードバック</h3>
                 <p className="text-center border border-gray-200 p-2">{result.feedback}</p>
            </div>
            <div className="flex justify-center">
                <button className="bg-orange-400 text-white rounded cursor-pointer px-8 py-4 m-4 hover:bg-orange-500" onClick={result.handleNavigate}>ホームへ</button>
            </div>
        </div>
     );
}
 
export default CorrectedDiaryComponent;