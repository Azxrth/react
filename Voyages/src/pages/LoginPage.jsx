import { useState } from "react"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Container, Row, Col, Form, Button, Alert, Card } from "react-bootstrap"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"

const schema = yup.object({
    username: yup.string().trim().required("Le nom d'utilisateur est requis"),
    password: yup.string().required("Le mot de passe est requis"),
})

function LoginPage() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [errorMsg, setErrorMsg] = useState("")
    const [loading, setLoading] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({ resolver: yupResolver(schema) })

    const onSubmit = async (data) => {
        setLoading(true)
        setErrorMsg("")
        // Simulation d'un délai réseau
        await new Promise((r) => setTimeout(r, 700))
        try {
            login(data.username, data.password)
            navigate("/profile")
        } catch (err) {
            setErrorMsg(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col sm={10} md={7} lg={5}>
                    <div className="text-center mb-4">
                        <div className="fs-1 mb-2">✈</div>
                        <h1 className="fw-bold mb-1">Bon retour !</h1>
                        <p className="text-muted">Connectez-vous pour accéder à votre compte.</p>
                    </div>

                    {/* Hint for demo */}
                    <Alert variant="info" className="small rounded-3 mb-3">
                        <strong>Comptes de démo :</strong>
                        <br />
                        jean_dupont / Admin123! &nbsp;·&nbsp; marie_martin / Secure1@
                    </Alert>

                    <Card className="border-0 shadow-sm rounded-4 p-4">
                        {errorMsg && (
                            <Alert
                                variant="danger"
                                onClose={() => setErrorMsg("")}
                                dismissible
                                className="rounded-3"
                            >
                                {errorMsg}
                            </Alert>
                        )}

                        <Form onSubmit={handleSubmit(onSubmit)} noValidate>
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-semibold">
                                    Nom d'utilisateur
                                </Form.Label>
                                <Form.Control
                                    {...register("username")}
                                    placeholder="jean_dupont"
                                    isInvalid={!!errors.username}
                                    size="lg"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.username?.message}
                                </Form.Control.Feedback>
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <div className="d-flex justify-content-between align-items-center mb-1">
                                    <Form.Label className="fw-semibold mb-0">
                                        Mot de passe
                                    </Form.Label>
                                    <span className="text-primary small" style={{ cursor: "pointer" }}>
                                        Mot de passe oublié ?
                                    </span>
                                </div>
                                <Form.Control
                                    type="password"
                                    {...register("password")}
                                    placeholder="••••••••"
                                    isInvalid={!!errors.password}
                                    size="lg"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.password?.message}
                                </Form.Control.Feedback>
                            </Form.Group>

                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                className="w-100"
                                disabled={loading}
                            >
                                {loading ? "Connexion…" : "Se connecter"}
                            </Button>
                        </Form>
                    </Card>

                    <p className="text-center text-muted mt-4">
                        Pas encore de compte ?{" "}
                        <Link
                            to="/register"
                            className="text-primary text-decoration-none fw-semibold"
                        >
                            S'inscrire gratuitement
                        </Link>
                    </p>
                </Col>
            </Row>
        </Container>
    )
}

export default LoginPage
