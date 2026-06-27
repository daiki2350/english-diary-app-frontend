import { useQueryClient } from "@tanstack/react-query";
import { diffWords, type ChangeObject } from "diff";
import { useNavigate } from "react-router";
import { useMemo } from "react";


type GrammarIssue = {
  id: string;
  type: string;
  message: string;
  example_before?: string;
  example_after?: string;
};

type DiffPart = {
  value: string;
  added?: boolean;
  removed?: boolean;
};

type DiaryResult = {
    original: string,
    corrected: string,
    grammar_issues: GrammarIssue[],
    feedback: string,
    level: string,
}

export default function useCorrectedDiary(data: DiaryResult) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  console.log(data)
  const diffs = useMemo(
    () => diffWords(data.original, data.corrected),
    [data.original, data.corrected]
  );

  const handleNavigate = () => {
        queryClient.invalidateQueries({ queryKey: ["grammarIssues"] })
        queryClient.invalidateQueries({ queryKey: ["lastDiary"] })
        queryClient.invalidateQueries({ queryKey: ["monthlyWords"] })
        queryClient.invalidateQueries({ queryKey: ["weeklyLevel"] })
        queryClient.invalidateQueries({ queryKey: ["streak"] })

        navigate("/")
    }

  return {
    ...data,
    diffs,
    handleNavigate
  };
}