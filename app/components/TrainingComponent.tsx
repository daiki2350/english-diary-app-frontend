import { Link } from "react-router";
import LoadComponent from "./Loading";
import useTraining from "~/hooks/useTraining";
import ErrorComponent from "./ErrorComponent";

type SavedQuestion = {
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

type QuestionToSave = {
    question: SavedQuestion,
    isCorrect: boolean
}

const TrainingComponent = () => {
    
    const {currentQuestion, userAnswer, correctCounter, questionLength, isLoading, isFinished, isEmpty, isError, errorMsg, handleAnswer, handleNext, loadNextPage} = useTraining()


    if(isLoading) return <LoadComponent />

    if(isError) return <ErrorComponent errorMsg={errorMsg} />

    return (
        <div>
            <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-gray-100">
                {!isFinished && (
                    <div>
                        {!isEmpty && (
                            <div>
                                <h2 className="text-xl text-center p-4">過去に間違えた問題を復習しよう!</h2>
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
                                                    <p className="mt-2 text-sm leading-relaxed text-gray-700">{currentQuestion?.explanation}</p>
                                                    <div className="flex justify-center">
                                                        <button className="bg-orange-400 text-white rounded cursor-pointer p-4 m-4 hover:bg-orange-500" onClick={handleNext}>次の問題へ</button>
                                                    </div>
                                                </div>
                                            </div>
                                            ) : (
                                            <div className="flex justify-center rounded-xl border border-red-200 bg-red-50 p-5">
                                                <div>
                                                    <p aria-label="wrong" className="text-center text-lg font-bold text-red-700">残念！❌</p>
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
                )}
                {isFinished && (
                    <div>
                        <p aria-label="accuracy" className="text-xl text-center m-2">正解率: {correctCounter}/{questionLength}</p>
                        <div className="flex justify-center">
                            <button className="bg-orange-400 text-white rounded cursor-pointer p-4 m-4 hover:bg-orange-500" onClick={loadNextPage}>
                                    復習を続ける
                            </button>
                        </div>
                        <div className="flex justify-center">
                            <Link to="/" className="bg-orange-400 text-white rounded cursor-pointer p-4 m-4 hover:bg-orange-500">ホームに戻る</Link>
                        </div>
                    </div>
                )}
                {isEmpty && (
                    <div>
                        <p aria-label="done" className="text-center text-lg mb-4">すべての復習問題を解き終わりました! 🎊</p>
                        <div className="flex justify-center">
                            <Link to="/" className="bg-orange-400 text-white rounded cursor-pointer p-4 m-4 hover:bg-orange-500">ホームに戻る</Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default TrainingComponent