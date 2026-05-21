import { Form } from 'react-bootstrap'
import ErrorMessage from './ErrorMessage'

export default function TaskTextarea({ label, name, value, onChange, error, placeholder, rows = 4 }) {
    return (
        <Form.Group className='mb-3' controlId={name}>
            <Form.Label>{label}</Form.Label>
            <Form.Control
                as="textarea"
                rows={rows}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
            />
            <ErrorMessage message={error} />
        </Form.Group>
    )
}
