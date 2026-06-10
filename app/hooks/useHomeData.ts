import { useQuery } from "@tanstack/react-query";
import { fetchMonthlyWords, fetchLastDiary, fetchWeeklyLevel, fetchRecentIssues, fetchStreak, fetchSavedQuestion } from "~/api/home";
import { useAuthStore } from "~/stores/auth"

type GrammarIssue = {
    label: string;
    count: number;
}

export default function useHomeData() {
    const { hydrated } = useAuthStore()

    const weeklyPrompts: string[][] = [
        [
            'What was the best moment this week?',
            'What did you learn this week?',
            'What didn’t go well this week?',
            'What are you proud of this week?',
            'What will you improve next week?'
        ],
        [
            'What did you eat today?',
            'How was your morning routine?',
            'Did you exercise today?',
            'What did you do at home?',
            'How was your sleep last night?'
        ],
        [
            'What did you try for the first time?',
            'What did you struggle with today?',
            'Did you step out of your comfort zone?',
            'What did you avoid today? Why?',
            'What would you challenge yourself to do tomorrow?'
        ],
        [
            'What did you enjoy today?',
            'What did you watch or listen to?',
            'What kind of music did you listen to?',
            'What hobby did you spend time on?',
            'What do you want to enjoy more?'
        ],
        [
            'What was an interesting conversation today?',
            'Did you have any misunderstanding today?',
            'How did you express your thoughts?',
            'What did you want to say but couldn’t?',
            'How can you communicate better next time?'
        ],
        [
            'Where did you go today?',
            'What did you see outside?',
            'Did you try something new outside?',
            'What place did you like today?',
            'Where do you want to go next?'
        ],
        [
            'What is your strength?',
            'What is your weakness?',
            'What motivates you?',
            'What makes you tired?',
            'What kind of mindset do you want?' 
        ]
    ]

    const date = new Date().getDay()
    console.log(weeklyPrompts[date])

    const subject = weeklyPrompts[date][Math.floor(Math.random() * weeklyPrompts[date].length)]

    console.log("hydrated", useAuthStore());
    // ● 今月の文字数
    const { data: words, isLoading: loadingWords } = useQuery({
        queryKey: ["monthlyWords"],
        queryFn: () => fetchMonthlyWords(),
        enabled: hydrated,
        refetchOnWindowFocus: true,
        staleTime: 1000 * 60 * 5,
    });

        // ● 最新の日記
    const { data: lastDiary = null, isLoading: loadingLast } = useQuery({
        queryKey: ["lastDiary"],
        queryFn: () => fetchLastDiary(),
        enabled: hydrated,
        refetchOnWindowFocus: true,
        staleTime: 1000 * 60 * 5,
    });

        // ● 週の平均 CEFR
    const { data: weeklyLevel, isLoading: loadingWeekly } = useQuery({
        queryKey: ["weeklyLevel"],
        queryFn: () => fetchWeeklyLevel(),
        enabled: hydrated,
        refetchOnWindowFocus: true,
        staleTime: 1000 * 60 * 5,
    });

        // ● 文法ミス Top5
    const { data: grammarIssues, isLoading: loadingIssues } = useQuery<GrammarIssue[]>({
        queryKey: ["grammarIssues"],
        queryFn: () => fetchRecentIssues(),
        enabled: hydrated,
        refetchOnWindowFocus: true,
        staleTime: 1000 * 60 * 5,
    });

        // ● ストリーク
    const { data: streak, isLoading: loadingStreak } = useQuery({
        queryKey: ["streak"],
        queryFn: () => fetchStreak(),
        enabled: hydrated,
        refetchOnWindowFocus: true,
        staleTime: 1000 * 60 * 5,
    });

    const { data: question, isLoading: loadingQuestion } = useQuery({
        queryKey: ["questions"],
        queryFn: () => fetchSavedQuestion(),
        enabled: hydrated,
        refetchOnWindowFocus: true,
        staleTime: 1000 * 60 * 5,
    })

    return { words, lastDiary, weeklyLevel, grammarIssues, streak, question, subject }
}