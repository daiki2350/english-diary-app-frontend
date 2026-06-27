import { apiFetch } from "../utils/apiFetch"

type DrillLevel = {
    baseLevel: string,
    drillLevel: string
}

export default async function getLevel(): Promise<DrillLevel>{
    return apiFetch<DrillLevel>("/diaries/getDrillLevel")
}