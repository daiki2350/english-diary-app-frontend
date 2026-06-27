import { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { Link } from 'react-router';
import LoadComponent from "~/components/Loading";
import useGrammarIssuesDetail from "~/hooks/useGrammarIssuesDeatail";
import { useNavigate } from 'react-router';
import ErrorComponent from './ErrorComponent';


ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

type Issue = {
  label: string;
  count: number;
};

type GrammarIssues = {
    issues: Issue[],
    examples: Record<string, { before: string; after: string; }>,
    isLoading: boolean,
    isError: Boolean,
    errorMsg: string,
    onClick: () => void
}


const GrammarIssuesDetailComponent = ({issues, examples, isLoading, isError, errorMsg, onClick}: GrammarIssues) => {
    if(isLoading) return <LoadComponent />
    
    const options = {
        indexAxis: 'y' as const,
        elements: {
            bar: {
                borderWidth: 2,
            },
        },
        responsive: true,
        plugins: {
            legend: {
                position: 'right' as const,
            },
            title: {
                display: true,
                text: '過去10回の文法ミスTop5',
            },
        },
    };
        
    let labels: string[] = []
    let counts: number[] = []
    for(let i=0; i<issues.length; i++){
        const label = issues[i].label
        labels.push(label)
        const count = issues[i].count
        counts.push(count)
    }
    
    const data = {
        labels,
        datasets: [
            {
                label: '',
                data: counts,
                borderColor: 'rgb(255, 99, 132)',
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
            },
        ]
    }
    return ( 
        <div>
            {isError && (
                <ErrorComponent errorMsg={errorMsg} />
            )} 
            <div>
                <Bar options={options} data={data} />;
            </div>
            <div className="m-8">
                <h2 className="text-center text-xl font-semibold mb-4">間違えた部分の例</h2>
                { Object.entries(examples).map(([label, example]) => (
                    <div key={label} className="border border-gray-400 items-center">
                        <h3 aria-label="label" className="text-center border-b border-gray-200">{label}</h3>
                        <p className="text-center text-red-500">Before: {example.before}</p>
                        <p className="text-center text-green-500">After: {example.after}</p>
                    </div>
                ))}
            </div>
            <div className='flex justify-center'>
                <button className="w-2xs bg-orange-400 text-white rounded cursor-pointer py-2 hover:bg-orange-500" onClick={onClick}>苦手を克服する</button>
            </div>
        </div>
     );
}
 
export default GrammarIssuesDetailComponent;