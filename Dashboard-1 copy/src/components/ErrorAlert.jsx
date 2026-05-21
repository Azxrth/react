import { Alert } from 'react-bootstrap'

export default function ErrorAlert({ message, onClose }) {
    if (!message) return null
    return (
        <Alert variant="danger" dismissible onClose={onClose} className='mb-4'>
            <Alert.Heading>Une erreur est survenue</Alert.Heading>
            <p className='mb-0'>{message}</p>
        </Alert>
    )
}
