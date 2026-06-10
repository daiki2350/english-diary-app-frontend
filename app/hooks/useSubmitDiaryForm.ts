import { useState } from "react";
import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import submitDiary from "~/api/submitDiary";

export default function useSubmitDiaryForm() {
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
        catch {
            throw new Error('Failed to submit data')
        }
    }
    return { submit }
}