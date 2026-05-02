import { Routes, Route } from "react-router-dom";
import Layout from "./Components/Layout";
import ECommerce from "./Components/ECommerce";
import Products from "./Components/Products";
import Register from "./Components/Register";
import Login from "./Components/Login";
import About from "./Components/About";
import Services from "./Components/Services";
import Contact from "./Components/Contact";
const App = () => {
  return (
    <Routes>

      {/* Step 1: Default page */}
      <Route path="/" element={<Register />} />

      {/* Step 2: Login */}
      <Route path="/login" element={<Login />} />

      {/* Step 3: Website */}
      <Route path="/home" element={<Layout />}>
        <Route index element={<ECommerce />} />
        <Route path="products" element={<Products />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
                <Route path="contact" element={<Contact />} />

        <Route path="services" element={<h1>Services</h1>} />
        <Route path="contact" element={<h1>Contact</h1>} />
      </Route>

    </Routes>
  );
};

export default App;