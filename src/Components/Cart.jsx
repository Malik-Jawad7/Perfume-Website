import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load cart items from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    setIsLoading(false);
  }, []);

  // Save cart items to localStorage whenever cart changes
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("cart", JSON.stringify(cartItems));
      window.dispatchEvent(new Event("cartUpdated"));
    }
  }, [cartItems, isLoading]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 5000 ? 0 : 299;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + tax;

  if (isLoading) {
    return (
      <div className="cart-loading">
        <div className="loading-spinner"></div>
        <p>Loading your cart...</p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <p>{cartItems.length} {cartItems.length === 1 ? "item" : "items"} in your cart</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any items yet</p>
          <button className="continue-shopping" onClick={() => navigate("/home/products")}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-content">
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <h3>{item.name}</h3>
                    <p className="item-price">Rs. {item.price.toLocaleString()}</p>
                  </div>
                  <div className="item-quantity">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <div className="item-total">Rs. {(item.price * item.quantity).toLocaleString()}</div>
                  <button className="remove-btn" onClick={() => removeItem(item.id)}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              ))}
              
              <div className="cart-actions">
                <button className="clear-cart-btn" onClick={clearCart}>
                  Clear Cart
                </button>
              </div>
            </div>

            <div className="cart-summary">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : `Rs. ${shipping.toLocaleString()}`}</span>
              </div>
              <div className="summary-row">
                <span>Tax (GST 5%)</span>
                <span>Rs. {tax.toLocaleString()}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>Rs. {total.toLocaleString()}</span>
              </div>
              <button className="checkout-btn" onClick={() => alert("Proceeding to checkout")}>
                Proceed to Checkout
              </button>
              <button className="continue-btn" onClick={() => navigate("/home/products")}>
                Continue Shopping
              </button>
              
              <div className="secure-checkout">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>Secure Checkout</span>
              </div>
            </div>
          </div>
          
          <div className="cart-recommendations">
            <h3>You May Also Like</h3>
            <div className="recommendations-grid">
              {[
                { id: 201, name: "Amber Nectar", price: 4199, image: "https://images.unsplash.com/photo-1592945403244-3a9f3a5d6ec9?w=100&auto=format" },
                { id: 202, name: "Midnight Oud", price: 3899, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=100&auto=format" },
                { id: 203, name: "Santal Mystic", price: 4999, image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=100&auto=format" },
              ].map(product => (
                <div key={product.id} className="rec-card" onClick={() => navigate(`/home/product/${product.id}`)}>
                  <img src={product.image} alt={product.name} />
                  <div className="rec-info">
                    <h4>{product.name}</h4>
                    <p>Rs. {product.price.toLocaleString()}</p>
                  </div>
                  <button className="rec-add" onClick={(e) => {
                    e.stopPropagation();
                    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
                    const existingItem = existingCart.find(item => item.id === product.id);
                    if (existingItem) {
                      existingItem.quantity += 1;
                      localStorage.setItem("cart", JSON.stringify(existingCart));
                      setCartItems([...existingCart]);
                    } else {
                      existingCart.push({ 
                        id: product.id, 
                        name: product.name, 
                        price: product.price, 
                        oldPrice: product.price, 
                        quantity: 1, 
                        image: product.image, 
                        rating: 4.5 
                      });
                      localStorage.setItem("cart", JSON.stringify(existingCart));
                      setCartItems([...existingCart]);
                    }
                  }}>
                    Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;