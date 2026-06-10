type loginForm = {
    email: string,
    password: string
}

export async function checkLogin() {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/users/me`, {
        credentials: 'include'
    });
    return res.ok
}

export async function login(data: loginForm) {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/local`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify({
                identifier: data.email,
                password: data.password,
            }),
    });

    if (!res.ok) {
        throw new Error('Failed to login')
    }

    return res.json()
}