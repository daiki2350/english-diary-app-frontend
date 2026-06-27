import { useEffect, useState, useRef } from "react";
import getSavedQuestions from "~/api/getSavedQuestions";
import updateSavedQuestions from "~/api/updateSavedQuestions";
import { getErrorMessage } from "~/utils/getErrorMessage";

type SavedQuestion = {
    id: string,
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

export default function useTraining() {
    const [savedQuestions, setSavedQuestions] = useState<SavedQuestion[]>([])
    const [counter, setCounter] = useState(0)
    const [userAnswer, setUserAnswer] = useState<string | null>(null)
    const [correctCounter, setCorrectCounter] = useState(0)
    const [questionsToSave, setQuestionsToSave] = useState<QuestionToSave[]>([])
    const [isLoading, setLoading] = useState(false)
    const [isFinished, setIsFinished] = useState(false)
    const [isEmpty, setIsEmpty] = useState(false)
    const [isError, setIsError] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')
    const [page, setPage] = useState(1)
    const hasUpdatedRef = useRef(false)


    const currentQuestion = savedQuestions[counter]
    const questionLength = savedQuestions.length

    const getQuestions = async (page: number) => {
        try {
            console.log(page)
            setIsFinished(false)
            setLoading(true)
            const questions = await getSavedQuestions(page)
            console.log(questions)
            if(questions.length === 0) {
                setIsEmpty(true)
                return
            }
            setSavedQuestions(questions)
            console.log(savedQuestions)
            setIsEmpty(false)
        } catch(err) {
            setIsError(true)
            setErrorMsg(getErrorMessage(err))
        } finally {
            setLoading(false)
        }
    }
    
    useEffect(() => {
        const load = async (page: number) => {
            console.log(page)
            getQuestions(page)
        } 
        load(page)
        setCounter(0)
    }, [page])
    
    useEffect(() => {
        if (!isFinished) return;
        if (questionsToSave.length === 0) return;
        if (hasUpdatedRef.current) return;

        hasUpdatedRef.current = true;

        const update = async () => {
            try {
                await updateSavedQuestions(questionsToSave);
            } catch(err) {
                setIsError(true);
                setErrorMsg(getErrorMessage(err))
            }
        };
        update();
    }, [isFinished]);

    const handleAnswer = (choice: string) => {
        if (!currentQuestion) return

        const isCorrect = choice === currentQuestion.answer

        setUserAnswer(choice)

        setQuestionsToSave((prev) => {
            const filtered = prev.filter((q) => q.question.id !== currentQuestion.id)

            return [
                ...filtered,
                {
                    question: currentQuestion,
                    isCorrect,
                }
            ]
        })

        if (isCorrect) {
            setCorrectCounter((prev) => prev + 1)
        }
    }

    const handleNext = () => {
        setUserAnswer(null);


    if (counter + 1 >= savedQuestions.length) {
        setIsFinished(true)
        return;
    }

        setCounter((prev) => prev + 1);
    };

    const loadNextPage = () => {
        setPage((prev) => prev + 1)
    }
    
    return {currentQuestion, userAnswer, correctCounter, questionsToSave, questionLength, isLoading, isFinished, isEmpty, isError, errorMsg, handleAnswer, handleNext, loadNextPage}
}