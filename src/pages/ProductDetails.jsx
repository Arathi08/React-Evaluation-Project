import { Button, Col, Container, Image, ListGroup, Row } from "react-bootstrap";
import { useParams } from "react-router-dom";

function ProductDetails({ products: { products = [] } }) {

    const { id } = useParams();
    console.log("id", id);

    const product = products.find((p) => p.id === Number(id));
    console.log("product details", product);



    return (
        <>
            <Container>
                <Row className="pt-5">
                    <Col md={4}>

                        <Image className="w-100" src={product?.images ?? null} alt={product?.ProductDetails ?? ''} />


                    </Col>
                    <Col md={8}>

                        <ListGroup>
                            <ListGroup.Item>
                                <h3>{product?.title ?? ''} </h3>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <h4>₹ {product?.price ?? ''} MRP:3% OFF</h4>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <h6 className="text-primary"> Discount:{product?.discountPercentage ?? ''}%</h6>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <h6> {product?.description ?? ''}</h6>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <h6> Category:{product?.category ?? ''}</h6>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <h6 className="text-success"> {product?.availabilityStatus ?? ''}-{product?.minimumOrderQuantity ?? ''}</h6>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Button variant="primary">Add to cart</Button>
                            </ListGroup.Item>

                        </ListGroup>

                    </Col>


                </Row>
            </Container>

        </>
    )
}
export default ProductDetails;