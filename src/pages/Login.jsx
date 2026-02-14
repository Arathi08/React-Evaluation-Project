import { useState } from "react";
import { Col, Container, InputGroup, Row, Form, Button } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify";
import { userLogin } from "../redux/userSlice";

function Login(){

     const dispatch = useDispatch();
    const [validated, setValidated] = useState(false);

    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });
    const navigate = useNavigate();
    const { users } = useSelector((state) => (state.userState))

    const handleSubmit = (event) => {
        const form = event.currentTarget;
        event.preventDefault();


        if (form.checkValidity() === false) {

            event.stopPropagation();
            setValidated(true);
            return;

        }

        const user = users.find((u) => u.email === loginData.email);

        if (!user) {
            toast.error('User not found');
            return;
        }
        if (user.password !== loginData.password) {
            toast.error('Invalid credentials');
            return;

        }
        dispatch(userLogin(user))
        toast.success('Logged Successfully');
        navigate('/')
    };

    const handleLoginData = (event) => {
        // console.log(event.target.name);
        // console.log(event.target.value);

        setLoginData({ ...loginData, [event.target.name]: event.target.value });
    }
    console.log("logindata------>", loginData);
    return(
        <>
            <Container>
                <Row className="justify-content-center">
                    <Col md={4} className="pt-4">

                        <Row>
                            <h1>Login</h1>
                        </Row>

                        <Form noValidate validated={validated} onSubmit={handleSubmit}>
                            <Row className="mb-3">


                                <Form.Group as={Col} controlId="validationCustomUsername">
                                    <Form.Label>Email</Form.Label>
                                    <InputGroup hasValidation>
                                        <InputGroup.Text id="inputGroupPrepend">@</InputGroup.Text>
                                        <Form.Control
                                            type="email"
                                            placeholder="email"
                                            aria-describedby="inputGroupPrepend"
                                            required
                                            name="email"
                                            onKeyUp={(event) => handleLoginData(event)}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please enter a email.
                                        </Form.Control.Feedback>
                                        <Form.Control.Feedback>
                                            Email Looks Good
                                        </Form.Control.Feedback>
                                    </InputGroup>
                                </Form.Group>

                            </Row>
                            <Row>
                                <Form.Group as={Col} controlId="validationCustom01">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        required
                                        type="password"
                                        placeholder="Password"
                                        name="password"
                                        onKeyUp={(event) => handleLoginData(event)}


                                    />
                                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                                    <Form.Control.Feedback type="invalid">
                                        Please enter password.
                                    </Form.Control.Feedback>
                                </Form.Group>
                                <div className="d-grid pt-4" >
                                    <Button type="submit">Login</Button>
                                </div>
                            </Row>

                            <Row>
                                <Col className="text-center mt-4">
                                    If you don't have an account,   <Link to={'/register'}>Register Now</Link>
                                </Col>
                            </Row>





                        </Form>

                    </Col>
                </Row>
            </Container>

        </>
    )
}
export default Login