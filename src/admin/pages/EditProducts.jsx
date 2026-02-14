
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import * as formik from 'formik';
import * as yup from 'yup';
import { Container } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct, editProduct } from '../../redux/productSlice';
import { toast } from 'react-toastify';
import {  useNavigate, useParams } from 'react-router-dom';


function EditProduct() {
    const { Formik } = formik;
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {id} = useParams();
    const {products} = useSelector((state)=>state.productState);
    const product = products.find((pr)=> pr.id === Number(id));
 
    const schema = yup.object().shape({
        productName: yup.string("product name should be a string").required("please enter product name").max(40, "shouldn't exceed 40 letters"),
        productPrice: yup.number("Product price should be a number").required("please enter product price"),
        productDescription: yup.string("Product description should be a string").required("please enter product description"),
        productPhoto: yup.string("Product photo should be a string").required("please add product photo "),

    });

    const handleditProducts =  (values)=>{
        values.id = Number(id);
        dispatch(editProduct(values));
        toast.success("product updated succesfully");
        navigate("/admin/list-products")
        // console.log("values-------->",values);
        
    }

    return (
        <Container className='mt-4'>
            {product ? (<Row className='justify-content-center'>
                <Col md={4}>
                    <Row>
                        <Col>

                            <h3>Edit Products</h3>
                        </Col>
                    </Row>
                    <Row>
                        <Col>

                            <Formik
                                validationSchema={schema}
                                onSubmit={handleditProducts}
                                initialValues={{
                                    productName: product?.productName ?? '',
                                    productPrice: product?.productPrice ?? '',
                                    productDescription: product?.productDescription ?? '',
                                    productPhoto: product?.productPhoto ?? '',


                                }}
                            >
                                {({ handleSubmit, handleChange, values, touched, errors }) => (
                                    <Form noValidate onSubmit={handleSubmit}>


                                        <Row>
                                            <Form.Group as={Col} controlId="validationCustom03">
                                                <Form.Label>Product Name</Form.Label>
                                                <Form.Control
                                                    required
                                                    type="text"
                                                    placeholder="Enter product name"
                                                    name="productName"
                                                    onChange={handleChange}
                                                    value={values.productName}
                                                    isValid={touched.productName && !errors.productName}
                                                    isInvalid={!!errors.productName}


                                                />
                                                
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.productName}
                                                </Form.Control.Feedback>
                                            </Form.Group>

                                        </Row>
                                        <Row className="mb-3">


                                            <Form.Group as={Col} controlId="validationCustomUsername">
                                                <Form.Label>Product Price</Form.Label>
                                                <InputGroup hasValidation>
                                                    <InputGroup.Text id="inputGroupPrepend">₹</InputGroup.Text>
                                                    <Form.Control
                                                        type="number"
                                                        placeholder="Enter product price"
                                                        required
                                                        name="productPrice"
                                                        onChange={handleChange}
                                                        value={values.productPrice}
                                                        isValid={touched.productPrice && !errors.productPrice}
                                                        isInvalid={!!errors.productPrice}


                                                    />
                                                    <Form.Control.Feedback type="invalid">
                                                        {errors.productPrice}
                                                    </Form.Control.Feedback>
                                                   
                                                </InputGroup>
                                            </Form.Group>

                                        </Row>
                                        <Row>
                                            <Form.Group as={Col} controlId="validationCustom01">
                                                <Form.Label>Product Description</Form.Label>
                                                <Form.Control
                                                    
                                                    as = 'textarea'
                                                    rows={5}
                                                    placeholder="Enter description"
                                                    name="productDescription"
                                                    onChange={handleChange}
                                                    value={values.productDescription}
                                                    isValid={touched.productDescription && !errors.productDescription}
                                                    isInvalid={!!errors.productDescription}

                                                />
                                                
                                                <Form.Control.Feedback type="invalid">
                                                   {errors.productDescription}
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Row>
                                         <Row>
                                            <Form.Group as={Col} controlId="validationCustom01">
                                                <Form.Label>Product photo</Form.Label>
                                                <Form.Control
                                                    
                                                    type='text'
                                                    
                                                    placeholder="Add photo"
                                                    name="productPhoto"
                                                    onChange={handleChange}
                                                    value={values.productPhoto}
                                                    isValid={touched.productPhoto && !errors.productPhoto}
                                                    isInvalid={!!errors.productPhoto}

                                                />
                                                
                                                <Form.Control.Feedback type="invalid">
                                                   {errors.productPhoto}
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Row>
                                        <Row>
                                            <div className="d-grid pt-4" >
                                                <Button type="submit">Edit product</Button>
                                            </div>
                                        </Row>

                                       





                                    </Form>
                                )}
                            </Formik>

                        </Col>
                    </Row>


                </Col>
            </Row>) : (
                <Row>
                    <Col>
                    <h2>Product not found!!</h2>
                    </Col>
                </Row>
            ) }
            
        </Container>
    );
}

export default EditProduct ;