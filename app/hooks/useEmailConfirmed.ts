import { useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import getEmailConfirmed from "~/api/getEmailConfirmed";

export default function useEmailConfirm() {
    const [params] = useSearchParams()
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        const token = params.get("confirmation");
        setIsLoading(true)

        if (!token) return;

        getEmailConfirmed(token).then(() => setIsLoading(false));
    }, []);

    return isLoading
}