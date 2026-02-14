import { Table } from "react-bootstrap";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { deleteProduct } from "../../redux/productSlice";

function ProductList() {
    const dispatch = useDispatch();
     const handleProductDelete = (product)=>{
      dispatch(deleteProduct(product));
      toast.success("product deleted") 

     }
    const {products} = useSelector((state)=>state.productState);
    return (
        <>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>product Name</th>
                        <th> product photo</th>
                        <th>product price</th>
                        <th>edit</th>
                        <th>delete</th>

                    </tr>
                </thead>
                <tbody>
                   {products.map((product,index)=>(
                     <tr key={index}> 
                        <td>
                            {product?.id?? ''}
                        </td>
                        <td>
                            {product?.productName ?? ''}
                        </td>
                        <td>
                            {product?.productPhoto ?? ''}
                        </td>
                        <td>
                            {product?.productPrice ?? ''}
                        </td>
                        
                        <td className="text-center">
                            <Link to = {`/admin/edit-products/${product.id}`}>
                            <FaEdit />
                            </Link>
                        </td>
                        
                        <td className="text-center">
                            <MdDelete onClick={()=>handleProductDelete(product)} />
                        </td>
                    </tr>
                   ))}
                    
                      
                   
                </tbody>
            </Table>
        </>
    )
}
export default ProductList;