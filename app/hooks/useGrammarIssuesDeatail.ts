import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import getGrammarIssuesDetail from "~/api/getGrammarIssuesDetail";

type Issue = {
  label: string;
  count: number;
};


export default function useGrammarIssuesDetail() {
    const [issues, setIssues] = useState<Issue[]>([])
    const [examples, setExamples] = useState<Record<string, { before: string, after: string }>>({})
    const [isLoading, setIsLoading] = useState(false)

    const navigate = useNavigate()

    useEffect(() => {
        setIsLoading(true)
        getGrammarIssuesDetail().then((data) => {
            setIssues(data.trends)
            setExamples(data.examples)
        })
        .catch(() => {throw new Error("Failed to fetch grammar issues")})
        .finally(() => setIsLoading(false))
    }, [])

    const onClick = () => {
        navigate('/grammar-drill', {state: {issues: issues, examples: examples}})
    }

    return { issues, examples, isLoading, onClick }
}