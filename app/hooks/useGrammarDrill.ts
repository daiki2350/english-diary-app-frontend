import { useState, useEffect } from "react";
import createDrill from "~/api/createDrill";
import getLevel from "~/api/getDrillLevel";
import saveQuestions from "~/api/saveQuestions";
import { getErrorMessage } from "~/utils/getErrorMessage";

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
    explanation: string
}

export default function useGrammarDrill(grammarIssues: GrammarIssues) {
    const [questions, setQuestions] = useState<Question[]>([])
    const [userAnswer, setUserAnswer] = useState<string | null>(null)
    const [counter, setCounter] = useState(0)
    const [correctCounter, setCorrectCounter] = useState(0)
    const [savedQuestions, setSavedQuestions] = useState<Question[]>([])
    const [reviewMode, setReviewMode] = useState(false)
    const [drillLevel, setDrillLevel] = useState('')
    const [isFinished, setIsFinished] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [isError, setIsError] = useState(false)
    const [errorMsg, setErrorMsg] = useState("")

    const activeQuestions = reviewMode ? savedQuestions : questions;
    const currentQuestion = activeQuestions[counter];
    const questionLength = questions.length

    useEffect(() => {
        const init = async () => {
            try {
                setIsLoading(true)

                const levelRes = await getLevel()
               

                setDrillLevel(levelRes.drillLevel)

                const questionsRes = await createDrill(grammarIssues.issues, levelRes.drillLevel)
                setQuestions(questionsRes)
            } catch(err) {
                setIsError(true)
                setErrorMsg(getErrorMessage(err))
            } finally {
                setIsLoading(false)
            }
        }

        init()
    }, [])

    const handleAnswer = (choice: string) => {
        if (!currentQuestion) return

        setUserAnswer(choice)

       if (choice !== currentQuestion.answer) {
            setSavedQuestions((prev) => {
                const exists = prev.some((q) => q.question === currentQuestion.question)
                if (exists) return prev
                return [...prev, currentQuestion]
            })
        } else {
            if(!reviewMode) setCorrectCounter((prev) => prev + 1)
        } 
    }

    const handleNext = () => {
        setUserAnswer(null);

        const activeQuestions = reviewMode ? savedQuestions : questions;


        if (counter + 1 >= activeQuestions.length) {
            if (!reviewMode && savedQuestions.length > 0) {
                setReviewMode(true);
                setCounter(0);
                return;
            }
            setIsFinished(true)
            return;
        }

        setCounter((prev) => prev + 1);
    };

    const onSaveQuestions = async () => {
        const questionsToSave = savedQuestions.map((q) => ({
           ...q,
           wrong_count: 1,
           correct_streak: 0,
           last_mistake_at: new Date().toISOString() 
        }))

        const questionsToSaveWithoutId = questionsToSave.map(({ id, ...rest }) => rest);

        await saveQuestions(questionsToSaveWithoutId)
    }

    return {currentQuestion, questionLength, userAnswer, correctCounter, reviewMode, isLoading, isFinished, isError, errorMsg, handleAnswer, handleNext, onSaveQuestions}
}