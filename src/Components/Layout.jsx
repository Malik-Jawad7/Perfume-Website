import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import "./ECommerce.css";

const Layout = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="Navbar">
        <h1 className="logo">GEN'Z Store</h1>

        <div className="menu" onClick={() => setOpen(!open)}>
          ☰
        </div>

        <div className={`links ${open ? "active" : ""}`}>
          {/* ✅ FIXED ROUTES */}
          <Link to="/home">Home</Link>
          <Link to="/home/products">Products</Link>
          <Link to="/home/about">About</Link>
          <Link to="/home/services">Services</Link>
          <Link to="/home/contact">Contact</Link>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <Outlet />

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>GEN'Z Store</h3>
            <p>
              Your one-stop destination for trendy and premium quality products.
            </p>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              {/* ✅ FIXED HERE ALSO */}
              <li><Link to="/home">🏠 Home</Link></li>
              <li><Link to="/home/products">🛍️ Products</Link></li>
              <li><Link to="/home/about">📖 About Us</Link></li>
              <li><Link to="/home/services">⚙️ Services</Link></li>
              <li><Link to="/home/contact">📞 Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Customer Service</h3>
            <ul>
              <li>FAQ</li>
              <li>Shipping Policy</li>
              <li>Returns & Exchange</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact Info</h3>
            <ul>
              <li>📍 123 Fashion Street</li>
              <li>📞 +92 331 1367234</li>
              <li>✉️ support@genzstore.com</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Layout;