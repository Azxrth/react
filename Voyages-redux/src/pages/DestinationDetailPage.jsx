import { useEffect, useState } from "react"
import { Button, Card, Col, Row, Badge, Alert, Spinner, Form } from "react-bootstrap"
import { Link, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { fetchDestinationBySlug } from "../features/destinations/destinationsSlice"
import { fetchCommentsByDestination, addComment } from "../features/comments/commentsSlice"
import { fetchFavorites, addFavorite, removeFavorite } from "../features/favorites/favoritesSlice"

function DestinationDetailPage() {

    const { slug } = useParams()
    const dispatch = useDispatch()
    const { destination, status, error } = useSelector((state) => state.destinations)
    const { comments } = useSelector((state) => state.comments)
    const { user } = useSelector((state) => state.auth)
    const { favorites } = useSelector((state) => state.favorites)

    const [content, setContent] = useState('')
    const [rating, setRating] = useState('')

    const isFavorite = favorites?.some((f) => f.destination_id === destination?.id)

    const handleToggleFavorite = () => {
        if (isFavorite) {
            dispatch(removeFavorite(destination.id))
        } else {
            dispatch(addFavorite(destination))
        }
    }

    useEffect(() => {
        dispatch(fetchDestinationBySlug(slug))
    }, [dispatch, slug])

    useEffect(() => {
        if (user) dispatch(fetchFavorites())
    }, [dispatch, user])

    useEffect(() => {
        if (destination?.id) {
            dispatch(fetchCommentsByDestination(destination.id))
        }
    }, [dispatch, destination?.id])

    const handleSubmitComment = async (e) => {
        e.preventDefault()
        if (!content) return
        await dispatch(addComment({
            destination_id: destination.id,
            content,
            rating: rating || null,
        }))
        dispatch(fetchCommentsByDestination(destination.id))
        setContent('')
        setRating('')
    }

    if (status === 'pending') {
        return (
            <div className="text-center">
                <Spinner animation="border" />
            </div>
        )
    }

    if (error || !destination) {
        return (
            <Alert variant="warning">
                <h1>La destination recherchée est introuvable</h1>
                <Button as={Link} to="/destinations" variant="outline-primary" className="mt-3">
                    Retour aux destinations
                </Button>
            </Alert>
        )
    }

    return (
        <section>
            <Card className="shadow-sm border-0 overflow-hidden">
                <Row className="g-0">
                    <Col lg={6}>
                        <img
                            className="detail-image"
                            src={destination.image}
                            alt={destination.name}
                        />
                    </Col>
                    <Col lg={6}>
                        <Card.Body className="p-4">
                            <Badge bg="primary">{destination.region_name}</Badge>
                            <h1>{destination.name}</h1>
                            <p className="text-muted">
                                <span className="fw-bold">Capitale :</span> {destination.capital}
                            </p>
                            <p className="text-muted">{destination.description}</p>
                            <Button as={Link} to="/destinations" variant="outline-primary" className="mt-3">
                                Retour aux destinations
                            </Button>
                            {user && (
                                <Button
                                    variant={isFavorite ? "warning" : "outline-warning"}
                                    className="mt-3 ms-2"
                                    onClick={handleToggleFavorite}
                                >
                                    {isFavorite ? "★ Retirer des favoris" : "☆ Ajouter aux favoris"}
                                </Button>
                            )}
                        </Card.Body>
                    </Col>
                </Row>
            </Card>

            {destination.lat && destination.long && (
                <div className="mt-4">
                    <h3>Carte</h3>
                    <iframe
                        width="100%"
                        height="300"
                        style={{ border: 0, borderRadius: '8px' }}
                        src={`https://www.openstreetmap.org/export/embed.html?bbox=${destination.long - 5},${destination.lat - 5},${parseFloat(destination.long) + 5},${parseFloat(destination.lat) + 5}&layer=mapnik&marker=${destination.lat},${destination.long}`}
                    />
                </div>
            )}

            <div className="mt-4">
                <h3>Commentaires</h3>

                {comments.length === 0 && <p className="text-muted">Aucun commentaire pour l'instant.</p>}

                {comments.map((comment) => (
                    <Card key={comment.id} className="mb-2 shadow-sm border-0">
                        <Card.Body>
                            <div className="d-flex justify-content-between">
                                <strong>{comment.username}</strong>
                                {comment.rating && <span>{'⭐'.repeat(comment.rating)}</span>}
                            </div>
                            <p className="mb-0 mt-1">{comment.content}</p>
                        </Card.Body>
                    </Card>
                ))}

                {user ? (
                    <Card className="mt-3 shadow-sm border-0">
                        <Card.Body>
                            <h5>Laisser un commentaire</h5>
                            <Form onSubmit={handleSubmitComment}>
                                <Form.Group className="mb-2">
                                    <Form.Label>Message</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        value={content}
                                        onChange={(e) => setContent(e.target.value)}
                                        placeholder="Votre commentaire..."
                                        required
                                    />
                                </Form.Group>
                                <Form.Group className="mb-2">
                                    <Form.Label>Note (optionnel)</Form.Label>
                                    <Form.Select value={rating} onChange={(e) => setRating(e.target.value)}>
                                        <option value="">-- Choisir --</option>
                                        <option value="1">1 ⭐</option>
                                        <option value="2">2 ⭐</option>
                                        <option value="3">3 ⭐</option>
                                        <option value="4">4 ⭐</option>
                                        <option value="5">5 ⭐</option>
                                    </Form.Select>
                                </Form.Group>
                                <Button type="submit" variant="outline-primary">Envoyer</Button>
                            </Form>
                        </Card.Body>
                    </Card>
                ) : (
                    <p className="text-muted mt-3">
                        <Link to="/login">Connectez-vous</Link> pour laisser un commentaire.
                    </p>
                )}
            </div>
        </section>
    )
}

export default DestinationDetailPage
