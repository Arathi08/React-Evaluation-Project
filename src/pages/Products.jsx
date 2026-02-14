import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";


function Products({ products: { products = [] } }) {

    const { searchText } = useSelector((state) => (state.productState));

    const filteredProducts = (products || []).filter((pr) =>
        pr.title?.toLowerCase().includes((searchText || "").toLowerCase())
    );
    console.log("filtered products", filteredProducts);

    const truncateText = (str, length) => {
        if (str.length > length) {
            return str.substring(0, length) + '...'
        }
        else {
            return str;
        }

    }
    return (
        <>

            <Container>
                {filteredProducts.length > 0 ? (
                    <Row>
                        {filteredProducts.map((product, index) => (
                            <Col md={6} lg={4} xl={3} xxl={2} className="mt-4" key={index}>
                                <Card >
                                    <Link to={`/products/${product.id}`}>
                                        <Card.Img variant="top" src={product?.images ?? ''} />
                                    </Link>
                                    <Card.Body>
                                        <Card.Title>{truncateText(product?.title ?? '', 10)}</Card.Title>
                                        <Card.Text>{truncateText(product?.description ?? '', 15)}</Card.Text>
                                        <Button variant="primary">Add to cart</Button>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                ) : (
                    <Row>
                        <Col>
                            <h2 className="text-center">Searched products not matched!!!</h2>
                        </Col>
                    </Row>
                )}
            </Container>

        </>
    )
}
export default Products;