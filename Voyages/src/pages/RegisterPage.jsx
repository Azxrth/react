import { useState } from "react"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Container, Row, Col, Form, Button, Alert, Card } from "react-bootstrap"
import { Link } from "react-router-dom"

const schema = yup.object({
    firstName: yup.string().trim().required("Le prénom est requis"),
    lastName: yup.string().trim().required("Le nom est requis"),
    username: yup
        .string()
        .trim()
        .required("Le nom d'utilisateur est requis")
        .min(4, "Minimum 4 caractères"),
    email: yup
        .string()
        .trim()
        .required("L'adresse e-mail est requise")
        .email("Adresse e-mail invalide"),
    gender: yup
        .string()
        .nullable()
        .optional()
        .transform((v) => (v === "" ? null : v)),
    avatar: yup
        .string()
        .nullable()
        .optional()
        .transform((v) => (!v || v.trim() === "" ? undefined : v.trim()))
        .url("Doit être une URL valide (ex : https://...)"),
    password: yup
        .string()
        .required("Le mot de passe est requis")
        .min(8, "Minimum 8 caractères")
        .matches(/[a-z]/, "Doit contenir au moins une lettre minuscule")
        .matches(/[A-Z]/, "Doit contenir au moins une lettre majuscule")
        .matches(/[0-9]/, "Doit contenir au moins un chiffre")
        .matches(/[^a-zA-Z0-9]/, "Doit contenir au moins un caractère spécial"),
})

function RegisterPage() {
    const [submitted, setSubmitted] = useState(false)

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
    } = useForm({ resolver: yupResolver(schema) })

    const passwordValue = watch("password", "")

    const passwordRules = [
        { label: "8 caractères minimum", test: (v) => v.length >= 8 },
        { label: "1 lettre minuscule", test: (v) => /[a-z]/.test(v) },
        { label: "1 lettre majuscule", test: (v) => /[A-Z]/.test(v) },
        { label: "1 chiffre", test: (v) => /[0-9]/.test(v) },
        { label: "1 caractère spécial", test: (v) => /[^a-zA-Z0-9]/.test(v) },
    ]

    const onSubmit = (data) => {
        console.log("Inscription :", data)
        setSubmitted(true)
        reset()
    }

    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={8} lg={7}>
                    <h1 className="fw-bold mb-1">Créer un compte</h1>
                    <p className="text-muted mb-4">
                        Rejoignez Voyages pour sauvegarder vos destinations préférées.
                    </p>

                    {submitted && (
                        <Alert
                            variant="success"
                            onClose={() => setSubmitted(false)}
                            dismissible
                            className="rounded-3"
                        >
                            <strong>Compte créé !</strong> Vous pouvez maintenant vous connecter.
                        </Alert>
                    )}

                    <Card className="border-0 shadow-sm rounded-4 p-4">
                        <Form onSubmit={handleSubmit(onSubmit)} noValidate>
                            <Row className="g-3">

                                {/* Prénom / Nom */}
                                <Col sm={6}>
                                    <Form.Group>
                                        <Form.Label className="fw-semibold">Prénom</Form.Label>
                                        <Form.Control
                                            {...register("firstName")}
                                            placeholder="Jean"
                                            isInvalid={!!errors.firstName}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            {errors.firstName?.message}
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col sm={6}>
                                    <Form.Group>
                                        <Form.Label className="fw-semibold">Nom</Form.Label>
                                        <Form.Control
                                            {...register("lastName")}
                                            placeholder="Dupont"
                                            isInvalid={!!errors.lastName}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            {errors.lastName?.message}
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>

                                {/* Username / Email */}
                                <Col sm={6}>
                                    <Form.Group>
                                        <Form.Label className="fw-semibold">
                                            Nom d'utilisateur
                                        </Form.Label>
                                        <Form.Control
                                            {...register("username")}
                                            placeholder="jean_dupont"
                                            isInvalid={!!errors.username}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            {errors.username?.message}
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col sm={6}>
                                    <Form.Group>
                                        <Form.Label className="fw-semibold">
                                            Adresse e-mail
                                        </Form.Label>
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

                                {/* Genre / Avatar */}
                                <Col sm={6}>
                                    <Form.Group>
                                        <Form.Label className="fw-semibold">
                                            Genre{" "}
                                            <span className="text-muted fw-normal">(optionnel)</span>
                                        </Form.Label>
                                        <Form.Select
                                            {...register("gender")}
                                            isInvalid={!!errors.gender}
                                        >
                                            <option value="">Non précisé</option>
                                            <option value="homme">Homme</option>
                                            <option value="femme">Femme</option>
                                            <option value="autre">Autre</option>
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            {errors.gender?.message}
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col sm={6}>
                                    <Form.Group>
                                        <Form.Label className="fw-semibold">
                                            Avatar{" "}
                                            <span className="text-muted fw-normal">(URL, optionnel)</span>
                                        </Form.Label>
                                        <Form.Control
                                            {...register("avatar")}
                                            placeholder="https://exemple.com/photo.jpg"
                                            isInvalid={!!errors.avatar}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            {errors.avatar?.message}
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>

                                {/* Mot de passe */}
                                <Col xs={12}>
                                    <Form.Group>
                                        <Form.Label className="fw-semibold">
                                            Mot de passe
                                        </Form.Label>
                                        <Form.Control
                                            type="password"
                                            {...register("password")}
                                            placeholder="••••••••"
                                            isInvalid={!!errors.password}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            {errors.password?.message}
                                        </Form.Control.Feedback>
                                    </Form.Group>

                                    {/* Indicateur des règles */}
                                    {passwordValue && (
                                        <div className="mt-2 d-flex flex-wrap gap-1">
                                            {passwordRules.map((rule) => (
                                                <span
                                                    key={rule.label}
                                                    className={`badge ${rule.test(passwordValue) ? "bg-success" : "bg-secondary"}`}
                                                    style={{ fontSize: "0.7rem" }}
                                                >
                                                    {rule.test(passwordValue) ? "✓" : "✗"}{" "}
                                                    {rule.label}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </Col>

                                <Col xs={12} className="mt-2">
                                    <Button
                                        type="submit"
                                        variant="primary"
                                        size="lg"
                                        className="w-100"
                                    >
                                        Créer mon compte
                                    </Button>
                                </Col>
                            </Row>
                        </Form>
                    </Card>

                    <p className="text-center text-muted mt-4">
                        Déjà un compte ?{" "}
                        <Link to="/login" className="text-primary text-decoration-none fw-semibold">
                            Se connecter
                        </Link>
                    </p>
                </Col>
            </Row>
        </Container>
    )
}

export default RegisterPage
