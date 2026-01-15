import Header from "../../Header/Header"
import Footer from "../../Footer/Footer"
import { Outlet } from "react-router-dom"

export default function MainLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}
