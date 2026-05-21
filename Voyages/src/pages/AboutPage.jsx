import { Container, Row, Col, Card } from "react-bootstrap"

function AboutPage() {
    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={8} className="text-center mb-5">
                    <h1 className="fw-bold display-5 mb-3">À propos de Voyages</h1>
                    <p className="lead text-muted">
                        Nous vous aidons à découvrir les plus belles destinations du monde,
                        des temples japonais aux fjords islandais en passant par les déserts marocains.
                    </p>
                </Col>
            </Row>
            <Row xs={1} md={3} className="g-4 text-center">
                <Col>
                    <Card className="border-0 shadow-sm rounded-4 p-4 h-100">
                        <h5 className="fw-bold">Destinations variées</h5>
                        <p className="text-muted">
                            Une sélection de destinations sur tous les continents pour tous les types de voyageurs.
                        </p>
                    </Card>
                </Col>
                <Col>
                    <Card className="border-0 shadow-sm rounded-4 p-4 h-100">
                        <h5 className="fw-bold">Informations fiables</h5>
                        <p className="text-muted">
                            Des descriptions détaillées pour préparer votre voyage en toute sérénité.
                        </p>
                    </Card>
                </Col>
                <Col>
                    <Card className="border-0 shadow-sm rounded-4 p-4 h-100">
                        <h5 className="fw-bold">Inspirez-vous</h5>
                        <p className="text-muted">
                            Laissez-vous inspirer et planifiez votre prochaine aventure dès aujourd'hui.
                        </p>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default AboutPage
