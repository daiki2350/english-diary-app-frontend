import { describe, expect, vi, it } from "vitest";
import { render, screen } from "@testing-library/react"
import CefrFigure from "../CefrFigure";

vi.mock("react-chartjs-2", () => ({
  Line: ({ data }: { data: unknown }) => (
    <div data-testid="line-chart">
      {JSON.stringify(data)}
    </div>
  ),
}))

vi.mock('~/')


describe('renders chart with correct labels and data', () => {
    it('if it has the data of weekly cefr level', () => {
        const levels = ["A1", "A2", "B1", null, "B2", "B2", "B1", "B1", "C1", "C1", "B2", "C2"]
        const weeks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
        

        render(<CefrFigure levels={levels} weeks={weeks} />)


        const chart = screen.getByTestId("line-chart")
        expect(chart).toBeInTheDocument()

        const data = JSON.parse(chart.textContent || "{}")

        expect(data.labels).toEqual([
            "week1",
            "week2",
            "week3",
            "week4",
            "week5",
            "week6", 
            "week7",
            "week8",
            "week9",
            "week10",
            "week11",
            "week12"
        ])

        expect(data.datasets[0].data).toEqual([1, 2, 3, 0, 4, 4, 3, 3, 5, 5, 4, 6])
    })

    it('if it does not have data', () => {
      const levels = [null, null, null, null, null, null, null, null, null, null, null, null]
      const weeks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
      
      render(<CefrFigure levels={levels} weeks={weeks} />)


        const chart = screen.getByTestId("line-chart")
        expect(chart).toBeInTheDocument()

        const data = JSON.parse(chart.textContent || "{}")

        expect(data.labels).toEqual([
            "week1",
            "week2",
            "week3",
            "week4",
            "week5",
            "week6", 
            "week7",
            "week8",
            "week9",
            "week10",
            "week11",
            "week12"
        ])

        expect(data.datasets[0].data).toEqual([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
    })

    
})