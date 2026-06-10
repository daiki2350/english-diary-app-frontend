import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

type WeeklyLevel = {
  levels: (string | null)[]
  weeks: number[]
}


const CefrFigure = ({ levels, weeks }: WeeklyLevel) => {
    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top' as const,
            },
            title: {
                display: true,
                text: '',
            },
        },
        scales: {
            y: {
                title: {
                    display: true,
                    text: 'CEFR Level', // ← ここが Y軸のラベル！
                },
                ticks: {
                    stepSize: 1,        // レベルなので1刻み
                    callback: (value: string | number) => {
                    const map: Record<number, string | null> = {
                        0: null,
                        1: "A1",
                        2: "A2",
                        3: "B1",
                        4: "B2",
                        5: "C1",
                        6: "C2",
                    };
                    const n = Number(value)
                    return map[n] ?? value;
                    }
                },
            min: 0,
            max: 6,
            }
        }
    };

    const levelMap: Record<string, number> = {
        null: 0, A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6,
    };

    console.log(levels)
    const numericLevels = levels.map(l => (l ? levelMap[l] : 0));
    console.log(numericLevels)

    let labels: string[] = []

    for(let i=0; i<weeks.length; i++) {
        const label = "week" + weeks[i]
        labels.push(label)
    }

    const data = {
        labels,
        datasets: [
            {
            label: '週ごとのCEFRレベル推移',
            data: numericLevels,
            borderColor: 'rgb(255, 99, 132)',
            backgroundColor: 'rgba(255, 99, 132, 0.5)',
            },
        ]
    }
    return ( 
        <div>
            <Line options={options} data={data} />
        </div>
     );
}
 
export default CefrFigure;