import { useState } from "react";
import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import submitDiary from "~/api/submitDiary";
import { getErrorMessage } from "~/utils/getErrorMessage";

export default function useSubmitDiaryForm() {
    const [isError, setIsError] = useState(false)
    const [errorMsg, setErrorMsg] = useState("")
    const queryClient = useQueryClient();
    const navigate = useNavigate()

    const submit = async (text: string, wordsCount: number) => {

        try {
            const data = await submitDiary({text, wordsCount})

            queryClient.invalidateQueries({ queryKey: ["weeklyLevel"] });
            queryClient.invalidateQueries({ queryKey: ["monthlyWords"] });
            queryClient.invalidateQueries({ queryKey: ["streak"] });
            queryClient.invalidateQueries({ queryKey: ["lastDiary"] });


            navigate('/showresult', {state: {original: text, corrected: data.corrected_content, grammar_issues: data.grammar_issues, feedback: data.feedback, level: data.level}})
        }
        catch(err) {
            console.log(err)
            console.log(err instanceof Error)
            setIsError(true)
            setErrorMsg(getErrorMessage(err))
        }
    }
    return { isError, errorMsg ,submit }
}