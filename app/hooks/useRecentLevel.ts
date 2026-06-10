import { useState, useEffect } from "react";
import getRecentLevels from "~/api/getRecentLevels";

type WeeklyLevel = {
    week: number;
    avgLevel: string | null;
}

export default function useRecentLevel() {
    const [weeklyLevel, setWeeklyLevel] = useState<WeeklyLevel[] | null>(null)
    const [loading, setLoading] = useState(true)
    const [weeks, setWeeks] = useState<number[]>([])
    const [levels, setLevels] = useState<(string | null)[]>([])

    useEffect(() => {
        getRecentLevels()
            .then(data => {
                console.log("API result:", data)
                setWeeklyLevel(data)})
            .catch(err => {
                console.error("API error:", err)
            })
            .finally(() => {
                console.log("finally")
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

    return { weeks, levels, loading}
}