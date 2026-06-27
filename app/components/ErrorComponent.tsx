import { Link } from "react-router"

type ErrorComponentProps = {
  errorMsg: string
}

const ErrorComponent = ({errorMsg}: ErrorComponentProps) => {
    return (
        <div className="mb-4 text-center">
            <p>{errorMsg}</p>
            <div className="flex justify-center">
                <Link to="/" className="bg-orange-400 text-white rounded cursor-pointer px-8 py-4 m-4 hover:bg-orange-500">ホームへ</Link>
            </div>
        </div>
    )
}

export default ErrorComponent;