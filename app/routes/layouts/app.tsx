import { Outlet } from "react-router"
import Navbar from "~/components/Navbar"
import { useAuthStore } from "~/stores/auth"
import { useEffect } from "react"
import { Navigate } from "react-router";
import LoadComponent from "~/components/Loading";

const AppLayout = () => {
  const { user, hydrate, hydrated } = useAuthStore()

    useEffect(() => {
        hydrate()
    }, [hydrate])

        // 🔴 まだ認証状態が確定していない
    if (!hydrated) {
        return <LoadComponent />
    }

        // 🔴 確定後に初めて判定
    if (!user) {
        return <Navigate to="/login" replace />
    }
  return (
    <>
      <Navbar />
      <section className="max-w-6xl mx-auto px-6 my-8">
        <Outlet />
      </section>
    </>
  )
}

export default AppLayout
