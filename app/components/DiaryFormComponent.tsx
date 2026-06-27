import { useState } from "react";
import useSubmitDiaryForm from "~/hooks/useSubmitDiaryForm";
import LoadComponent from "./Loading";
import { Link } from "react-router";
import ErrorComponent from "./ErrorComponent";

const DiaryFormComponent = () => {
    const [text, setText] = useState('')
    const [loading, setLoading] = useState(false);
    
    const { errorMsg, submit } = useSubmitDiaryForm()

    const isError = errorMsg === ''

    const wordsCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        await submit(text, wordsCount)
        setLoading(false)
    }

    const disabled = wordsCount === 0 ? true : false

    if(loading) return <LoadComponent />

    if(isError) return <ErrorComponent errorMsg={errorMsg} />
 
    return (
        <div>
            <h2 className='p-6 text-center font-bold text-xl'>
                日記入力フォーム
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="diary" className="block text-sm font-medium text-center">
                        日記
                    </label>
                    <textarea id='diary'
                        name='diary'
                        value={text}
                        className="w-full h-128 mt-1 px-4 py-2 border border-gray-700 rouded-lg bg-white"
                        onChange={(e) => setText(e.target.value)}
                    />
                    <p className="text-right">{wordsCount}</p>
                    <div className="flex justify-center">
                        <button 
                            disabled={disabled}
                            className="w-2xs bg-orange-400 text-white rounded cursor-pointer py-2 hover:bg-orange-500"
                        >
                            保存
                        </button>
                    </div>
                </div>
            </form>
        </div>
     );
}
 
export default DiaryFormComponent;