import { useEffect } from "react"
import { Container } from "react-bootstrap"
import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"
import { useSelector } from "react-redux"

function MainLayout() {

    const { darkMode } = useSelector((state) => state.theme)

    useEffect(() => {
        document.body.setAttribute('data-bs-theme', darkMode ? 'dark' : 'light')
    }, [darkMode])

    return (
        <>
            <Navbar />
            <Container className="py-4">
                <Outlet />
            </Container>
        </>
    )
}

export default MainLayout
