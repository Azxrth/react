import { Card } from 'react-bootstrap'

export default function TaskCard({ task }) {
    return (
        <Card className='mb-2 border'>
            <Card.Body className='py-2'>
                <div className='d-flex justify-content-between align-items-center'>
                    <strong className={task.done ? 'text-decoration-line-through text-muted' : ''}>
                        {task.title}
                    </strong>
                    <span className={`badge bg-${task.done ? 'success' : 'primary'}`}>
                        {task.done ? 'Terminée' : 'En cours'}
                    </span>
                </div>
                {task.description && (
                    <p className='text-muted small mb-0 mt-1'>{task.description}</p>
                )}
            </Card.Body>
        </Card>
    )
}
