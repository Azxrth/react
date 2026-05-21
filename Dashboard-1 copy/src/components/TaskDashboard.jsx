import { useState, useEffect } from 'react'
import { Row, Col, Card, Spinner } from 'react-bootstrap'
import TaskForm from './TaskForm'
import TaskList from './TaskList'
import ErrorAlert from './ErrorAlert'
import { getTasks, createTask, deleteTask } from '../services/services'

export default function TaskDashboard() {

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: '',
        done: false,
    })

    const [errors, setErrors] = useState({})
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(true)
    const [apiError, setApiError] = useState(null)

    useEffect(() => {
        getTasks()
            .then(data => setTasks(data))
            .catch(err => setApiError(err.message))
            .finally(() => setLoading(false))
    }, [])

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

    const handleSubmit = async (e) => {
        e.preventDefault()
        const checkErrors = validate()
        if (Object.keys(checkErrors).length > 0) {
            setErrors(checkErrors)
            return
        }
        setErrors({})
        try {
            const newTask = await createTask(formData)
            setTasks([...tasks, newTask])
            setFormData({ title: '', description: '', priority: '', done: false })
        } catch (err) {
            setApiError(err.message)
        }
    }

    const handleDelete = async (id) => {
        try {
            await deleteTask(id)
            setTasks(tasks.filter(t => t.id !== id))
        } catch (err) {
            setApiError(err.message)
        }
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

            <ErrorAlert message={apiError} onClose={() => setApiError(null)} />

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
                    {loading ? (
                        <Card className='shadow-sm border-0'>
                            <Card.Body className='d-flex justify-content-center align-items-center py-5'>
                                <Spinner animation='border' variant='primary' role='status'>
                                    <span className='visually-hidden'>Chargement...</span>
                                </Spinner>
                                <span className='ms-3 text-muted'>Chargement des tâches...</span>
                            </Card.Body>
                        </Card>
                    ) : (
                        <TaskList tasks={tasks} onDelete={handleDelete} />
                    )}
                </Col>
            </Row>
        </>
    )
}
