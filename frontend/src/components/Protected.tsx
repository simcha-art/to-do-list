import { Navigate, Outlet, useLocation } from "react-router-dom"

function Protected() {
    useLocation()
    const is_logged = localStorage.getItem("token")
    if (!is_logged) {
        return <Navigate to={"/login"} replace/>
    }
  return (
        <Outlet />
  )
}

export default Protected