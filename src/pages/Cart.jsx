
import { Button, Col, Container, Image, Modal, Row, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import "./Cart.css"
import { useState } from "react";
import { removeCartItems } from "../redux/cartSlice";
import { toast } from "react-toastify";
import { MdDelete } from "react-icons/md";


function Cart() {

    const dispatch = useDispatch();
    const { cartItems } = useSelector((state) => state.cartState);
    const [show, setShow] = useState(false);
    const [removeItems, setRemoveItems] = useState(null);

    const handleClose = () => setShow(false);
    const handleShow = (cartItem) => {
        setShow(true);
        setRemoveItems(cartItem);
    }

    const handleRemoveCartItems = () => {
        dispatch(removeCartItems(removeItems));
        toast.success('Item removed successfully');
        setRemoveItems(null);
        setShow(false);
    }
    const totalPrice = cartItems.reduce((total, item) => {
        total = total + (item.quantity * item.price);
        return total;

    }, 0);

    console.log("total-->", totalPrice);








    return (

        <Container>
            <Row>
                <Col>
                    <h3>Cart Items</h3>
                </Col>
                <Row>
                    <Col>
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Product Photo </th>
                                    <th>Product Name</th>
                                    <th>Product Price</th>
                                    <th>Quantity</th>
                                    <th>Remove</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartItems.map((cartItem, index) => (

                                    <tr key={index}>
                                        <td>
                                            {index + 1}
                                        </td>
                                        <td>
                                            <Image className="cart-image" src={cartItem.image} />
                                        </td>
                                        <td>
                                            {cartItem.title}
                                        </td>
                                        <td>
                                            {cartItem.price}
                                        </td>
                                        <td>
                                            {cartItem.quantity}
                                        </td>
                                        <td>
                                            <MdDelete onClick={()=>handleShow(cartItem)} />
                                        </td>
                                    </tr>
                                ))}

                                <tr>
                                    <td colSpan={6}>
                                        <h1 className="text-end">Total price:{totalPrice}</h1>

                                    </td>
                                </tr>

                            </tbody>
                        </Table>
                    </Col>
                </Row>



            </Row>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Modal heading</Modal.Title>
                </Modal.Header>
                <Modal.Body>Woohoo, you are reading this text in a modal!</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleRemoveCartItems}>
                        Remove
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    )
}
export default Cart;