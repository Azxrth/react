import { Container, Row, Col, Badge, Button, Carousel } from "react-bootstrap"
import { useParams, Link } from "react-router-dom"
import { destinations } from "../data/destinations"
import { regionToSlug } from "../utils/regionUtils"

function DestinationDetailPage() {
    const { slug } = useParams()
    const destination = destinations.find((d) => d.slug === slug)

    if (!destination) {
        return (
            <Container className="py-5 text-center">
                <h2>Destination introuvable</h2>
                <Button as={Link} to="/destinations" variant="primary" className="mt-3">
                    Retour aux destinations
                </Button>
            </Container>
        )
    }

    const carouselImages = destination.images ?? [destination.image]

    return (
        <Container className="py-5">
            <Button as={Link} to="/destinations" variant="outline-primary" className="mb-4">
                ← Retour
            </Button>

            {/* Carousel */}
            <Carousel className="rounded-4 overflow-hidden shadow-sm mb-5">
                {carouselImages.map((img, idx) => (
                    <Carousel.Item key={idx}>
                        <img
                            src={img}
                            alt={`${destination.name} — photo ${idx + 1}`}
                            className="d-block w-100"
                            style={{ height: "420px", objectFit: "cover" }}
                        />
                    </Carousel.Item>
                ))}
            </Carousel>

            {/* Main info */}
            <Row className="g-4 mb-5">
                <Col md={7}>
                    <Link
                        to={`/region/${regionToSlug(destination.region)}`}
                        className="badge bg-primary mb-3 fs-6 text-decoration-none"
                    >
                        {destination.region}
                    </Link>
                    <h1 className="fw-bold display-5 mb-3">{destination.name}</h1>
                    <p className="lead mb-4">{destination.description}</p>

                    {destination.keywords && (
                        <div className="mb-3">
                            {destination.keywords.map((kw) => (
                                <span key={kw} className="badge bg-light text-dark border me-1 mb-1">
                                    {kw}
                                </span>
                            ))}
                        </div>
                    )}

                    <Button variant="primary" size="lg">
                        Réserver un voyage
                    </Button>
                </Col>

                <Col md={5}>
                    <div className="bg-light rounded-4 p-4">
                        <h5 className="fw-bold mb-3">Infos pratiques</h5>
                        <ul className="list-unstyled text-muted mb-0">
                            <li className="mb-2">
                                <strong>Capitale :</strong> {destination.capital}
                            </li>
                            <li className="mb-2">
                                <strong>Langue :</strong> {destination.language}
                            </li>
                            <li className="mb-2">
                                <strong>Monnaie :</strong> {destination.currency}
                            </li>
                            <li className="mb-2">
                                <strong>Meilleure période :</strong> {destination.bestSeason}
                            </li>
                            {destination.climate && (
                                <li className="mb-2">
                                    <strong>Climat :</strong> {destination.climate}
                                </li>
                            )}
                            {destination.categories && (
                                <li>
                                    <strong>Catégories :</strong>{" "}
                                    <div className="mt-1">
                                        {destination.categories.map((cat) => (
                                            <Badge
                                                key={cat}
                                                bg="secondary"
                                                className="me-1 mb-1 text-capitalize"
                                            >
                                                {cat}
                                            </Badge>
                                        ))}
                                    </div>
                                </li>
                            )}
                        </ul>
                    </div>
                </Col>
            </Row>

            {/* Google Maps */}
            {destination.coordinates && (
                <div className="mb-2">
                    <h5 className="fw-bold mb-3">Localisation</h5>
                    <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-sm">
                        <iframe
                            title={`Carte — ${destination.name}`}
                            src={`https://maps.google.com/maps?q=${destination.coordinates.lat},${destination.coordinates.lng}&z=12&output=embed`}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            )}
        </Container>
    )
}

export default DestinationDetailPage
