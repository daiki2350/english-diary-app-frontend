import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form"
import type { SubmitHandler } from "react-hook-form";
import { z } from 'zod'
import { zodResolver } from "@hookform/resolvers/zod";
import { login, checkLogin } from "~/api/login";

const registerSchema = z.object({
  email: z.string().email("メール形式が正しくありません"),
  password: z.string().min(8, "8文字以上必要です"),
});

type FormInput = z.infer<typeof registerSchema>;


export default function useLogin() {
    const navigate = useNavigate()
    
    useEffect(() => {
        checkLogin()
            .then((ok) => {
                if (ok) {
                navigate('/')
                } else {
                navigate('/login')
                }
            })
            .catch(() => {
                navigate('/login')
            })
    }, [navigate]);


    const onSubmit: SubmitHandler<FormInput> = async (data) => {
        login(data)
            .then(res => navigate('/'))
            .catch(res => {
                navigate('/login')
            })
    }

    return { onSubmit }
}