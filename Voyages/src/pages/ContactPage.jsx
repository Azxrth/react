import { useState } from "react"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Container, Row, Col, Form, Button, Alert, Card } from "react-bootstrap"

const schema = yup.object({
    name: yup.string().trim().required("Le nom est requis").min(2, "Minimum 2 caractères"),
    email: yup
        .string()
        .trim()
        .required("L'adresse e-mail est requise")
        .email("Adresse e-mail invalide"),
    subject: yup.string().trim().required("Le sujet est requis").min(5, "Minimum 5 caractères"),
    message: yup
        .string()
        .trim()
        .required("Le message est requis")
        .min(10, "Minimum 10 caractères"),
})

function ContactPage() {
    const [sent, setSent] = useState(false)
    const [sending, setSending] = useState(false)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({ resolver: yupResolver(schema) })

    const onSubmit = (data) => {
        setSending(true)
        setTimeout(() => {
            console.log("Message envoyé :", data)
            setSending(false)
            setSent(true)
            reset()
        }, 1500)
    }

    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={8} lg={7}>
                    <h1 className="fw-bold mb-2">Contactez-nous</h1>
                    <p className="text-muted mb-5">
                        Une question, une suggestion ou besoin d'aide pour organiser votre voyage ?
                        Notre équipe est là pour vous accompagner dans chaque étape de votre aventure.
                        Nous vous répondons sous 24 h.
                    </p>

                    <Row className="g-3 mb-5 text-center">
                        <Col sm={4}>
                            <Card className="border-0 bg-light rounded-4 p-3 h-100">
                                <div className="fs-2 mb-2">✉️</div>
                                <div className="fw-semibold small">E-mail</div>
                                <div className="text-muted small">contact@voyages.fr</div>
                            </Card>
                        </Col>
                        <Col sm={4}>
                            <Card className="border-0 bg-light rounded-4 p-3 h-100">
                                <div className="fs-2 mb-2">📞</div>
                                <div className="fw-semibold small">Téléphone</div>
                                <div className="text-muted small">+33 1 23 45 67 89</div>
                            </Card>
                        </Col>
                        <Col sm={4}>
                            <Card className="border-0 bg-light rounded-4 p-3 h-100">
                                <div className="fs-2 mb-2">🕐</div>
                                <div className="fw-semibold small">Horaires</div>
                                <div className="text-muted small">Lun–Ven 9h–18h</div>
                            </Card>
                        </Col>
                    </Row>

                    {sent && (
                        <Alert
                            variant="success"
                            onClose={() => setSent(false)}
                            dismissible
                            className="rounded-3"
                        >
                            <strong>Message envoyé !</strong> Nous vous répondrons dans les plus
                            brefs délais.
                        </Alert>
                    )}

                    <Form onSubmit={handleSubmit(onSubmit)} noValidate>
                        <Row className="g-3">
                            <Col sm={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Nom complet</Form.Label>
                                    <Form.Control
                                        {...register("name")}
                                        placeholder="Jean Dupont"
                                        isInvalid={!!errors.name}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.name?.message}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col sm={6}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Adresse e-mail</Form.Label>
                                    <Form.Control
                                        type="email"
                                        {...register("email")}
                                        placeholder="jean@exemple.com"
                                        isInvalid={!!errors.email}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.email?.message}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col xs={12}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Sujet</Form.Label>
                                    <Form.Control
                                        {...register("subject")}
                                        placeholder="Objet de votre message"
                                        isInvalid={!!errors.subject}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.subject?.message}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col xs={12}>
                                <Form.Group>
                                    <Form.Label className="fw-semibold">Message</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={6}
                                        {...register("message")}
                                        placeholder="Décrivez votre demande en détail..."
                                        isInvalid={!!errors.message}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {errors.message?.message}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                        </Row>

                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            className="w-100 mt-4"
                            disabled={sending}
                        >
                            {sending ? "Envoi en cours…" : "Envoyer le message"}
                        </Button>
                    </Form>
                </Col>
            </Row>
        </Container>
    )
}

export default ContactPage
