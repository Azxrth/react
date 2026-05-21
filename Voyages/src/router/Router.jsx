import { createBrowserRouter } from "react-router-dom"
import MainLayout from "../layouts/MainLayout"
import HomePage from "../pages/HomePage"
import AboutPage from "../pages/AboutPage"
import ContactPage from "../pages/ContactPage"
import NotFoundPage from "../pages/NotFoundPage"
import SearchPage from "../pages/SearchPage"
import DestinationsPage from "../pages/DestinationsPage"
import DestinationDetailPage from "../pages/DestinationDetailPage"
import RegionPage from "../pages/RegionPage"
import RegisterPage from "../pages/RegisterPage"
import LoginPage from "../pages/LoginPage"
import ProfilePage from "../pages/ProfilePage"

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        errorElement: <NotFoundPage />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: "destinations",
                element: <DestinationsPage />,
            },
            {
                path: "destinations/:slug",
                element: <DestinationDetailPage />,
            },
            {
                path: "region/:regionSlug",
                element: <RegionPage />,
            },
            {
                path: "search",
                element: <SearchPage />,
            },
            {
                path: "contact",
                element: <ContactPage />,
            },
            {
                path: "about",
                element: <AboutPage />,
            },
            {
                path: "register",
                element: <RegisterPage />,
            },
            {
                path: "login",
                element: <LoginPage />,
            },
            {
                path: "profile",
                element: <ProfilePage />,
            },
            {
                path: "*",
                element: <NotFoundPage />,
            },
        ],
    },
])

export default router
