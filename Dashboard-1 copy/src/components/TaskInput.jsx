import { Form } from 'react-bootstrap'
import ErrorMessage from './ErrorMessage'

export default function TaskInput({ label, name, value, onChange, error, placeholder }) {
    return (
        <Form.Group className='mb-3' controlId={name}>
            <Form.Label>{label}</Form.Label>
            <Form.Control
                type="text"
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
            />
            <ErrorMessage message={error} />
        </Form.Group>
    )
}
