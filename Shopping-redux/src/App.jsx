import { useState } from 'react'
import { Container, Row, Col, Form, ListGroup } from 'react-bootstrap'

// EXERCICES :
// Permettre la suppression d'un produit de la liste
// Permettre le changement du statut bought (acheté / non acheté)
// Rajouter un action setFilter permettant de filtrer les produit
    // mettre des boutons pour afficher uniqument les produit acheté ou non acheté ou tous !

// useSelector permet de lire le state redux
// useDispatch permet d'envoyer nos actions
import { useSelector, useDispatch } from 'react-redux'

// on importe nos actions du slice
import { addItem, deleteItem, toggleItemStatus } from './features/shoppingSlice'


export default function App() {

    // state local pour le formulaire :
    const [productName, setProductName] = useState('');

    // On récupère les items du state global
    const items = useSelector((state) => state.shopping.items)
    console.log(items)
    const dispatch = useDispatch();

    // let filteredItems = items;

    const handleSubmit = (e) => {
        e.preventDefault()

        const product = productName.trim()

        if(!product) return

        dispatch(addItem({
            id: Date.now(),
            name: product,
            bought: false,
        }))

        setProductName('')
    }

    return (

        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={6}>
                    <h1>Liste d'achat</h1>
                    <Form className="border p-3" onSubmit={handleSubmit}>
                        <Form.Group className='mb-3' controlId="product">
                            <Form.Label>Produit</Form.Label>
                            <Form.Control
                                type="text"
                                name="product"
                                value={productName}
                                placeholder="Ex: pain"
                                onChange={(e) => setProductName(e.target.value)}
                            />
                        </Form.Group>
                        <button className="btn btn-outline-primary" type="submit">Ajouter</button>
                    </Form>
                    <hr />
                    <ListGroup as="ul">
                            <ListGroup.Item as="li" active>
                                Liste des produits 
                            </ListGroup.Item>
                    {items.map((item) => (                        
                            <ListGroup.Item as="li" key={item.id} className="d-flex justify-content-between">
                                <span>{item.name}</span>
                                <span>{item.bought ? 'acheté' : 'non acheté'}</span>
                            </ListGroup.Item>                            
                        ))}
                        </ListGroup>
                </Col>
            </Row>
        </Container>


    )





}
