import { Navigate } from "react-router-dom"
import { Container, Row, Col, Card, Badge, Button } from "react-bootstrap"
import { Link } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"

function ProfilePage() {
    const { user, isAuthenticated } = useAuth()

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    const initials = `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()

    return (
        <Container className="py-5">
            {/* Header */}
            <Row className="align-items-center mb-5 g-3">
                <Col xs="auto">
                    {user.avatar ? (
                        <img
                            src={user.avatar}
                            alt={user.username}
                            className="rounded-circle shadow"
                            style={{ width: "100px", height: "100px", objectFit: "cover" }}
                        />
                    ) : (
                        <div
                            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center shadow fs-3 fw-bold"
                            style={{ width: "100px", height: "100px" }}
                        >
                            {initials}
                        </div>
                    )}
                </Col>
                <Col>
                    <h1 className="fw-bold mb-0">
                        {user.firstName} {user.lastName}
                    </h1>
                    <p className="text-muted mb-0">@{user.username}</p>
                </Col>
                <Col xs="auto">
                    <Button as={Link} to="/register" variant="outline-primary">
                        Modifier le profil
                    </Button>
                </Col>
            </Row>

            {/* Informations */}
            <Row className="g-4">
                <Col md={6}>
                    <Card className="border-0 shadow-sm rounded-4 p-4 h-100">
                        <h5 className="fw-bold mb-3">Informations personnelles</h5>
                        <ul className="list-unstyled mb-0">
                            <li className="mb-3 d-flex gap-2">
                                <span className="text-muted" style={{ minWidth: "100px" }}>Prénom</span>
                                <span className="fw-semibold">{user.firstName}</span>
                            </li>
                            <li className="mb-3 d-flex gap-2">
                                <span className="text-muted" style={{ minWidth: "100px" }}>Nom</span>
                                <span className="fw-semibold">{user.lastName}</span>
                            </li>
                            <li className="mb-3 d-flex gap-2">
                                <span className="text-muted" style={{ minWidth: "100px" }}>Utilisateur</span>
                                <span className="fw-semibold">@{user.username}</span>
                            </li>
                            <li className="mb-3 d-flex gap-2">
                                <span className="text-muted" style={{ minWidth: "100px" }}>E-mail</span>
                                <span className="fw-semibold">{user.email}</span>
                            </li>
                            {user.gender && (
                                <li className="d-flex gap-2">
                                    <span className="text-muted" style={{ minWidth: "100px" }}>Genre</span>
                                    <span className="fw-semibold">{user.gender}</span>
                                </li>
                            )}
                        </ul>
                    </Card>
                </Col>

                <Col md={6}>
                    <Card className="border-0 shadow-sm rounded-4 p-4 h-100">
                        <h5 className="fw-bold mb-3">Destinations récentes</h5>
                        {["Japon", "Grèce", "Maroc", "Islande"].map((dest) => (
                            <div
                                key={dest}
                                className="d-flex align-items-center justify-content-between py-2 border-bottom"
                            >
                                <span>{dest}</span>
                                <Badge bg="secondary" pill>♥</Badge>
                            </div>
                        ))}
                        <Button
                            as={Link}
                            to="/destinations"
                            variant="outline-primary"
                            size="sm"
                            className="mt-3"
                        >
                            Voir toutes les destinations
                        </Button>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default ProfilePage
