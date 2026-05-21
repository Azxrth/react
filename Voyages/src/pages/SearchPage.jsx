import { useState } from "react"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Container, Form, Row, Col, Card, Button, Alert } from "react-bootstrap"
import { Link } from "react-router-dom"
import { destinations } from "../data/destinations"
import { REGIONS, regionToSlug } from "../utils/regionUtils"

const schema = yup.object({
    keyword: yup.string().test(
        "keyword-validation",
        "Le mot-clé doit contenir au moins 2 caractères",
        function (val) {
            const region = this.parent?.region
            const trimmed = val?.trim() ?? ""
            if (!trimmed && !region) {
                return this.createError({
                    message: "Veuillez renseigner au moins un critère de recherche",
                })
            }
            if (trimmed && trimmed.length < 2) {
                return this.createError({
                    message: "Le mot-clé doit contenir au moins 2 caractères",
                })
            }
            return true
        }
    ),
    region: yup.string(),
})

function SearchPage() {
    const [results, setResults] = useState(null)
    const [appliedParams, setAppliedParams] = useState(null)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: { keyword: "", region: "" },
    })

    const onSubmit = (data) => {
        const kw = data.keyword?.trim().toLowerCase() ?? ""
        const region = data.region ?? ""

        const filtered = destinations.filter((d) => {
            const matchesKeyword =
                !kw ||
                d.name.toLowerCase().includes(kw) ||
                d.capital.toLowerCase().includes(kw) ||
                d.description.toLowerCase().includes(kw) ||
                d.climate?.toLowerCase().includes(kw) ||
                d.keywords?.some((k) => k.toLowerCase().includes(kw)) ||
                d.categories?.some((c) => c.toLowerCase().includes(kw))

            const matchesRegion = !region || d.region === region

            return matchesKeyword && matchesRegion
        })

        setResults(filtered)
        setAppliedParams(data)
    }

    return (
        <Container className="py-5">
            <h1 className="fw-bold mb-4">Rechercher une destination</h1>

            <Form onSubmit={handleSubmit(onSubmit)} noValidate className="mb-5">
                <Row className="g-3 align-items-end">
                    <Col md={6}>
                        <Form.Label className="fw-semibold">Mot-clé</Form.Label>
                        <Form.Control
                            {...register("keyword")}
                            placeholder="Nom, capitale, catégorie, mots-clés…"
                            isInvalid={!!errors.keyword}
                            size="lg"
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.keyword?.message}
                        </Form.Control.Feedback>
                    </Col>
                    <Col md={4}>
                        <Form.Label className="fw-semibold">Région</Form.Label>
                        <Form.Select {...register("region")} size="lg">
                            <option value="">Toutes les régions</option>
                            {REGIONS.map((r) => (
                                <option key={r} value={r}>
                                    {r}
                                </option>
                            ))}
                        </Form.Select>
                    </Col>
                    <Col md={2}>
                        <Button type="submit" variant="primary" size="lg" className="w-100">
                            Rechercher
                        </Button>
                    </Col>
                </Row>
            </Form>

            {results !== null && (
                <>
                    <p className="text-muted mb-4">
                        <strong>{results.length}</strong> résultat(s) trouvé(s)
                        {appliedParams?.keyword?.trim() && (
                            <> pour « {appliedParams.keyword.trim()} »</>
                        )}
                        {appliedParams?.region && <> en {appliedParams.region}</>}
                    </p>

                    {results.length === 0 ? (
                        <Alert variant="info" className="text-center">
                            Aucune destination ne correspond à votre recherche.
                        </Alert>
                    ) : (
                        <Row xs={1} md={2} lg={3} className="g-4">
                            {results.map((dest) => (
                                <Col key={dest.id}>
                                    <Card className="h-100 shadow-sm border-0 rounded-4 overflow-hidden">
                                        <Card.Img
                                            variant="top"
                                            src={dest.image}
                                            alt={dest.name}
                                            style={{ height: "180px", objectFit: "cover" }}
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
                                                {dest.capital}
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
                                            <Button
                                                as={Link}
                                                to={`/destinations/${dest.slug}`}
                                                variant="primary"
                                                className="mt-auto"
                                            >
                                                Découvrir
                                            </Button>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    )}
                </>
            )}
        </Container>
    )
}

export default SearchPage
