import GrammarDrillComponent from "~/components/GrammarDrillComponent";
import { useLocation } from "react-router";

type Issue = {
  label: string;
  count: number;
};


const GrammarDrill = () => {
    const location = useLocation()

    const issues = location.state.issues as Issue[]
    const examples = location.state.example as Record<string, { before: string, after: string }>
    return (
        <GrammarDrillComponent issues={issues} examples={examples}/>
    )
}

export default GrammarDrill