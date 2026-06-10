export default async function getEmailConfirmed(token: string) {
    await fetch(`${import.meta.env.VITE_API_URL}/auth/email-confirmation?confirmation=${token}`)
}