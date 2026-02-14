import "./Footer.css"
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";


function Footer() {
  return (
    <footer className="footer-bg text-light py-4 mt-5">
      <Container className="m-5">
        <Row className="align-items-center m-5">
          
          
          <Col md={4} className="mb-3 mb-md-0">
            <h5>Shopping Site</h5>
            <p>
              Your one-stop shop for amazing products. Quality guaranteed, fast delivery.
            </p>
          </Col>

         
          <Col md={4} className="mb-3 mb-md-0">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/product" className="text-light text-decoration-none">Products</a></li>
              <li><a href="/about" className="text-light text-decoration-none">About</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </Col>

          
          <Col md={4} className="text-md-end">
            <h5>Follow Us</h5>
            <a href="#" className="text-light me-3"><FaFacebook size={20} /></a>
            <a href="#" className="text-light me-3"><FaTwitter size={20} /></a>
            <a href="#" className="text-light me-3"><FaInstagram size={20} /></a>
            <a href="#" className="text-light"><FaLinkedin size={20} /></a>
          </Col>

        </Row>

        <hr className="bg-light" />

        <Row>
          <Col className="text-center">
            <p className="mb-0">&copy; {new Date().getFullYear()} E-com Store. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;