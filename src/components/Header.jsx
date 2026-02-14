import { Button, Container, Form, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { BsCartFill } from "react-icons/bs";
import { FaHouseUser } from "react-icons/fa";
import './Header.css'
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { searchText } from "../redux/productSlice";
import { userLogout } from "../redux/userSlice";

function Header() {


    
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { cartItems } = useSelector((state) => state.cartState);
    const { isAuthenticated } = useSelector((state) => state.userState);

    const handleLogout = () => {
        dispatch(userLogout());
    }

    const handleSearchbtn = () =>{
     navigate('/products')   


    }
    const handlesearchtext =(event)  =>{
        console.log("event.target.value-----------", event.target.value);
        
       dispatch(searchText(event.target.value));

    }



    
    return (
        <>
            <Navbar expand="lg" className="header-navbar">
                <Container fluid>
                    <Navbar.Brand href="#">
                        <img src="/images/logo/logo-icon1.png" className="header-logo" />
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="navbarScroll" />
                    <Navbar.Collapse id="navbarScroll">
                        <Nav className="me-auto my-2 my-lg-0"
                            style={{ maxHeight: '100px' }}
                            navbarScroll>
                            <Nav.Link as={ Link } to="/">Home</Nav.Link>
                            <Nav.Link as={ Link } to="/products">Products</Nav.Link>
                            <Nav.Link as={ Link } to="/about">About</Nav.Link>
                            <Nav.Link as={ Link } to="/contact">Contact</Nav.Link>
                        </Nav>
                        <Nav>
                           
                            <Nav.Link as= {Link} to="/cart"><BsCartFill />
                            <span>{cartItems.length}</span>
                            
                            </Nav.Link>

                            {isAuthenticated ?(

                            
                            <NavDropdown title={<FaHouseUser />} id="navbarScrollingDropdown">
                                <NavDropdown.Item href="/admin/list-products">Products list</NavDropdown.Item>
                                <NavDropdown.Item href="/admin/add-products">Add Products</NavDropdown.Item>
                                <NavDropdown.Item href="usersList">Users list</NavDropdown.Item>
                                <NavDropdown.Divider />
                                <NavDropdown.Item as= {Link} to ="/logout" onClick={handleLogout}>Log Out</NavDropdown.Item>
                            </NavDropdown>
                            ) : (


                            <Nav.Link as= {Link} to="/login">
                             <Button variant="outline-dark" >Login</Button>
                            </Nav.Link>
                            )}
                           
                        </Nav>
                        <Form className="d-flex">
                            <Form.Control
                                type="search"
                                placeholder="Search"
                                className="me-2 bg-transparent"
                                aria-label="Search"
                                onKeyUp={handlesearchtext}
                            />
                            <Button variant="outline-dark" onClick={handleSearchbtn} >Search</Button>
                        </Form>

                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    )
}
export default Header;