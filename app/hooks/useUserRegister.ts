import { useForm } from "react-hook-form"
import type { SubmitHandler } from "react-hook-form";
import { z } from 'zod'
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";
import userRegister from "~/api/userRegister";

type userData = {
    username: string,
    email: string,
    password: string
}

const registerSchema = z.object({
  username: z.string().min(1, "ユーザー名は必須です"),
  email: z.string().email("メール形式が正しくありません"),
  password: z.string().min(8, "8文字以上必要です"),
});

type FormInput = z.infer<typeof registerSchema>;

export default function useUserRegister() {
    const navigate = useNavigate()
  
    const onRegister: SubmitHandler<FormInput> = async (data: userData) => {
        try{
            await userRegister(data)
            navigate('/resend-email', {state: {email: data.email}})
        } catch {
            navigate('/register')
        }
    };

    return { onRegister }
}