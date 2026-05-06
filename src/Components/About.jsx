import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      {/* Hero Section with Perfume Image */}
      <div className="about-hero">
        <div className="about-hero-overlay">
          <h1 className="about-hero-title">Our Story</h1>
          <p className="about-hero-subtitle">
            Crafted with passion • Inspired by luxury
          </p>
        </div>
      </div>

      {/* Brand Story with Perfume Background */}
      <div className="about-section">
        <div className="about-section-bg"></div>
        <div className="about-grid">
          <div className="about-content">
            <span className="about-tag">WHO WE ARE</span>
            <h2 className="about-title">
              Luxury Fragrances <br />
              For The Modern Soul
            </h2>
            <p className="about-text">
              Founded in 2020, GEN'Z Store has redefined the art of perfumery by
              blending timeless elegance with contemporary boldness. We believe
              that a signature scent is more than just a fragrance — it's an
              expression of identity, mood, and memory.
            </p>
            <p className="about-text">
              Our curated collection features over 25 unique perfumes, each
              crafted with premium ingredients from around the world. From deep
              woody ouds to fresh aquatic notes, every bottle tells a story.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h3>25+</h3>
                <p>Unique Scents</p>
              </div>
              <div className="stat">
                <h3>15K+</h3>
                <p>Happy Customers</p>
              </div>
              <div className="stat">
                <h3>4.9</h3>
                <p>Customer Rating</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format"
              alt="Luxury perfume bottles"
            />
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="about-mission">
        <div className="mission-card">
          <div className="mission-icon">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffb347"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2Z" />
            </svg>
          </div>
          <h3>Our Mission</h3>
          <p>
            To make luxury fragrances accessible to everyone without
            compromising on quality, craftsmanship, or creativity.
          </p>
        </div>
        <div className="mission-card">
          <div className="mission-icon">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffb347"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          </div>
          <h3>Our Vision</h3>
          <p>
            To become the most loved fragrance destination where art meets
            aroma, creating unforgettable sensory experiences.
          </p>
        </div>
        <div className="mission-card">
          <div className="mission-icon">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffb347"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6" />
              <path d="M12 16V4" />
              <path d="M8 8l4-4 4 4" />
            </svg>
          </div>
          <h3>Our Values</h3>
          <p>
            Quality, authenticity, sustainability, and customer delight — in
            every single drop.
          </p>
        </div>
      </div>

      {/* Values Section */}
      <div className="about-values">
        <h2 className="values-title">Why Choose GEN'Z Store?</h2>
        <div className="values-grid">
          <div className="value-item">
            <div className="value-icon">
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffb347"
                strokeWidth="1.5"
              >
                <path d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2Z" />
              </svg>
            </div>
            <h4>Premium Quality</h4>
            <p>Only the finest ingredients from Grasse, India, and beyond.</p>
          </div>
          <div className="value-item">
            <div className="value-icon">
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffb347"
                strokeWidth="1.5"
              >
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
            </div>
            <h4>Fast Shipping</h4>
            <p>Free delivery on orders over Rs. 5,000. Packaged with care.</p>
          </div>
          <div className="value-item">
            <div className="value-icon">
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffb347"
                strokeWidth="1.5"
              >
                <path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6" />
                <path d="M12 16V4" />
                <path d="M8 8l4-4 4 4" />
              </svg>
            </div>
            <h4>Easy Returns</h4>
            <p>30-day return policy. Love your scent or get a full refund.</p>
          </div>
          <div className="value-item">
            <div className="value-icon">
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffb347"
                strokeWidth="1.5"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h4>Secure Checkout</h4>
            <p>100% secure payment with SSL encryption.</p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="about-team">
        <h2 className="team-title">Meet The Perfumers</h2>
        <p className="team-subtitle">
          The creative minds behind your favorite scents
        </p>
        <div className="team-grid">
          <div className="team-card">
            <img
              src="https://randomuser.me/api/portraits/women/68.jpg"
              alt="Team member"
            />
            <h4>Sophia Chen</h4>
            <p>Master Perfumer</p>
            <span>15 years of experience</span>
          </div>
          <div className="team-card">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="Team member"
            />
            <h4>Marcus Rivera</h4>
            <p>Creative Director</p>
            <span>Formerly at Tom Ford</span>
          </div>
          <div className="team-card">
            <img
              src="https://randomuser.me/api/portraits/women/45.jpg"
              alt="Team member"
            />
            <h4>Elena Vos</h4>
            <p>Quality Control</p>
            <span>IFRA Certified</span>
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="about-cta">
        <div className="cta-content">
          <h2>Discover Your Signature Scent Today</h2>
          <p>Explore our collection of 25+ premium fragrances</p>
          <button
            className="cta-button"
            onClick={() => (window.location.href = "/home/products")}
          >
            Shop Now →
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
