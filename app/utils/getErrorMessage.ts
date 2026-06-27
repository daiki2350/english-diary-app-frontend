import { ApiError } from "./ApiError"

export function getErrorMessage(error: unknown): string {
    if (error instanceof ApiError) {
        switch (error.status) {
            case 400:
            return error.message

            case 401:
            return 'ログインしてください'

            case 403:
            return 'アクセス権限がありません'

            case 404:
            return 'データが見つかりません'

            case 409:
            return '既に登録されています'

            case 429:
            return '少し時間をおいて再度お試しください'

            case 500:
            return 'サーバーエラーが発生しました'

            default:
            return '予期しないエラーが発生しました'
        }
    }
    if (error instanceof Error) {
        return error.message
    }

    return "予期しないエラーが発生しました"
}