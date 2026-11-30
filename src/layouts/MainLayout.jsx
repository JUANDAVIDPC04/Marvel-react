import { Outlet } from "react-router"
import { ToastContainer } from 'react-toastify'
import Navbar from '../components/Navbar'

const MainLayout = () => {
  return (
    <>
    <Navbar />
    <Outlet />
    <ToastContainer theme="dark" />
    </>
  )
}

export default MainLayout
