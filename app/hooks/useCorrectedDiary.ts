import { useLocation } from "react-router";
import { diffWords, type ChangeObject } from "diff";
import { useMemo } from "react";
import LoadComponent from "~/components/Loading";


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
  console.log(data)
  const diffs = useMemo(
    () => diffWords(data.original, data.corrected),
    [data.original, data.corrected]
  );

  return {
    ...data,
    diffs,
  };
}