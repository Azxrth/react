import { Card, Col, Container, Row, Button } from "react-bootstrap"
import { Link } from "react-router-dom"
import { destinations } from "../data/destinations"
import { regionToSlug } from "../utils/regionUtils"

function DestinationsPage() {
    return (
        <Container className="py-5">
            <h1 className="fw-bold mb-2">Toutes les destinations</h1>
            <p className="text-muted mb-4">{destinations.length} destinations disponibles</p>
            <Row xs={1} md={2} lg={3} className="g-4">
                {destinations.map((dest) => (
                    <Col key={dest.id}>
                        <Card className="h-100 shadow-sm border-0 rounded-4 overflow-hidden">
                            <Card.Img
                                variant="top"
                                src={dest.image}
                                alt={dest.name}
                                style={{ height: "200px", objectFit: "cover" }}
                            />
                            <Card.Body className="d-flex flex-column">
                                <Link
                                    to={`/region/${regionToSlug(dest.region)}`}
                                    className="badge bg-primary mb-2 align-self-start text-decoration-none"
                                >
                                    {dest.region}
                                </Link>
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
                                                style={{ fontSize: "0.7rem" }}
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

export default DestinationsPage
