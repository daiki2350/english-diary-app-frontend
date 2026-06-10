type userData = {
    username: string,
    email: string,
    password: string
}

export default async function userRegister(data: userData) {
    await fetch(`${import.meta.env.VITE_API_URL}/auth/local/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
}