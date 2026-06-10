import GrammarIssuesDetailComponent from "~/components/GrammarIssuesDetailComponent";
import useGrammarIssuesDetail from "~/hooks/useGrammarIssuesDeatail";

const GrammarIssuesDetails = () => {
    const { issues, examples, isLoading, onClick } = useGrammarIssuesDetail()
    return ( 
        <GrammarIssuesDetailComponent issues={issues} examples={examples} isLoading={isLoading} onClick={onClick}/>
     );
}
 
export default GrammarIssuesDetails;