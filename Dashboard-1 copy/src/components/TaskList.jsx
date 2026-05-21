import { Card } from 'react-bootstrap'
import TaskCard from './TaskCard'

export default function TaskList({ tasks, onDelete }) {
    return (
        <Card className='shadow-sm border-0'>
            <Card.Body>
                <h2 className='h5 mb-3'>Liste des tâches</h2>
                {tasks.length === 0 && (
                    <p className='text-muted text-center py-3'>Aucune tâche pour le moment.</p>
                )}
                {tasks.map(task => (
                    <TaskCard key={task.id} task={task} onDelete={onDelete} />
                ))}
            </Card.Body>
        </Card>
    )
}
