import { apiFetch } from "../utils/apiFetch";

type trend = {
    label: string;
    count: number;
}

type example = {
    before: string;
    after: string;
}

type GrammarIssuesDetailResponse = {
  trends: trend[]
  examples: Record<string, example>
}

export default async function getGrammarIssuesDetail(): Promise<GrammarIssuesDetailResponse> {
    return apiFetch<GrammarIssuesDetailResponse>("/diaries/recent-grammar-issues-details")
}