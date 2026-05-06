import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ProductDetail.css";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [toastMessage, setToastMessage] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  // All Products Data
  const allProducts = [
    { id: 1, name: "Royal Oud Elixir", price: 4599, oldPrice: 8999, rating: 4.8, description: "Deep woody notes, aged agarwood & saffron — 100ml extract. A masterpiece of oriental perfumery that combines the richness of rare oud with precious saffron and amber. Long-lasting and sophisticated.", category: "woody", inStock: true, images: ["https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format", "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format"] },
    { id: 2, name: "Citrus Riviera", price: 2799, oldPrice: 5200, rating: 4.6, description: "Italian bergamot, neroli & sea salt — vibrant unisex summer scent. A refreshing blend that captures the essence of Mediterranean coastline. Perfect for daily wear.", category: "citrus", inStock: true, images: ["https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format", "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format"] },
    { id: 3, name: "Velvet Rose", price: 3249, oldPrice: 6800, rating: 4.9, description: "Bulgarian rose, violet & cashmeran — feminine & bold trail. A luxurious floral composition that balances romantic rose with modern cashmeran warmth.", category: "floral", inStock: true, images: ["https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format", "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format"] },
    { id: 4, name: "Amber Nectar", price: 4199, oldPrice: 8200, rating: 4.7, description: "Ambergris, vanilla & patchouli — seductive & warm gourmand. A sweet and sensual blend that leaves a memorable trail.", category: "oriental", inStock: true, images: ["https://images.unsplash.com/photo-1592945403244-3a9f3a5d6ec9?w=600&auto=format", "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format"] },
    { id: 5, name: "Midnight Oud", price: 3899, oldPrice: 7450, rating: 4.8, description: "Smoky leather + amber, 24h longevity. Oriental masterpiece.", category: "oriental", inStock: true, images: ["https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format", "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format"] },
    { id: 6, name: "Santal Mystic", price: 4999, oldPrice: 9999, rating: 4.9, description: "Creamy sandalwood, fig & tonka — comforting & elegant.", category: "woody", inStock: true, images: ["https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format", "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format"] },
    { id: 7, name: "Blue Spice", price: 2299, oldPrice: 4750, rating: 4.5, description: "Cardamom, aquatic notes & vetiver — fresh masculine energy.", category: "fresh", inStock: true, images: ["https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format", "https://images.unsplash.com/photo-1592945403244-3a9f3a5d6ec9?w=600&auto=format"] },
    { id: 8, name: "Nomad Leather", price: 5799, oldPrice: 11300, rating: 4.8, description: "Birch tar, suede & smoky incense — rugged & sophisticated.", category: "woody", inStock: true, images: ["https://images.unsplash.com/photo-1592945403244-3a9f3a5d6ec9?w=600&auto=format", "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format"] },
  ];

  useEffect(() => {
    const foundProduct = allProducts.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      navigate("/home/products");
    }
  }, [id, navigate]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 2000);
  };

  const addToCart = () => {
    showToast(`${product?.name} added to cart (${quantity})`);
  };

  const buyNow = () => {
    addToCart();
    navigate("/home/cart");
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    let stars = "";
    for (let i = 0; i < fullStars; i++) stars += "★";
    if (hasHalf) stars += "½";
    while (stars.length < 5) stars += "☆";
    return stars;
  };

  if (!product) {
    return (
      <div className="product-detail-loading">
        <div className="spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <div className="product-detail-container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <a onClick={() => navigate("/home")}>Home</a>
          <span>/</span>
          <a onClick={() => navigate("/home/products")}>Products</a>
          <span>/</span>
          <span className="current">{product.name}</span>
        </div>

        <div className="product-detail-grid">
          {/* Image Gallery */}
          <div className="product-gallery">
            <div className="main-image">
              <img src={product.images[activeImage]} alt={product.name} />
            </div>
            <div className="thumbnails">
              {product.images.map((img, index) => (
                <div 
                  key={index} 
                  className={`thumbnail ${activeImage === index ? "active" : ""}`}
                  onClick={() => setActiveImage(index)}
                >
                  <img src={img} alt={`${product.name} view ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info">
            <span className="product-category">{product.category}</span>
            <h1>{product.name}</h1>
            
            <div className="product-rating">
              <span className="stars">{renderStars(product.rating)}</span>
              <span className="rating-value">{product.rating} / 5</span>
              <span className="reviews">(128 reviews)</span>
            </div>

            <div className="product-price">
              <span className="old-price">Rs. {product.oldPrice.toLocaleString()}</span>
              <span className="sale-price">Rs. {product.price.toLocaleString()}</span>
              <span className="discount-badge">
                Save {Math.round((1 - product.price / product.oldPrice) * 100)}%
              </span>
            </div>

            <div className="product-stock">
              {product.inStock ? (
                <span className="in-stock">✓ In Stock</span>
              ) : (
                <span className="out-of-stock">✗ Out of Stock</span>
              )}
              <span className="shipping-info">Free shipping on orders over Rs. 5,000</span>
            </div>

            <div className="product-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            <div className="product-features">
              <h3>Key Features</h3>
              <ul>
                <li>✓ 100ml Eau de Parfum</li>
                <li>✓ Long-lasting 8-10 hours</li>
                <li>✓ Premium ingredients sourced from France</li>
                <li>✓ Luxury glass bottle with atomizer</li>
                <li>✓ Includes elegant gift box</li>
              </ul>
            </div>

            <div className="product-actions">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <button className="add-to-cart-btn" onClick={addToCart}>
                Add to Cart
              </button>
              <button className="buy-now-btn" onClick={buyNow}>
                Buy Now
              </button>
            </div>

            <div className="product-meta">
              <div className="meta-item">
                <span className="meta-label">SKU:</span>
                <span className="meta-value">GZ-{product.id.toString().padStart(4, '0')}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Category:</span>
                <span className="meta-value">{product.category}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Share:</span>
                <div className="share-buttons">
                  <button>📘</button>
                  <button>🐦</button>
                  <button>📸</button>
                  <button>💬</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="related-products">
          <h2>You May Also Like</h2>
          <div className="related-grid">
            {allProducts.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4).map(related => (
              <div key={related.id} className="related-card" onClick={() => navigate(`/home/product/${related.id}`)}>
                <img src={related.images[0]} alt={related.name} />
                <h4>{related.name}</h4>
                <div className="related-price">
                  <span className="related-old">Rs. {related.oldPrice.toLocaleString()}</span>
                  <span className="related-sale">Rs. {related.price.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {toastMessage && <div className="toast-message">{toastMessage}</div>}
    </div>
  );
};

export default ProductDetail;