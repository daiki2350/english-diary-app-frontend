import GrammarIssuesDetailComponent from "~/components/GrammarIssuesDetailComponent";
import useGrammarIssuesDetail from "~/hooks/useGrammarIssuesDeatail";

const GrammarIssuesDetails = () => {
    const { issues, examples, isLoading, isError, errorMsg, onClick } = useGrammarIssuesDetail()
    return ( 
        <GrammarIssuesDetailComponent issues={issues} examples={examples} isLoading={isLoading} isError={isError} errorMsg={errorMsg} onClick={onClick}/>
     );
}
 
export default GrammarIssuesDetails;