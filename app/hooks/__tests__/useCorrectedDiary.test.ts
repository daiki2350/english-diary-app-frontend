import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import useCorrectedDiary from "../useCorrectedDiary";

describe("useCorrectedDiary", () => {
  it("returns diffs with original data", () => {
    const input = {
      original: "I go to work today",
      corrected: "I went to work today",
      feedback: "時制に気をつけましょう",
      level: "B1",
      grammar_issues: [
        {
          id: "issue_1",
          type: "tense",
          message: "過去形を使いましょう",
        },
      ],
    };

    const { result } = renderHook(() => useCorrectedDiary(input));

    expect(result.current.level).toBe("B1");
    expect(result.current.feedback).toBe("時制に気をつけましょう");
    expect(result.current.diffs.length).toBeGreaterThan(0);
    expect(result.current.diffs[1].value).toBe("go");
    expect(result.current.diffs[1].removed).toBe(true);
    expect(result.current.diffs[2].value).toBe('went');
    expect(result.current.diffs[2].removed).toBe(false);
  });
});
