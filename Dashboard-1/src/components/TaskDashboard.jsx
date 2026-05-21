import { useState } from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import TaskForm from './TaskForm'
import TaskList from './TaskList'

export default function TaskDashboard() {

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: '',
        done: false,
    })

    const [errors, setErrors] = useState({})

    const [tasks, setTasks] = useState([
        { id: 1, title: 'Faire les courses', description: 'Acheter du pain et du lait', priority: 'low', done: false },
        { id: 2, title: 'Réunion équipe', description: 'Préparer le compte-rendu', priority: 'high', done: true },
    ])

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value })
    }

    const validate = () => {
        const formErrors = {}
        if (!formData.title.trim()) formErrors.title = 'Le titre est obligatoire'
        if (!formData.description.trim()) formErrors.description = 'La description est obligatoire'
        return formErrors
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const checkErrors = validate()
        if (Object.keys(checkErrors).length > 0) {
            setErrors(checkErrors)
            return
        }
        setErrors({})
        alert('Données du form : Titre : ' + formData.title + ', Description : ' + formData.description + ', Priorité : ' + formData.priority + ', Etat : ' + formData.done)
        setTasks([...tasks, { id: Date.now(), ...formData }])
        setFormData({ title: '', description: '', priority: '', done: false })
    }

    const total = tasks.length
    const terminées = tasks.filter(t => t.done).length
    const enCours = tasks.filter(t => !t.done).length

    return (
        <>
            <div className='mb-4'>
                <h1 className='mb-1'>Dashboard</h1>
                <p className='text-muted mb-0'>Tâches</p>
            </div>

            {/* Stats */}
            <Row className='g-4 mb-4'>
                <Col md={4}>
                    <Card className='shadow-sm border-0'>
                        <Card.Body>
                            <h2 className='h5'>Total</h2>
                            <p className='fs-2 fw-bold mb-0'>{total}</p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className='shadow-sm border-0'>
                        <Card.Body>
                            <h2 className='h5'>Terminées</h2>
                            <p className='fs-2 fw-bold mb-0 text-success'>{terminées}</p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className='shadow-sm border-0'>
                        <Card.Body>
                            <h2 className='h5'>En cours</h2>
                            <p className='fs-2 fw-bold mb-0 text-primary'>{enCours}</p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className='g-4 mb-4'>
                <Col lg={4}>
                    <TaskForm
                        formData={formData}
                        errors={errors}
                        onChange={handleChange}
                        onSubmit={handleSubmit}
                    />
                </Col>
                <Col lg={8}>
                    <TaskList tasks={tasks} />
                </Col>
            </Row>
        </>
    )
}
