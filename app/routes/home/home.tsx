import HomeComponent from "~/components/HomeComponent";
import useHomeData from "~/hooks/useHomeData";
import LoadComponent from "~/components/Loading";
import type { ChangeObject } from "diff";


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
    weeklyLevel?: string,
    grammarIssues?: GrammarIssue[],
    question?: savedQuestion,
    subject: string
}

const Home = () => {
    const { words, lastDiary, weeklyLevel, grammarIssues, streak, question, subject } = useHomeData()

    const isLoading =
    words === undefined ||
    lastDiary === undefined ||
    weeklyLevel === undefined ||
    grammarIssues === undefined ||
    streak === undefined

    const dashboardProp: DashboardProps = { words, lastDiary, weeklyLevel, grammarIssues, streak, question, subject }

    if(isLoading) return <LoadComponent />
    return ( 
        <HomeComponent {...dashboardProp}/>
     );
}
 
export default Home;