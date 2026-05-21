import { Container, Nav, Navbar as BootstrapNavbar, Button } from "react-bootstrap"
import { NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"

function NavBar() {
    const { isAuthenticated, user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate("/")
    }

    return (
        <BootstrapNavbar
            bg="primary"
            data-bs-theme="dark"
            expand="lg"
            className="shadow-sm"
        >
            <Container>
                <BootstrapNavbar.Brand as={NavLink} to="/">
                    ✈ Voyages
                </BootstrapNavbar.Brand>
                <BootstrapNavbar.Toggle aria-controls="main-navbar" />
                <BootstrapNavbar.Collapse id="main-navbar">
                    {/* Navigation principale */}
                    <Nav className="me-auto">
                        <Nav.Link as={NavLink} to="/">Accueil</Nav.Link>
                        <Nav.Link as={NavLink} to="/destinations">Destinations</Nav.Link>
                        <Nav.Link as={NavLink} to="/search">Recherche</Nav.Link>
                        <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
                        <Nav.Link as={NavLink} to="/about">À propos</Nav.Link>
                    </Nav>

                    {/* Actions utilisateur */}
                    <Nav className="ms-auto align-items-center gap-2">
                        {isAuthenticated ? (
                            <>
                                <Nav.Link as={NavLink} to="/profile" className="fw-semibold">
                                    {user.firstName} {user.lastName}
                                </Nav.Link>
                                <Button
                                    variant="outline-light"
                                    size="sm"
                                    className="rounded-pill px-3"
                                    onClick={handleLogout}
                                >
                                    Se déconnecter
                                </Button>
                            </>
                        ) : (
                            <>
                                <Nav.Link as={NavLink} to="/login" className="fw-semibold">
                                    Connexion
                                </Nav.Link>
                                <Button
                                    as={NavLink}
                                    to="/register"
                                    variant="light"
                                    size="sm"
                                    className="fw-semibold text-primary rounded-pill px-3"
                                >
                                    Inscription
                                </Button>
                            </>
                        )}
                    </Nav>
                </BootstrapNavbar.Collapse>
            </Container>
        </BootstrapNavbar>
    )
}

export default NavBar
