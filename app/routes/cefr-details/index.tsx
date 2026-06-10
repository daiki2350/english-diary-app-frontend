import LoadComponent from '~/components/Loading';
import useRecentLevel from '~/hooks/useRecentLevel';
import CefrFigure from '~/components/CefrFigure';


const CefrDetails = () => {
    
    const { weeks, levels, loading } = useRecentLevel()

    if (loading) {
        return <LoadComponent />
    }

    return ( 
        <CefrFigure levels={levels} weeks={weeks} />
     );
}
 
export default CefrDetails;