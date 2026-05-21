import { useParams, Link } from "react-router-dom"
import { Container, Row, Col, Card, Button } from "react-bootstrap"
import { destinations } from "../data/destinations"
import { slugToRegion } from "../utils/regionUtils"

function RegionPage() {
    const { regionSlug } = useParams()
    const regionName = slugToRegion(regionSlug)

    if (!regionName) {
        return (
            <Container className="py-5 text-center">
                <h2>Région introuvable</h2>
                <p className="text-muted">La région « {regionSlug} » n'existe pas.</p>
                <Button as={Link} to="/destinations" variant="primary" className="mt-3">
                    Toutes les destinations
                </Button>
            </Container>
        )
    }

    const filtered = destinations.filter((d) => d.region === regionName)

    return (
        <Container className="py-5">
            <Button as={Link} to="/destinations" variant="outline-primary" className="mb-4">
                ← Toutes les destinations
            </Button>
            <h1 className="fw-bold mb-1">Destinations en {regionName}</h1>
            <p className="text-muted mb-4">{filtered.length} destination(s) disponible(s)</p>

            <Row xs={1} md={2} lg={3} className="g-4">
                {filtered.map((dest) => (
                    <Col key={dest.id}>
                        <Card className="h-100 shadow-sm border-0 rounded-4 overflow-hidden">
                            <Card.Img
                                variant="top"
                                src={dest.image}
                                alt={dest.name}
                                style={{ height: "200px", objectFit: "cover" }}
                            />
                            <Card.Body className="d-flex flex-column">
                                <Card.Title className="fw-bold">{dest.name}</Card.Title>
                                <Card.Subtitle className="text-muted mb-2">
                                    Capitale : {dest.capital}
                                </Card.Subtitle>
                                {dest.categories && (
                                    <div className="mb-2">
                                        {dest.categories.map((cat) => (
                                            <span
                                                key={cat}
                                                className="badge bg-secondary me-1 mb-1 text-capitalize"
                                            >
                                                {cat}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                <Card.Text className="text-muted flex-grow-1 small">
                                    {dest.description}
                                </Card.Text>
                                <Button
                                    as={Link}
                                    to={`/destinations/${dest.slug}`}
                                    variant="primary"
                                    className="mt-2"
                                >
                                    En savoir plus
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    )
}

export default RegionPage
