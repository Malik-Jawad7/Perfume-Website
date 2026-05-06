import React, { useState, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import "./Layout.css";

const Layout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update cart count from localStorage
  useEffect(() => {
    const updateCartCount = () => {
      const cart = localStorage.getItem("cart");
      if (cart) {
        const items = JSON.parse(cart);
        const count = items.reduce((sum, item) => sum + item.quantity, 0);
        setCartCount(count);
      } else {
        setCartCount(0);
      }
    };
    
    updateCartCount();
    window.addEventListener("cartUpdated", updateCartCount);
    return () => window.removeEventListener("cartUpdated", updateCartCount);
  }, []);

  const navLinks = [
    { path: "/home", label: "HOME" },
    { path: "/home/women", label: "WOMEN" },
    { path: "/home/men", label: "MEN" },
    { path: "/home/kids", label: "KIDS" },
    { path: "/home/products", label: "ALL" },
    { path: "/home/about", label: "ABOUT" },
    { path: "/home/services", label: "SERVICES" },
    { path: "/home/contact", label: "CONTACT" },
    { path: "/home/cart", label: "CART" },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <Link to="/home" className="logo">
            <span className="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </span>
            GEN'Z
          </Link>

          <div className={`nav-links ${mobileMenuOpen ? "active" : ""}`}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? "active" : ""}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="nav-actions">
            <button className="search-btn" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            <button className="cart-icon" onClick={() => window.location.href = "/home/cart"} aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
            <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <Outlet />

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>GEN'Z</h3>
            <p>Luxury fragrances crafted with passion, delivered with care. Discover your signature scent today.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Instagram">i</a>
              <a href="#" aria-label="Twitter">t</a>
              <a href="#" aria-label="LinkedIn">l</a>
            </div>
          </div>
          <div className="footer-section">
            <h3>Shop</h3>
            <ul>
              <li><Link to="/home/women">Women's Perfume</Link></li>
              <li><Link to="/home/men">Men's Perfume</Link></li>
              <li><Link to="/home/kids">Kids' Perfume</Link></li>
              <li><Link to="/home/products">All Products</Link></li>
              <li>New Arrivals</li>
              <li>Best Sellers</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/home">Home</Link></li>
              <li><Link to="/home/about">About Us</Link></li>
              <li><Link to="/home/services">Services</Link></li>
              <li><Link to="/home/contact">Contact</Link></li>
              <li><Link to="/home/cart">My Cart</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Support</h3>
            <ul>
              <li>FAQ</li>
              <li>Shipping Policy</li>
              <li>Returns & Exchange</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Track Order</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <ul>
              <li>📍 123 Luxury Avenue, DHA Phase 8, Karachi</li>
              <li>📞 +92 331 1367234</li>
              <li>✉️ care@genzstore.com</li>
              <li>⏰ Mon-Sat: 10AM - 8PM</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 GEN'Z Store. All rights reserved.</p>
          <div className="payment-icons">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>PayPal</span>
            <span>JazzCash</span>
            <span>EasyPaisa</span>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Layout;