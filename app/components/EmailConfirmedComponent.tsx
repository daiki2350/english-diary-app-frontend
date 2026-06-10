import useEmailConfirm from "~/hooks/useEmailConfirmed";
import { Link } from "react-router";

const EmailConfirmedComponent = () => {
    const isLoading = useEmailConfirm()

    if(isLoading) {<p>メール確認中です...</p>}

    return ( 
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8">
                <h2 className="text-center py-4">登録が完了しました</h2>
                <Link to="/login">
                    <div className="flex justify-center">
                        <button className="w-2xs bg-orange-400 text-white rounded cursor-pointer py-2 hover:bg-orange-500">ログイン画面へ</button>
                    </div>
                </Link>
            </div>
        </div>
     );
}
 
export default EmailConfirmedComponent;