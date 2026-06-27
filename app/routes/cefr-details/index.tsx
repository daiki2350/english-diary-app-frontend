import LoadComponent from '~/components/Loading';
import useRecentLevel from '~/hooks/useRecentLevel';
import CefrFigure from '~/components/CefrFigure';
import ErrorComponent from '~/components/ErrorComponent';


const CefrDetails = () => {
    
    const { weeks, levels, loading, isError, errorMsg } = useRecentLevel()

    if (loading) {
        return <LoadComponent />
    }

    if(isError) {
        <ErrorComponent errorMsg={errorMsg} />
    }

    return ( 
        <CefrFigure levels={levels} weeks={weeks} />
     );
}
 
export default CefrDetails;