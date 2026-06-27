import { useState } from "react";
import usePrevDiary from "~/hooks/usePrevDiary";
import LoadComponent from "~/components/Loading";
import type { ChangeObject } from "diff";
import useFilteredPrevDiaries from "~/hooks/useFilteredPrevDiaries";
import ErrorComponent from "./ErrorComponent";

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

function formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString("ja-JP", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    });
}

const PrevDiariesComponent = (prevDiaries: PrevDiaries) => {
    console.log(prevDiaries)
    const [isShowOriginal, setIsShowOriginal] = useState(false)
    const [isShowCorrected, setIsShowCorrected] = useState(false)
    const [isFiltered, setIsFiltered] = useState(false)
    const [filteredLevel, setFilteredLevel] = useState('All')
    const [filteredDayFrom, setFilteredDayFrom] = useState<string>('')
    const [filteredDayTo, setFilteredDayTo] = useState<string>('')

    const { filteredDiaries, filteredDiffs, filteredCounter, onPrevFilteredDiary, onNextFilteredDiary } = useFilteredPrevDiaries(prevDiaries.diaries, filteredLevel, filteredDayFrom, filteredDayTo)

    if (prevDiaries.isLoading) {
        return <LoadComponent />
    }

    if(prevDiaries.isError) {
        return <ErrorComponent errorMsg={prevDiaries.errorMsg} />
    }

    if(prevDiaries.diaries.length === 0) {
        return <p className="text-center text-lg font-semibold p-4">あなたの日記はまだありません。右のリンクから日記を書こう！ <a href="/diaryform">今すぐ日記を書く</a></p>
    }

    const createdAt = filteredDiaries[filteredCounter]?.createdAt ?? ""


    

    return ( 
        <div className=''>
            <div className="mb-4">
                <div className="flex justify-end right-0">
                    <button
                        onClick={() => setIsFiltered(!isFiltered)}
                        className="px-4 py-2 bg-white shadow rounded border"
                    >
                        Filter
                    </button>
                </div>

                {isFiltered && (
                    <div className="mt-2 bg-white shadow rounded p-4 border">
                        <div className="mb-3">
                            <label htmlFor="filter-level" className="block text-sm mb-1">Level</label>
                            <select id="filter-level" className="border p-2 w-full" value={filteredLevel} onChange={(e) => setFilteredLevel(e.target.value)}>
                                <option value="All">All</option>
                                <option value="A1">A1</option>
                                <option value="A2">A2</option>
                                <option value="B1">B1</option>
                                <option value="B2">B2</option>
                                <option value="C1">C1</option>
                                <option value="C2">C2</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label htmlFor="date-from" className="block text-sm mb-1">From</label>
                                <input id="date-from" type="date" className="border p-2 w-full" value={filteredDayFrom} onChange={e => setFilteredDayFrom(e.target.value)}/>
                            </div>
                            <div>
                                <label htmlFor="date-to" className="block text-sm mb-1">To</label>
                                <input id="date-to" type="date" className="border p-2 w-full" value={filteredDayTo} onChange={e => setFilteredDayTo(e.target.value)}/>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            <h2 className="text-center font-bold text-xl p-8">{formatDate(createdAt)}の日記</h2>
            <div className="grid grid-cols-2 items-stretch">
                {/* 左ボタン */}
                <div className="flex">
                    {filteredDiaries.length - (filteredCounter + 1) > 0 && (
                        <button
                            onClick={onPrevFilteredDiary}
                            className="px-4 py-2 cursor-pointer hover:text-gray-600 border rounded h-full"
                        >
                            ← 前の日記
                        </button>
                    )}
                </div>

                {/* 右ボタン */}
                <div className="flex justify-end">
                    {filteredCounter > 0 && (
                        <button
                            onClick={onNextFilteredDiary}
                            className="px-4 py-2 cursor-pointer hover:text-gray-600 border rounded h-full"
                        >
                            次の日記 →
                        </button>
                    )}
                </div>
            </div>

            <div>
                <h3 className="text-center font-semibold p-4">レベル(CEFR)</h3>
                 <p aria-label="level" className="text-center border border-gray-200 p-2">{filteredDiaries[filteredCounter]?.level}</p>
            </div>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 justify-items-center p-4 mb-4">
                <div className="w-full max-w-md">
                    <button onClick={() => setIsShowOriginal(!isShowOriginal)} className="bg-orange-500 w-full text-white p-4 mb-4 rounded-lg cursor-pointer hover:bg-orange-600">
                        {!isShowOriginal ? "あなたの日記 +" : "あなたの日記 -"}
                    </button>
                    {isShowOriginal ? <p className="text-center border border-gray-200 p-2">{filteredDiaries[filteredCounter]?.content}</p> : null}
                </div>
                <div className="w-full max-w-md">
                    <button onClick={() => setIsShowCorrected(!isShowCorrected)} className="bg-orange-500 w-full text-white p-4 mb-4 rounded-lg cursor-pointer hover:bg-orange-600">
                        {!isShowCorrected ? "添削後の日記 +" : "添削後の日記 -"}
                    </button>
                    {isShowCorrected ? <p className="text-center border border-gray-200 p-2">{filteredDiaries[filteredCounter]?.corrected_content}</p> : null}
                </div>
            </div>
            <div>
                <h3 className="text-center font-semifold p-4">添削前後の比較</h3>
                { filteredDiffs?.map((part, index) => (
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
                {filteredDiaries[filteredCounter]?.grammar_issues?.map((issue: GrammarIssue, index) => (
                    <p aria-label="issues" key={index} className="text-center border border-gray-200 p-2">
                        {issue.message}
                    </p>
                ))}
            </div>
            <div>
                <h3 className="text-center font-semibold p-4">フィードバック</h3>
                 <p aria-label='feedback' className="text-center border border-gray-200 p-2">{filteredDiaries[filteredCounter]?.feedback}</p>
            </div>
        </div>
     );
}
 
export default PrevDiariesComponent;