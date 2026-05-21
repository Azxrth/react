import { useEffect } from "react"
import { Button, Card, Col, Row, Badge, Spinner } from "react-bootstrap"
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { fetchDestinations } from "../features/destinations/destinationsSlice"

function DestinationsPage() {

    const dispatch = useDispatch()
    const { destinations, status } = useSelector((state) => state.destinations)

    useEffect(() => {
        dispatch(fetchDestinations())
    }, [dispatch])

    return (
        <section>
            <div className="text-center mb-4">
                <h1 className="mb-3 pb-3 border-bottom">Destinations</h1>
                <p className="text-muted mb-0">Choississez une destination</p>
            </div>

            {status === 'pending' && (
                <div className="text-center">
                    <Spinner animation="border" />
                </div>
            )}

            <Row className="g-4">
                {destinations.map((destination) => (
                    <Col md={6} lg={4} key={destination.id}>
                        <Card className="h-100 shadow-sm border-0 destination-card">
                            <Card.Img
                                variant="top"
                                src={destination.image}
                                alt={destination.name}
                            />
                            <Card.Body className="d-flex flex-column">
                                <div className="mb-2">
                                    <Badge bg="primary">
                                        {destination.region_name}
                                    </Badge>
                                </div>
                                <Card.Title>{destination.name}</Card.Title>
                                <Card.Text className="text-muted">
                                    <span className="fw-bold">Capitale :</span> {destination.capital}
                                </Card.Text>
                                <Button
                                    as={Link}
                                    to={`/destinations/${destination.slug}`}
                                    variant="outline-primary"
                                    className="mt-auto"
                                >
                                    Voir le détail
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </section>
    )
}

export default DestinationsPage
