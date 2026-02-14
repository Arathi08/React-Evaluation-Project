import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/Header"
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import Register from "./pages/Register";
import AddProducts from "./admin/pages/AddProducts";
import ProductList from "./admin/pages/ProductList";
import UserList from "./admin/pages/UserList";
import EditProducts from "./admin/pages/EditProducts";
import ProductDetails from "./pages/ProductDetails";




function App() {



  const [products, setProducts] = useState([]);



  const fetchProducts = () => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }

  useEffect(() => {
    fetchProducts();
  }, [])


  console.log("fetched products---->", products);
  return (
    <Router>
      <Header />
      <ToastContainer position="top-center" autoClose={2000} />
      <Routes>
        <Route path="/" element={<Home products={products} />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="/products" element={<Products products={products} />} />
        <Route path="/products/:id" element={<ProductDetails products={products} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/add-products" element={<AddProducts />} />
        <Route path="/admin/list-products" element={<ProductList />} />
        <Route path="/admin/users-list" element={< UserList />} />
        <Route path="/admin/edit-products/:id" element={<EditProducts />} />


      </Routes>

    </Router>
  )
}

export default App
