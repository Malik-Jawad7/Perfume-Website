import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Products.css";

const Products = () => {
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  // 50 Products with REAL PERFUME IMAGES
  const allProducts = [
    // Men's Collection (1-20)
    { id: 1, name: "Royal Oud Elixir", price: 4599, oldPrice: 8999, rating: 4.8, reviews: 234, description: "Deep woody notes, aged agarwood & saffron — 100ml extract.", category: "woody", image: "https://fimgs.net/mdimg/perfume/375x500.10818.jpg" },
    { id: 2, name: "Citrus Riviera", price: 2799, oldPrice: 5200, rating: 4.6, reviews: 189, description: "Italian bergamot, neroli & sea salt — vibrant summer scent.", category: "citrus", image: "https://fimgs.net/mdimg/perfume/375x500.11918.jpg" },
    { id: 3, name: "Midnight Oud", price: 3899, oldPrice: 7450, rating: 4.8, reviews: 267, description: "Smoky leather + amber, 24h longevity. Oriental masterpiece.", category: "oriental", image: "https://fimgs.net/mdimg/perfume/375x500.20944.jpg" },
    { id: 4, name: "Blue Spice", price: 2299, oldPrice: 4750, rating: 4.5, reviews: 156, description: "Cardamom, aquatic notes & vetiver — fresh masculine energy.", category: "fresh", image: "https://fimgs.net/mdimg/perfume/375x500.38143.jpg" },
    { id: 5, name: "Nomad Leather", price: 5799, oldPrice: 11300, rating: 4.8, reviews: 198, description: "Birch tar, suede & smoky incense — rugged & sophisticated.", category: "woody", image: "https://fimgs.net/mdimg/perfume/375x500.44773.jpg" },
    { id: 6, name: "Tobacco Vanille", price: 6999, oldPrice: 12500, rating: 4.9, reviews: 312, description: "Rich tobacco leaf, creamy vanilla & dried fruits — warm spicy.", category: "oriental", image: "https://fimgs.net/mdimg/perfume/375x500.13675.jpg" },
    { id: 7, name: "Aqua di Gio", price: 3699, oldPrice: 6800, rating: 4.7, reviews: 245, description: "Marine notes, bergamot & rosemary — timeless Mediterranean freshness.", category: "fresh", image: "https://fimgs.net/mdimg/perfume/375x500.11178.jpg" },
    { id: 8, name: "Cedar & Sage", price: 2899, oldPrice: 5300, rating: 4.6, reviews: 167, description: "Atlas cedar, clary sage & lemon — earthy aromatic forest scent.", category: "woody", image: "https://fimgs.net/mdimg/perfume/375x500.38144.jpg" },
    { id: 9, name: "Santal Mystic", price: 4999, oldPrice: 9999, rating: 4.9, reviews: 278, description: "Creamy sandalwood, fig & tonka — comforting & elegant.", category: "woody", image: "https://fimgs.net/mdimg/perfume/375x500.33401.jpg" },
    { id: 10, name: "Dior Sauvage", price: 5999, oldPrice: 11000, rating: 4.9, reviews: 456, description: "Fresh bergamot, ambroxan & vetiver — wild & noble.", category: "fresh", image: "https://fimgs.net/mdimg/perfume/375x500.36413.jpg" },
    { id: 11, name: "Bleu de Chanel", price: 6499, oldPrice: 12000, rating: 4.9, reviews: 389, description: "Grapefruit, ginger & sandalwood — timeless elegance.", category: "woody", image: "https://fimgs.net/mdimg/perfume/375x500.14664.jpg" },
    { id: 12, name: "Terre d'Hermes", price: 5499, oldPrice: 10500, rating: 4.8, reviews: 267, description: "Orange, flint & cedar — earthy & masculine.", category: "woody", image: "https://fimgs.net/mdimg/perfume/375x500.35677.jpg" },
    { id: 13, name: "Invictus", price: 4499, oldPrice: 8500, rating: 4.7, reviews: 289, description: "Grapefruit, bay leaf & guaiac wood — victorious spirit.", category: "fresh", image: "https://fimgs.net/mdimg/perfume/375x500.34841.jpg" },
    { id: 14, name: "1 Million", price: 4799, oldPrice: 9000, rating: 4.8, reviews: 312, description: "Blood orange, leather & amber — rich & luxurious.", category: "oriental", image: "https://fimgs.net/mdimg/perfume/375x500.25392.jpg" },
    { id: 15, name: "Spicebomb", price: 4299, oldPrice: 8200, rating: 4.8, reviews: 234, description: "Cinnamon, leather & tobacco — explosive & spicy.", category: "oriental", image: "https://fimgs.net/mdimg/perfume/375x500.58855.jpg" },
    { id: 16, name: "Eros", price: 4599, oldPrice: 8600, rating: 4.8, reviews: 267, description: "Mint, green apple & vanilla — passionate & seductive.", category: "fresh", image: "https://fimgs.net/mdimg/perfume/375x500.28427.jpg" },
    { id: 17, name: "Sauvage Elixir", price: 7999, oldPrice: 14999, rating: 4.9, reviews: 234, description: "Cinnamon, nutmeg & sandalwood — intensely powerful.", category: "woody", image: "https://fimgs.net/mdimg/perfume/375x500.78199.jpg" },
    { id: 18, name: "Aventus", price: 6999, oldPrice: 13500, rating: 4.9, reviews: 456, description: "Pineapple, birch & musk — iconic & powerful.", category: "fruity", image: "https://fimgs.net/mdimg/perfume/375x500.22557.jpg" },
    { id: 19, name: "Gentleman", price: 5499, oldPrice: 10500, rating: 4.8, reviews: 189, description: "Iris, leather & black vanilla — refined & elegant.", category: "woody", image: "https://fimgs.net/mdimg/perfume/375x500.43502.jpg" },
    { id: 20, name: "Boss Bottled", price: 3999, oldPrice: 7600, rating: 4.6, reviews: 145, description: "Apple, cinnamon & sandalwood — classic masculine.", category: "woody", image: "https://fimgs.net/mdimg/perfume/375x500.34745.jpg" },

    // Women's Collection (21-40)
    { id: 21, name: "Velvet Rose", price: 3249, oldPrice: 6800, rating: 4.9, reviews: 312, description: "Bulgarian rose, violet & cashmeran — feminine & bold trail.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.39138.jpg" },
    { id: 22, name: "Jasmine Noir", price: 2999, oldPrice: 5600, rating: 4.8, reviews: 156, description: "Midnight jasmine, gardenia & sandalwood — mysterious floral.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.46836.jpg" },
    { id: 23, name: "Amber Nectar", price: 4199, oldPrice: 8200, rating: 4.7, reviews: 178, description: "Ambergris, vanilla & patchouli — seductive & warm gourmand.", category: "oriental", image: "https://fimgs.net/mdimg/perfume/375x500.22558.jpg" },
    { id: 24, name: "Black Orchid", price: 5299, oldPrice: 9500, rating: 4.9, reviews: 267, description: "Truffle, orchid & patchouli — dark & sophisticated luxury.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.47996.jpg" },
    { id: 25, name: "White Tea", price: 3199, oldPrice: 5900, rating: 4.6, reviews: 88, description: "White tea, ambrette & clary sage — delicate elegance purity.", category: "fresh", image: "https://fimgs.net/mdimg/perfume/375x500.71868.jpg" },
    { id: 26, name: "La Vie Est Belle", price: 4599, oldPrice: 8500, rating: 4.8, reviews: 234, description: "Iris, patchouli & gourmand notes — celebrate life's beauty.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.26768.jpg" },
    { id: 27, name: "Good Girl", price: 4999, oldPrice: 9200, rating: 4.9, reviews: 278, description: "Almond, coffee & tuberose — daring & addictive.", category: "oriental", image: "https://fimgs.net/mdimg/perfume/375x500.56147.jpg" },
    { id: 28, name: "Flowerbomb", price: 4799, oldPrice: 8900, rating: 4.8, reviews: 245, description: "Explosion of flowers — jasmine, rose & patchouli.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.52197.jpg" },
    { id: 29, name: "Si Passione", price: 3899, oldPrice: 7200, rating: 4.7, reviews: 167, description: "Rose, pear & vanilla — passionate & vibrant.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.57747.jpg" },
    { id: 30, name: "My Way", price: 4299, oldPrice: 7900, rating: 4.8, reviews: 198, description: "Orange blossom, tuberose & vanilla — your signature journey.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.79761.jpg" },
    { id: 31, name: "Idole", price: 4499, oldPrice: 8300, rating: 4.7, reviews: 156, description: "Rose, jasmine & musk — modern icon fragrance.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.58656.jpg" },
    { id: 32, name: "Libre", price: 4799, oldPrice: 8800, rating: 4.9, reviews: 289, description: "Lavender, orange blossom & vanilla — free & bold.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.73875.jpg" },
    { id: 33, name: "Chanel No. 5", price: 7999, oldPrice: 14999, rating: 5.0, reviews: 456, description: "Iconic aldehyde, jasmine & rose — timeless elegance.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.14181.jpg" },
    { id: 34, name: "Miss Dior", price: 5499, oldPrice: 9999, rating: 4.8, reviews: 234, description: "Rose, peony & white musk — modern romantic.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.46837.jpg" },
    { id: 35, name: "Coco Mademoiselle", price: 6499, oldPrice: 11999, rating: 4.9, reviews: 345, description: "Orange, jasmine & patchouli — spirited & sensual.", category: "oriental", image: "https://fimgs.net/mdimg/perfume/375x500.14666.jpg" },
    { id: 36, name: "Gucci Bloom", price: 4999, oldPrice: 8999, rating: 4.7, reviews: 189, description: "Tuberose, jasmine & rangoon creeper — blooming garden.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.50766.jpg" },
    { id: 37, name: "YSL Mon Paris", price: 5299, oldPrice: 9599, rating: 4.8, reviews: 212, description: "Strawberry, pear & white musk — love at first sight.", category: "fruity", image: "https://fimgs.net/mdimg/perfume/375x500.56747.jpg" },
    { id: 38, name: "Infinite Iris", price: 3599, oldPrice: 7150, rating: 4.6, reviews: 98, description: "Orris butter, mimosa & white cedar — soft, powdery luxury.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.73555.jpg" },
    { id: 39, name: "Freesia & Pear", price: 2699, oldPrice: 5000, rating: 4.8, reviews: 67, description: "White freesia, pear & patchouli — juicy floral summer delight.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.11385.jpg" },
    { id: 40, name: "Peony & Blush", price: 2899, oldPrice: 5400, rating: 4.7, reviews: 76, description: "Peony, red apple & jasmine — fresh floral delight romance.", category: "floral", image: "https://fimgs.net/mdimg/perfume/375x500.33875.jpg" },

    // Kids & Unisex Collection (41-50)
    { id: 41, name: "Vanilla Royale", price: 2999, oldPrice: 6100, rating: 4.7, reviews: 145, description: "Madagascar vanilla, praline & musk — addictive sweetness.", category: "gourmand", image: "https://fimgs.net/mdimg/perfume/375x500.38145.jpg" },
    { id: 42, name: "Coconut Breeze", price: 2799, oldPrice: 5100, rating: 4.6, reviews: 189, description: "Coconut milk, tiare flower & vanilla — tropical comfort escape.", category: "gourmand", image: "https://fimgs.net/mdimg/perfume/375x500.44774.jpg" },
    { id: 43, name: "Berry Blast", price: 2199, oldPrice: 4200, rating: 4.8, reviews: 312, description: "Mixed berries, cotton candy & vanilla — playful sweet delight.", category: "gourmand", image: "https://fimgs.net/mdimg/perfume/375x500.38146.jpg" },
    { id: 44, name: "Bubble Gum", price: 1899, oldPrice: 3500, rating: 4.4, reviews: 98, description: "Bubble gum, pear & soft musk — fun everyday playful scent.", category: "gourmand", image: "https://fimgs.net/mdimg/perfume/375x500.36381.jpg" },
    { id: 45, name: "Rainbow Dreams", price: 2499, oldPrice: 4800, rating: 4.6, reviews: 145, description: "Cotton candy, rainbow sherbet & vanilla — magical fantasy scent.", category: "gourmand", image: "https://fimgs.net/mdimg/perfume/375x500.38147.jpg" },
    { id: 46, name: "Unicorn Magic", price: 2599, oldPrice: 4900, rating: 4.9, reviews: 278, description: "Pink sugar, cotton candy & vanilla — magical unicorn scent.", category: "gourmand", image: "https://fimgs.net/mdimg/perfume/375x500.43490.jpg" },
    { id: 47, name: "Mermaid Mist", price: 2699, oldPrice: 5200, rating: 4.8, reviews: 234, description: "Sea breeze, watermelon & coconut — oceanic adventure.", category: "fresh", image: "https://fimgs.net/mdimg/perfume/375x500.36414.jpg" },
    { id: 48, name: "Sleepy Bear", price: 2499, oldPrice: 4700, rating: 4.8, reviews: 212, description: "Lavender, chamomile & vanilla — calming bedtime scent.", category: "calming", image: "https://fimgs.net/mdimg/perfume/375x500.38148.jpg" },
    { id: 49, name: "Starlight Dream", price: 2799, oldPrice: 5400, rating: 4.9, reviews: 245, description: "Moonflower, pear & cotton — dreamy night scent.", category: "calming", image: "https://fimgs.net/mdimg/perfume/375x500.41263.jpg" },
    { id: 50, name: "Rainbow Sparkle", price: 2399, oldPrice: 4600, rating: 4.8, reviews: 198, description: "Rainbow candy, vanilla & magic dust — sparkling joy.", category: "gourmand", image: "https://fimgs.net/mdimg/perfume/375x500.33402.jpg" },
  ];

  const categories = [
    { id: "all", name: "All" },
    { id: "floral", name: "Floral" },
    { id: "woody", name: "Woody" },
    { id: "citrus", name: "Citrus" },
    { id: "oriental", name: "Oriental" },
    { id: "fresh", name: "Fresh" },
    { id: "gourmand", name: "Gourmand" },
    { id: "fruity", name: "Fruity" },
    { id: "calming", name: "Calming" },
  ];

  const handleAddToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItem = existingCart.find((item) => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      existingCart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        oldPrice: product.oldPrice,
        quantity: 1,
        image: product.image,
        rating: product.rating,
      });
    }
    localStorage.setItem("cart", JSON.stringify(existingCart));
    window.dispatchEvent(new Event("cartUpdated"));
    showToast(`${product.name} added to cart`);
  };

  let filteredProducts = activeCategory === "all"
    ? [...allProducts]
    : allProducts.filter((p) => p.category === activeCategory);

  if (sortBy === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 2000);
  };

  const openModal = (product) => {
    setSelectedProduct(product);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedProduct(null);
    document.body.style.overflow = "auto";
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

  return (
    <div className="products-page">
      <div className="products-hero">
        <div className="products-hero-content">
          <span className="products-hero-badge">LUXURY COLLECTION</span>
          <h1>Our Collection</h1>
          <p>Discover luxury fragrances crafted with passion</p>
          <button className="products-hero-btn" onClick={() => document.getElementById("products-section")?.scrollIntoView({ behavior: "smooth" })}>
            Shop Collection
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>

      <div className="products-container" id="products-section">
        <div className="filter-bar">
          <div className="categories-tabs">
            {categories.map((cat) => (
              <button key={cat.id} className={`category-tab ${activeCategory === cat.id ? "active" : ""}`} onClick={() => setActiveCategory(cat.id)}>
                {cat.name}
                <span className="category-count">{allProducts.filter((p) => cat.id === "all" || p.category === cat.id).length}</span>
              </button>
            ))}
          </div>
          <div className="sort-wrapper">
            <label>Sort By:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating: High to Low</option>
            </select>
          </div>
        </div>

        <div className="products-header">
          <h2>{categories.find((c) => c.id === activeCategory)?.name} Fragrances</h2>
          <p>{filteredProducts.length} products found</p>
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card" onClick={() => openModal(product)}>
              <div className="product-badge sale">-{Math.round((1 - product.price / product.oldPrice) * 100)}%</div>
              <div className="product-image">
                <img src={product.image} alt={product.name} loading="lazy" />
              </div>
              <h3>{product.name}</h3>
              <div className="product-rating">
                <span className="stars">{renderStars(product.rating)}</span>
                <span className="rating">{product.rating}</span>
                <span className="reviews">({product.reviews})</span>
              </div>
              <div className="product-price">
                <span className="old-price">Rs. {product.oldPrice.toLocaleString()}</span>
                <span className="sale-price">Rs. {product.price.toLocaleString()}</span>
              </div>
              <button className="add-to-cart" onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>

      {selectedProduct && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <div className="modal-content">
              <div className="modal-image"><img src={selectedProduct.image} alt={selectedProduct.name} /></div>
              <div className="modal-info">
                <span className="modal-category">{selectedProduct.category}</span>
                <h2>{selectedProduct.name}</h2>
                <div className="modal-rating">
                  <span className="stars">{renderStars(selectedProduct.rating)}</span>
                  <span>{selectedProduct.rating} / 5</span>
                  <span>({selectedProduct.reviews} reviews)</span>
                </div>
                <div className="modal-price">
                  <span className="modal-old">Rs. {selectedProduct.oldPrice.toLocaleString()}</span>
                  <span className="modal-sale">Rs. {selectedProduct.price.toLocaleString()}</span>
                </div>
                <p className="modal-description">{selectedProduct.description}</p>
                <div className="modal-actions">
                  <button className="modal-add" onClick={() => { handleAddToCart(selectedProduct); closeModal(); }}>Add to Cart</button>
                  <button className="modal-buy" onClick={() => navigate("/home/cart")}>Buy Now</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {toastMessage && <div className="toast-message">{toastMessage}</div>}
    </div>
  );
};

export default Products;