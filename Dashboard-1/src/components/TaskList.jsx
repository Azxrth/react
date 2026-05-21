import { Card } from 'react-bootstrap'
import TaskCard from './TaskCard'

export default function TaskList({ tasks }) {
    return (
        <Card className='shadow-sm border-0'>
            <Card.Body>
                <h2 className='h5 mb-3'>Liste des tâches</h2>
                {tasks.map(task => (
                    <TaskCard key={task.id} task={task} />
                ))}
            </Card.Body>
        </Card>
    )
}
