import { Card, Form, Button } from 'react-bootstrap'
import TaskInput from './TaskInput'
import TaskTextarea from './TaskTextarea'
import TaskSelect from './TaskSelect'
import TaskCheckbox from './TaskCheckbox'

const priorityOptions = [
    { value: 'low', label: 'Basse' },
    { value: 'medium', label: 'Moyenne' },
    { value: 'high', label: 'Haute' },
]

export default function TaskForm({ formData, errors, onChange, onSubmit }) {
    return (
        <Card className='shadow-sm border-0'>
            <Card.Body>
                <Card.Title className='mb-4'>Nouvelle tâche</Card.Title>
                <Form onSubmit={onSubmit}>
                    <TaskInput
                        label="Titre"
                        name="title"
                        value={formData.title}
                        onChange={onChange}
                        error={errors.title}
                        placeholder="Saisir un titre"
                    />
                    <TaskTextarea
                        label="Description"
                        name="description"
                        value={formData.description}
                        onChange={onChange}
                        error={errors.description}
                        placeholder="Saisir une description"
                    />
                    <TaskSelect
                        label="Priorité"
                        name="priority"
                        value={formData.priority}
                        onChange={onChange}
                        options={priorityOptions}
                    />
                    <TaskCheckbox
                        label="Terminée"
                        name="done"
                        checked={formData.done}
                        onChange={onChange}
                    />
                    <div className="mb-3">
                        <Button type="submit" variant="outline-dark">
                            Ajouter une tâche
                        </Button>
                    </div>
                </Form>
            </Card.Body>
        </Card>
    )
}
