import { createBrowserRouter } from "react-router-dom"
import MainLayout from "../Pages/Home/MainLayout/MainLayout.jsx"
import Home from "../Pages/Home/Home"

export const myRouter = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
])
