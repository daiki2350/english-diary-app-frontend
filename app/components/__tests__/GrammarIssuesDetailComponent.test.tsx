import { describe, expect, vi, it } from "vitest";
import { render, screen } from "@testing-library/react"

import GrammarIssuesDetailComponent from "../GrammarIssuesDetailComponent";


type Issue = {
  label: string;
  count: number;
};


vi.mock('react-chartjs-2', () => ({
    Bar: ({ data }: { data: unknown }) => (
    <div data-testid="bar-chart">
      {JSON.stringify(data)}
    </div>
  ),
}))

describe('renders the graph properly', () => {
    it('if it has the data of grammar issues', async () => {
        const issues = [
                { label: "tense", count: 5 },
                { label: "preposition", count: 3 },
            ]

        const examples = {
            tense: {
                before: "I go to work yesterday",
                after: "I went to work yesterday",
            },
            preposition: {
                before: "She is good in math",
                after: "She is good at math",
            },
        }
        
        const onClick = vi.fn()

        render(<GrammarIssuesDetailComponent issues={issues} examples={examples} isLoading={false} isError={false} errorMsg="" onClick={onClick}/>)

        const chart = await screen.findByTestId('bar-chart')
        expect(chart).toBeInTheDocument()

        const data = JSON.parse(chart.textContent || "{}")

        expect(data.labels).toEqual([
            "tense",
            "preposition"
        ])

        expect(data.datasets[0].data).toEqual([5, 3])
    })

    it('if it does not have data', async () => {
        const issues: Issue[] = []
        const examples: Record<string, { before: string; after: string; }> = {}
        const onClick = vi.fn()

        render(<GrammarIssuesDetailComponent issues={issues} examples={examples} isLoading={false} isError={false} errorMsg="" onClick={onClick}/>)

        const chart = await screen.findByTestId('bar-chart')
        expect(chart).toBeInTheDocument()

        const data = JSON.parse(chart.textContent || "{}")
        
        expect(data.labels).toHaveLength(0)

        expect(data.datasets[0].data).toHaveLength(0)


    })
})
