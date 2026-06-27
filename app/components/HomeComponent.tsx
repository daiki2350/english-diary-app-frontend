import { useState } from "react";
import { Link } from "react-router";
import { VscAdd } from "react-icons/vsc";
import type { ChangeObject } from "diff";
import useHomeData from "~/hooks/useHomeData";
import LoadComponent from "./Loading";

type GrammarIssue = {
    label: string;
    count: number;
}

type lastDiary = {
    feedback: any;
    diffs: ChangeObject<string>[];
}

type savedQuestion = {
    question: string,
    choices: string[]
    answer: string,
    genre: string,
    difficulty: string,
    explanation: string,
    wrong_count: number,
    learning_status: string,
    correct_streak: number,
    last_mistake_at: string
}

type DashboardProps = {
    words?: number,
    streak?: number,
    lastDiary?: lastDiary | null,
    weeklyLevel?: string |  null,
    grammarIssues?: GrammarIssue[],
    question?: savedQuestion | null,
    subject: string
}

const HomeComponent = (dashboardProp: DashboardProps) => {
    const [isShown, setIsShown] = useState(false)
    
    console.log(dashboardProp.question)

    const level = dashboardProp.weeklyLevel === null ? "今週の英語はこれから。今日の一文から始めましょう。" : dashboardProp.weeklyLevel
    const issue = dashboardProp.grammarIssues?.length === 0 ? "あなたの記録はありません。" : null
    const lastDiaryMsg = dashboardProp.lastDiary === null ? "右下の＋ボタンから日記を書こう!" : null
    const diffMsg = dashboardProp.lastDiary === null ? "AIがあなたの英語を、より自然で伝わる表現に整えます。" : null
    const question = dashboardProp.question === undefined ? "練習問題を解いてあなたの苦手な文法を克服しよう。練習問題はあなたの苦手top5をクリックすると解けるよ!" : null
    return ( 
        <div>
            <h2 className='font-bold text-xl text-center my-6'>FluentLoop</h2>
            <div className="grid gap-6 mt-6 sm:grid-cols-3 items-start mb-32">
                <div className="bg-white border h-full border-gray-200 rounded-lg overflow-hidden shadow-sm transition cursor-pointer hover:shadow-md">
                        <h3 className='p-8 text-center font-semibold'>連続記録</h3>
                        <p aria-label="streak" className="mb-4 text-center">{dashboardProp.streak}</p>
                </div>
                <div className="bg-white border h-full border-gray-200 rounded-lg overflow-hidden shadow-sm transition cursor-pointer hover:shadow-md"> 
                    <Link to='cefrdetails'>
                        <h3 className='p-8 text-center font-semibold'>今週の平均レベル</h3>
                        <p aria-label="level" className="mb-4 text-center">{level}</p>
                        <p className="text-right text-xs text-gray-400 pr-2">タップで詳細</p>
                    </Link>
                </div>
                <div className="bg-white border border-gray-200 h-full rounded-lg overflow-hidden shadow-sm transition cursor-pointer hover:shadow-md">
                    <h3 className='p-8 text-center font-semibold'>今月の文字数</h3>
                    <p aria-label="words" className="mb-4 text-center">{dashboardProp.words}</p>
                </div>
                <div className="sm:col-span-3 bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm transition cursor-pointer hover:shadow-md">
                    <h3 className='p-8 text-center font-semibold'>今日の一文を書こう</h3>
                    <p className="mb-4 text-center">日記のテーマに困ってませんか？</p>
                    {!isShown ? (
                        <div className="flex justify-center">
                            <button onClick={() => setIsShown(!isShown)} className="px-4 py-2 mb-2 bg-white border-gray-200 rounded-md border hover:bg-gray-100 transition">テーマをもらう ▼</button>
                        </div>
                    ) : (
                        <div>
                            <div className="flex justify-center">
                                <button onClick={() => setIsShown(!isShown)} className="px-4 py-2 mb-2 bg-white border-gray-200 rounded-md border hover:bg-gray-100 transition">閉じる ▲</button>
                            </div>
                            <p className="mt-2 mb-4 text-center">今日のテーマ</p>
                            <p aria-label="subject" className="mb-4 text-center">{dashboardProp.subject}</p>
                        </div>
                    )}
                </div>
                <div className="bg-white border border-gray-200 h-full rounded-lg overflow-hidden shadow-sm transition cursor-pointer hover:shadow-md"> 
                    <Link to="issuesdetails">
                        <h3 className='p-8 text-center font-semibold'>あなたの苦手 Top5</h3>
                        {issue && <p aria-label="issue-msg" className="mb-4 text-center">{issue}</p>}
                        {dashboardProp.grammarIssues?.map((issue: GrammarIssue) => (
                            <p key={issue.label} className="mb-4 text-center">{issue.label}: {issue.count}回</p>
                        ))}
                        <p className="text-right text-xs text-gray-400 pr-2">タップで詳細</p>
                    </Link>
                </div>
            
                <div className="sm:col-span-2 bg-white border border-gray-200 h-full rounded-lg overflow-hidden shadow-sm transition cursor-pointer hover:shadow-md">
                    <h3 className='p-8 text-center font-semibold'>前回のフィードバック</h3>
                    {lastDiaryMsg && <p aria-label="feedback-msg" className="mb-4 text-center">{lastDiaryMsg}</p>}
                    <p aria-label="feedback" className="p-2 mb-4 text-center">{dashboardProp.lastDiary?.feedback}</p>
                </div>
                <div className="sm:col-span-3 bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm transition cursor-pointer hover:shadow-md">
                    <h3 className='p-8 text-center font-semibold'>前回の添削</h3>
                    {diffMsg && <p aria-label="diff-msg" className="mb-4 text-center">{diffMsg}</p>}
                    <div className="px-4 mb-2 max-w-screen-lg mx-auto pb-8">
                        {dashboardProp.lastDiary?.diffs.map((part, index) => (
                            <span 
                            key={index} 
                            style={{
                                color: part.added ? 'rgb(0, 128, 0)' : part.removed ? 'rgb(255, 0, 0)' : 'rgb(0, 0, 0)',
                                textDecoration: part.removed ? 'line-through' : 'none',
                            }}
                            >
                                { part.value }
                            </span>
                        ))}
                    </div>
                </div>
                <div className="sm:col-span-3 bg-white border border-gray-200 h-full rounded-lg overflow-hidden  shadow-sm transition cursor-pointer hover:shadow-md">
                    <Link to="training">
                        <h3 className='p-8 text-center font-semibold'>前回間違えた問題</h3>
                        <div className="rounded-xl bg-orange-50 p-5">
                            <p className="text-center leading-relaxed text-gray-800 ">{question}</p>
                            {question === null && (
                                <div>
                                    <p aria-label="question" className="text-center text-lg font-semibold leading-relaxed text-gray-800">{dashboardProp.question?.question}</p>
                                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                        {dashboardProp.question?.choices.map((choice) => (
                                            <input 
                                                key={choice}
                                                type="button"
                                                className="bg-orange-400 text-white rounded cursor-pointer p-4 m-4 hover:bg-orange-500" 
                                                value={choice}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                            
                        </div>
                         <p className="text-right text-xs text-gray-400 mt-2 pr-2">今すぐ復習する</p>
                    </Link>
                </div>
                <div className='fixed bottom-6 right-6 bg-orange-500 text-white p-4 rounded-full shadow'>
                    <Link to="/diaryform" aria-label="dairy-link">
                        <VscAdd size={28} />
                    </Link>
                </div>
            </div>
        </div>
     );
}
 
export default HomeComponent;