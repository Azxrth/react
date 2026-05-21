import { useEffect, useState } from "react"
import { Button, Card, Col, Row, Image, Modal } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { fetchFavorites, removeFavorite } from "../features/favorites/favoritesSlice"

function ProfilePage() {

    const dispatch = useDispatch()
    const { user } = useSelector((state) => state.auth)
    const { favorites } = useSelector((state) => state.favorites)

    const [showModal, setShowModal] = useState(false)
    const [selectedFav, setSelectedFav] = useState(null)

    useEffect(() => {
        dispatch(fetchFavorites())
    }, [dispatch])

    const handleRemoveClick = (fav) => {
        setSelectedFav(fav)
        setShowModal(true)
    }

    const handleConfirmRemove = () => {
        dispatch(removeFavorite(selectedFav.destination_id))
        setShowModal(false)
        setSelectedFav(null)
    }

    return (
        <section>
            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="p-4 shadow-sm border-0 mb-4">
                        <Card.Body>
                            <div className="d-flex align-items-center gap-3 mb-3">
                                {user.avatar || user.image ? (
                                    <Image
                                        src={user.avatar || user.image}
                                        alt={user.username}
                                        roundedCircle
                                        width="80"
                                        height="80"
                                        style={{ objectFit: 'cover' }}
                                    />
                                ) : (
                                    <div></div>
                                )}
                                <div>
                                    <p><b>Username :</b> {user.username}</p>
                                    <p><b>Statut :</b> {user.role}</p>
                                    <p><b>Email :</b> {user.email}</p>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>

                    <h4>Mes favoris</h4>
                    {favorites.length === 0 && (
                        <p className="text-muted">Vous n'avez pas encore de favoris.</p>
                    )}
                    <Row className="g-3">
                        {favorites.map((fav) => (
                            <Col xs={12} key={fav.id}>
                                <Card className="shadow-sm border-0">
                                    <Row className="g-0 align-items-center">
                                        <Col xs={3}>
                                            <Card.Img src={fav.image} style={{ height: '80px', objectFit: 'cover' }} />
                                        </Col>
                                        <Col xs={6} className="px-3">
                                            <Card.Title className="mb-0">{fav.title}</Card.Title>
                                        </Col>
                                        <Col xs={3} className="text-end pe-3">
                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                onClick={() => handleRemoveClick(fav)}
                                            >
                                                Retirer
                                            </Button>
                                        </Col>
                                    </Row>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Col>
            </Row>

            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Retirer des favoris</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Voulez-vous retirer <b>{selectedFav?.title}</b> de vos favoris ?
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>Annuler</Button>
                    <Button variant="danger" onClick={handleConfirmRemove}>Retirer</Button>
                </Modal.Footer>
            </Modal>
        </section>
    )
}

export default ProfilePage
