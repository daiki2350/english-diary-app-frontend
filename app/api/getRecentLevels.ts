import { apiFetch } from "../utils/apiFetch";

type WeeklyLevel = {
    week: number;
    avgLevel: string | null;
}

export default async function getRecentLevels(): Promise<WeeklyLevel[]>{
    return apiFetch<WeeklyLevel[]>('/diaries/recent-weekly-levels')
}