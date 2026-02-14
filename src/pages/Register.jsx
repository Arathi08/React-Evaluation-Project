import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import * as formik from 'formik';
import * as yup from 'yup';
import { Container } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { userRegister } from '../redux/userSlice';


function Register() {

   
    const { Formik } = formik;
     const navigate = useNavigate();
     const dispatch = useDispatch(); 

    const schema = yup.object().shape({
        fullName: yup.string("full name should be a string").required("please enter full name").max(40, "shouldn't exceed 40 letters"),
        email: yup.string().required("please enter email").email("please enter valid email"),
        password: yup.string().required("please enter password").min(4, "password should contain minimum 4 characters"),

    });
   

    const handleRegister =(values)=>{
        // console.log("values------>",values);

        // const users = JSON.parse(localStorage.getItem('users')) || [];

        // console.log('usersss----->',users);

        values.id = Date.now();


        // users.push(values)
        // localStorage.setItem('users',JSON.stringify(users))

        dispatch(userRegister(values));

        toast.success('User Registered Successfully');
        navigate('/login');
        
    }
    

    return (
        <Container className='mt-4'>
            <Row className='justify-content-center'>
                <Col md={4}>
                    <Row>
                        <Col>

                            <h3>Register</h3>
                        </Col>
                    </Row>
                    <Row>
                        <Col>

                            <Formik
                                validationSchema={schema}
                                onSubmit={handleRegister}
                                initialValues={{
                                    fullName: '',
                                    email: '',
                                    password: '',


                                }}
                            >
                                {({ handleSubmit, handleChange, values, touched, errors }) => (
                                    <Form noValidate onSubmit={handleSubmit}>


                                        <Row>
                                            <Form.Group as={Col} controlId="validationCustom03">
                                                <Form.Label>Full name</Form.Label>
                                                <Form.Control
                                                    required
                                                    type="text"
                                                    placeholder="Full name"
                                                    name="fullName"
                                                    onChange={handleChange}
                                                    value={values.fullName}
                                                    isValid={touched.fullName && !errors.fullName}
                                                    isInvalid={!!errors.fullName}


                                                />
                                                
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.fullName}
                                                </Form.Control.Feedback>
                                            </Form.Group>

                                        </Row>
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
                                                        onChange={handleChange}
                                                        value={values.email}
                                                        isValid={touched.email && !errors.email}
                                                        isInvalid={!!errors.email}


                                                    />
                                                    <Form.Control.Feedback type="invalid">
                                                        {errors.email}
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
                                                    onChange={handleChange}
                                                    value={values.password}
                                                    isValid={touched.password && !errors.password}
                                                    isInvalid={!!errors.password}

                                                />
                                                <Form.Control.Feedback>Password look perfect!</Form.Control.Feedback>
                                                <Form.Control.Feedback type="invalid">
                                                   {errors.password}
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                            <div className="d-grid pt-4" >
                                                <Button type="submit">Register</Button>
                                            </div>
                                        </Row>

                                       





                                    </Form>
                                )}
                            </Formik>

                        </Col>
                    </Row>


                </Col>
            </Row>
        </Container>
    );
}

export default Register;