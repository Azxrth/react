import { Button, Card, Col, Container, Row } from "react-bootstrap"
import { Link } from "react-router-dom"
import { destinations } from "../data/destinations"

function HomePage() {
    return (
        <>
            {/* Hero */}
            <section className="bg-light py-5">
                <Container>
                    <Card className="border-0 shadow overflow-hidden rounded-4">
                        <Row className="g-0 align-items-center">
                            <Col md={6}>
                                <Card.Body className="p-5">
                                    <p className="text-primary fw-bold text-uppercase ls-1 mb-2">
                                        ✈ Voyages
                                    </p>
                                    <h1 className="display-5 fw-bold mb-3">
                                        Des idées de voyages
                                    </h1>
                                    <p className="lead text-muted mb-4">
                                        Découvrez des destinations, préparez vos voyages et sauvegardez vos lieux favoris.
                                    </p>
                                    <Button as={Link} to="/destinations" variant="primary" size="lg" className="me-2">
                                        Voir les destinations
                                    </Button>
                                    <Button as={Link} to="/search" variant="outline-primary" size="lg">
                                        Rechercher
                                    </Button>
                                </Card.Body>
                            </Col>
                            <Col md={6}>
                                <img
                                    src="https://cdn.pixabay.com/photo/2016/08/14/13/43/gorges-du-verdon-1592934_1280.jpg"
                                    alt="Gorges du Verdon"
                                    style={{ width: "100%", height: "420px", objectFit: "cover" }}
                                />
                            </Col>
                        </Row>
                    </Card>
                </Container>
            </section>

            {/* Destinations vedettes */}
            <section className="py-5">
                <Container>
                    <h2 className="fw-bold mb-1">Destinations à la une</h2>
                    <p className="text-muted mb-4">Nos coups de cœur du moment</p>
                    <Row xs={1} md={2} lg={3} className="g-4">
                        {destinations.slice(0, 3).map((dest) => (
                            <Col key={dest.id}>
                                <Card className="h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                                    <Card.Img
                                        variant="top"
                                        src={dest.image}
                                        alt={dest.name}
                                        style={{ height: "190px", objectFit: "cover" }}
                                    />
                                    <Card.Body className="d-flex flex-column">
                                        <span className="badge bg-primary mb-2 align-self-start">
                                            {dest.region}
                                        </span>
                                        <Card.Title className="fw-bold">{dest.name}</Card.Title>
                                        <Card.Text className="text-muted flex-grow-1 small">
                                            {dest.description}
                                        </Card.Text>
                                        <Button
                                            as={Link}
                                            to={`/destinations/${dest.slug}`}
                                            variant="outline-primary"
                                            className="mt-2"
                                        >
                                            Découvrir
                                        </Button>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                    <div className="text-center mt-4">
                        <Button as={Link} to="/destinations" variant="primary" size="lg">
                            Toutes les destinations
                        </Button>
                    </div>
                </Container>
            </section>
        </>
    )
}

export default HomePage
