import { Button, Card, Col, Container, Row } from "react-bootstrap";
import HomeCarousel from "../components/HomeCarousel";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

function Home({products:{products=[]}}){
    

    const dispatch = useDispatch();
     const handleAddToCart = (products)=>{
        dispatch(addToCart(products));

    }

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
        <HomeCarousel/>
        <Container>
            <Row>
                {products.map((product,index)=>(
                    <Col md={6} lg={4} xl={3} xxl={2} className="mt-4" key={index}>
                            <Card >
                                <Link to={`/products/${product.id}`}>
                                    <Card.Img variant="top" src={product?.images ?? ''} />
                                </Link>
                                <Card.Body>
                                    <Card.Title>{truncateText(product?.title ?? '', 10)}</Card.Title>
                                    <Card.Text>{truncateText(product?.description ?? '', 15)}</Card.Text>
                                    <Button variant="primary " onClick={()=>handleAddToCart(product)}>Add to cart</Button>
                                </Card.Body>
                            </Card>
                        </Col>
                ))}
            </Row>
        </Container>
         <Footer />
        </>
    )
}
export default Home;