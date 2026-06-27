import { useState, useEffect } from "react";
import getRecentLevels from "~/api/getRecentLevels";
import { getErrorMessage } from "~/utils/getErrorMessage";

type WeeklyLevel = {
    week: number;
    avgLevel: string | null;
}

export default function useRecentLevel() {
    const [weeklyLevel, setWeeklyLevel] = useState<WeeklyLevel[] | null>(null)
    const [loading, setLoading] = useState(true)
    const [weeks, setWeeks] = useState<number[]>([])
    const [levels, setLevels] = useState<(string | null)[]>([])
    const [isError, setIsError] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')

    useEffect(() => {
        getRecentLevels()
            .then(data => {
                setWeeklyLevel(data)
            })
            .catch(err => {
                setIsError(true)
                setErrorMsg(getErrorMessage(err))
            })
            .finally(() => {
                setLoading(false)
            })
    }, [])

    useEffect(() => {
        if (!weeklyLevel) return;

        const preWeeks = weeklyLevel.map(w => w.week);
        const preLevels = weeklyLevel.map(w => w.avgLevel);

        console.log(preLevels)

        setWeeks(preWeeks);
        setLevels(preLevels);
    }, [weeklyLevel]);

    return { weeks, levels, loading, isError, errorMsg }
}