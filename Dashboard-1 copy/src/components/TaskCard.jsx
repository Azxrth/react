import { Card, Button } from 'react-bootstrap'

export default function TaskCard({ task, onDelete }) {
    return (
        <Card className='mb-2 border'>
            <Card.Body className='py-2'>
                <div className='d-flex justify-content-between align-items-center'>
                    <strong className={task.done ? 'text-decoration-line-through text-muted' : ''}>
                        {task.title}
                    </strong>
                    <div className='d-flex align-items-center gap-2'>
                        <span className={`badge bg-${task.done ? 'success' : 'primary'}`}>
                            {task.done ? 'Terminée' : 'En cours'}
                        </span>
                        <Button
                            variant='outline-danger'
                            size='sm'
                            onClick={() => onDelete(task.id)}
                            title='Supprimer la tâche'
                        >
                            &times;
                        </Button>
                    </div>
                </div>
                {task.description && (
                    <p className='text-muted small mb-0 mt-1'>{task.description}</p>
                )}
            </Card.Body>
        </Card>
    )
}
