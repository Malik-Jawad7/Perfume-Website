import { Routes, Route } from "react-router-dom";  // Remove BrowserRouter import
import Layout from "./Components/Layout";
import Home from "./Components/Home";
import Products from "./Components/Products";
import WomenPerfume from "./Components/WomenPerfume";
import MenPerfume from "./Components/MenPerfume";
import KidsPerfume from "./Components/KidsPerfume";
import About from "./Components/About";
import Services from "./Components/Services";
import Contact from "./Components/Contact";
import Login from "./Components/Login";
import Register from "./Components/Register";
import ProductDetail from "./Components/ProductDetail";
import Cart from "./Components/Cart";

function App() {
  return (
    <Routes>   {/* No Router wrapper here */}
      <Route path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="women" element={<WomenPerfume />} />
        <Route path="men" element={<MenPerfume />} />
        <Route path="kids" element={<KidsPerfume />} />
        <Route path="products" element={<Products />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="cart" element={<Cart />} />
      </Route>
    </Routes>
  );
}

export default App;