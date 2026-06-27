import LoadComponent from "./Loading";
import { Link } from "react-router";
import useGrammarDrill from "~/hooks/useGrammarDrill";
import ErrorComponent from "./ErrorComponent";

type Issue = {
  label: string;
  count: number;
};

type GrammarIssues = {
    issues: Issue[],
    examples: Record<string, { before: string, after: string }>
}


type Question = {
    id: string,
    question: string,
    choices: string[]
    answer: string,
    genre: string,
    difficulty: string,
    hint: string,
    explanation: string
}

const GrammarDrillComponent = (grammarIssues: GrammarIssues) => {
    
    const {currentQuestion, questionLength, userAnswer, correctCounter, reviewMode, isLoading, isFinished, isError, errorMsg, handleAnswer, handleNext, onSaveQuestions} = useGrammarDrill(grammarIssues)

    if(isLoading) return <LoadComponent />
    
    if(isFinished) return (
        <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-gray-100">
            <p aria-label="finish" className="text-xl font-semibold text-center mb-4">本日の練習問題は終了です</p>
            <p className="text-xl text-center m-2">正答率: {correctCounter}/{questionLength}</p>
            <div className="flex justify-center">
                <Link to="/" className="bg-orange-400 text-white rounded cursor-pointer p-4 m-4 hover:bg-orange-500" onClick={onSaveQuestions}>ホームに戻る</Link>
            </div>
        </div>
    )

    if(isError) return(
        <ErrorComponent errorMsg={errorMsg} />
    )
    
    return (
        <div className="mx-auto max-w-2xl px-4 py-8">
            {!reviewMode && (
                <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-gray-100">
                    <h2 className="text-xl text-center p-4">練習問題で苦手を克服しよう</h2>
                    <div className="rounded-xl bg-orange-50 p-5">
                        <p aria-label="question" className="text-center text-lg font-semibold leading-relaxed text-gray-800">{currentQuestion?.question}</p>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            {currentQuestion?.choices.map((choice) => (
                                <input 
                                    key={choice}
                                    disabled={userAnswer !== null} 
                                    type="button"
                                    className="bg-orange-400 text-white rounded cursor-pointer p-4 m-4 hover:bg-orange-500" 
                                    value={choice}
                                    onClick={() => handleAnswer(choice)} />
                            ))}

                        </div>
                        
                        <div className="mt-6">
                            {userAnswer === null ? null : userAnswer === currentQuestion?.answer ? (
                                <div className="flex flex-col items-center rounded-xl border border-green-200 bg-green-50 p-5">
                                    <div>
                                        <p aria-label="correct" className="text-center text-lg font-bold text-green-700">正解！✅</p>
                                        <p aria-label="explanation" className="mt-2 text-sm leading-relaxed text-gray-700">{currentQuestion?.explanation}</p>
                                        <div className="flex justify-center">
                                            <button className="bg-orange-400 text-white rounded cursor-pointer p-4 m-4 hover:bg-orange-500" onClick={handleNext}>次の問題へ</button>
                                        </div>
                                    </div>
                                </div>
                                ) : (
                                <div className="flex justify-center rounded-xl border border-red-200 bg-red-50 p-5">
                                    <div>
                                        <p aria-label="wrong" className="text-center text-lg font-bold text-red-700">残念！❌</p>
                                        <p aria-label="explanation" className="mt-2 text-sm leading-relaxed text-gray-700">{currentQuestion?.explanation}</p>
                                        <div className="flex justify-center">
                                            <button className="bg-orange-400 text-white rounded cursor-pointer p-4 m-4 hover:bg-orange-500" onClick={handleNext}>次の問題へ</button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
            

            {reviewMode && (
                <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-gray-100">
                    <div className="rounded-xl bg-orange-50 p-5">
                        <h2 className="text-xl text-center p-4">間違えた問題をもう一度解こう</h2>
                        <p aria-label="review" className="text-center text-lg font-semibold leading-relaxed text-gray-800">{currentQuestion?.question}</p>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            {currentQuestion?.choices.map((choice) => (
                                <input 
                                    key={choice}
                                    disabled={userAnswer !== null} 
                                    type="button"
                                    className="bg-orange-400 text-white rounded cursor-pointer p-4 m-4 hover:bg-orange-500" 
                                    value={choice}
                                    onClick={() => handleAnswer(choice)} />
                            ))}
                        </div>

                        <div className="mt-6">
                            {userAnswer === null ? null : userAnswer === currentQuestion?.answer ? (
                                <div className="flex flex-col items-center rounded-xl border border-green-200 bg-green-50 p-5">
                                    <div>
                                        <p className="text-center text-lg font-bold text-green-700">正解！✅</p>
                                        <p className="mt-2 text-sm leading-relaxed text-gray-700">{currentQuestion?.explanation}</p>
                                        <div className="flex justify-center">
                                            <button className="bg-orange-400 text-white rounded cursor-pointer p-4 m-4 hover:bg-orange-500" onClick={handleNext}>次の問題へ</button>
                                        </div>
                                    </div>
                                </div>
                                ) : (
                                <div className="flex justify-center rounded-xl border border-red-200 bg-red-50 p-5">
                                    <div>
                                        <p className="text-center text-lg font-bold text-red-700">残念！❌</p>
                                        <p className="mt-2 text-sm leading-relaxed text-gray-700">{currentQuestion?.explanation}</p>
                                        <div className="flex justify-center">
                                            <button className="bg-orange-400 text-white rounded cursor-pointer p-4 m-4 hover:bg-orange-500" onClick={handleNext}>次の問題へ</button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default GrammarDrillComponent

