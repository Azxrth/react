import { Outlet } from "react-router-dom"
import NavBar from "../components/Navbar"

function MainLayout() {
    return (
        <>
            <NavBar />
            <main>
                <Outlet />
            </main>
            <footer className="bg-primary text-white text-center py-3 mt-5">
                <p className="mb-0">&copy; 2026 Voyages — Explorez le monde</p>
            </footer>
        </>
    )
}

export default MainLayout
