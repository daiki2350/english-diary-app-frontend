import { useEffect, useState } from "react";
import { useLocation } from "react-router";

const ResendEmail = () => {
    const location = useLocation()
    const [email, setEmail] = useState()

    useEffect(() => {
        setEmail(location.state.email)
    }, [])

    const resendConfirmation = async () => {
        await fetch(`${import.meta.env.VITE_API_URL}/auth/send-email-confirmation`, {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify({ email }),
        });
    };

    return ( 
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8">
                <h2 className="text-center py-4">認証メールを送信しました</h2>
                <div className="flex justify-center">
                    <button onClick={resendConfirmation} className="w-2xs bg-orange-400 text-white rounded cursor-pointer py-2 hover:bg-orange-500">認証メールを再送</button>
                </div>
            </div>
        </div>
     );
}
 
export default ResendEmail;