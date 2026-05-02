import React, { useState } from 'react';
import './Services.css';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const services = [
    {
      id: 1,
      title: "Personalized Fragrance Consultation",
      description: "Get expert advice from our master perfumers to find your perfect signature scent based on your personality, mood, and occasion.",
      features: ["One-on-one consultation", "Scent personality test", "Custom recommendations"],
      fullDocs: {
        overview: "Our Personalized Fragrance Consultation service is designed to help you discover the perfect scent that truly represents you. Our master perfumers use a scientific approach combined with artistic intuition to understand your preferences, lifestyle, and personality.",
        process: [
          "Initial consultation (30 min) - Discuss your preferences, lifestyle, and occasion needs",
          "Scent personality assessment - A detailed questionnaire to understand your olfactory profile",
          "Expert recommendation - Our perfumers suggest 5-7 fragrances tailored to you",
          "Sampling session - Test the recommended scents with guided feedback",
          "Final selection - Choose your signature fragrance with confidence"
        ],
        benefits: [
          "Find your perfect signature scent",
          "Save time and money on wrong purchases",
          "Learn about fragrance families and notes",
          "Receive a personalized scent profile report",
          "Exclusive discounts on recommended products"
        ],
        pricing: "PKR 2,999 per session (includes 5 samples and personalized report)",
        duration: "60-90 minutes (Online or In-store)"
      }
    },
    {
      id: 2,
      title: "Custom Perfume Creation",
      description: "Create your own unique fragrance with our bespoke perfume crafting service. Choose from over 100 premium ingredients.",
      features: ["100+ premium ingredients", "3 custom samples", "Certificate of authenticity"],
      fullDocs: {
        overview: "Design a fragrance that is uniquely yours with our Custom Perfume Creation service. Work alongside our master perfumers to blend premium ingredients and create a scent that no one else in the world has.",
        process: [
          "Fragrance consultation - Understand your vision and preferences",
          "Ingredient selection - Choose from 100+ premium notes",
          "Blending session - Create your first prototype (30ml)",
          "Refinement - Adjust notes based on your feedback (up to 2 revisions)",
          "Final production - 100ml bottle with custom label and certificate"
        ],
        benefits: [
          "100% unique fragrance created exclusively for you",
          "Certificate of authenticity with your formula",
          "Option to reorder your custom scent anytime",
          "Luxury packaging with personalized label",
          "Free shipping on all custom orders"
        ],
        pricing: "Starting from PKR 15,000 (includes 100ml bottle + certificate)",
        duration: "2-3 weeks (including revisions and production)"
      }
    },
    {
      id: 3,
      title: "Gift Wrapping & Personalization",
      description: "Make your gift extra special with our luxury gift wrapping and personalized message cards, perfect for any occasion.",
      features: ["Luxury gift boxes", "Handwritten cards", "Ribbon & seal options"],
      fullDocs: {
        overview: "Elevate your gifting experience with our premium gift wrapping and personalization service. Each package is handcrafted with attention to detail, making your gift unforgettable.",
        process: [
          "Choose your wrapping style - Classic, Modern, or Vintage",
          "Select ribbon color and wax seal option",
          "Write your personal message (handwritten on premium card)",
          "Add special touches like dried flowers or charms",
          "Final presentation in luxury box with satin lining"
        ],
        benefits: [
          "Handcrafted by professional gift artists",
          "Eco-friendly and sustainable materials",
          "Personalized message on premium cardstock",
          "Wax seal with your initials available",
          "Perfect for weddings, anniversaries, and birthdays"
        ],
        pricing: "Free for orders above PKR 8,000 | Otherwise PKR 499 per item",
        duration: "24-48 hours processing time"
      }
    },
    {
      id: 4,
      title: "Scent Subscription Box",
      description: "Discover new fragrances every month with our curated subscription box. Perfect for perfume enthusiasts.",
      features: ["Monthly delivery", "Exclusive previews", "Cancel anytime"],
      fullDocs: {
        overview: "Join our Scent Subscription Box and receive curated fragrances every month. Each box contains 3 deluxe samples (8ml each) from our latest collections and exclusive previews of upcoming releases.",
        process: [
          "Choose your subscription plan - Monthly, Quarterly, or Yearly",
          "Complete your scent preference profile",
          "Receive your first box within 7 days",
          "Rate your scents to improve future selections",
          "Get early access to new collections and limited editions"
        ],
        benefits: [
          "Discover 3 new scents every month",
          "Exclusive subscriber-only discounts (20% off full bottles)",
          "Free shipping on all subscription boxes",
          "Skip or cancel anytime with no penalty",
          "Birthday bonus - Free full-size bottle"
        ],
        pricing: "Monthly: PKR 2,499 | Quarterly: PKR 6,999 | Yearly: PKR 24,999",
        duration: "Delivered between 5th-7th of each month"
      }
    },
    {
      id: 5,
      title: "Perfume Making Workshops",
      description: "Learn the art of perfumery in our hands-on workshops. Create and take home your own 50ml perfume.",
      features: ["Expert guidance", "All materials included", "Take home 50ml perfume"],
      fullDocs: {
        overview: "Join our Perfume Making Workshops and learn the ancient art of fragrance creation from master perfumers. Perfect for beginners and enthusiasts alike.",
        process: [
          "Welcome and introduction to perfume history",
          "Learn about fragrance families and notes",
          "Hands-on blending session with 50+ ingredients",
          "Create and refine your own formula",
          "Bottle and label your unique 50ml perfume"
        ],
        benefits: [
          "Learn from certified master perfumers",
          "Take home your own 50ml signature perfume",
          "Certificate of completion",
          "Materials and ingredients provided",
          "Refreshments and perfume notes booklet included"
        ],
        pricing: "PKR 8,999 per person | Group discounts available (4+ people)",
        duration: "4 hours (including breaks) | Weekends only"
      }
    },
    {
      id: 6,
      title: "VIP Priority Delivery",
      description: "Get your orders delivered within 24 hours with our express delivery service. Available nationwide.",
      features: ["24-hour delivery", "Real-time tracking", "Dedicated support"],
      fullDocs: {
        overview: "Experience lightning-fast delivery with our VIP Priority Delivery service. Perfect for last-minute gifts or when you can't wait to get your hands on your new fragrance.",
        process: [
          "Place your order before 2 PM for same-day dispatch",
          "Get instant confirmation and tracking number",
          "Real-time GPS tracking of your delivery",
          "Receive SMS/email updates at every step",
          "Dedicated delivery partner for VIP orders"
        ],
        benefits: [
          "Guaranteed delivery within 24 hours",
          "Priority customer support hotline",
          "Free for orders above PKR 10,000",
          "White glove delivery service",
          "Flexible delivery time slots"
        ],
        pricing: "PKR 499 for orders under PKR 10,000 | Free above PKR 10,000",
        duration: "24 hours (Nationwide) | 12 hours (Major cities)"
      }
    }
  ];

  const openModal = (service) => {
    setSelectedService(service);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedService(null);
    document.body.style.overflow = 'auto';
  };

  const processSteps = [
    { step: "01", title: "Browse", description: "Explore our collection of premium fragrances" },
    { step: "02", title: "Consult", description: "Connect with our experts for guidance" },
    { step: "03", title: "Create", description: "Customize your perfect scent" },
    { step: "04", title: "Deliver", description: "Get your order at your doorstep" }
  ];

  return (
    <div className="services-container">
      {/* Hero Section with Beautiful Perfume Image */}
      <div className="services-hero">
        <div className="services-hero-overlay">
          <h1 className="services-hero-title">Our Services</h1>
          <p className="services-hero-subtitle">Luxury experiences crafted just for you</p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="services-section">
        <div className="services-header">
          <span className="services-tag">WHAT WE OFFER</span>
          <h2 className="services-title">Exclusive Services <br />For Discerning Connoisseurs</h2>
          <p className="services-description">
            From personalized consultations to custom fragrance creation, we offer premium services 
            that elevate your perfume experience to new heights.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="service-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ffb347" strokeWidth="1.5">
                  <path d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2Z" />
                </svg>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-features">
                {service.features.map((feature, idx) => (
                  <span key={idx} className="feature-tag">{feature}</span>
                ))}
              </div>
              <button className="service-btn" onClick={() => openModal(service)}>Learn More →</button>
            </div>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="process-section">
        <div className="process-header">
          <span className="process-tag">HOW IT WORKS</span>
          <h2 className="process-title">Simple Process, <br />Exceptional Results</h2>
        </div>
        <div className="process-steps">
          {processSteps.map((step, index) => (
            <div className="process-step" key={index}>
              <div className="step-number">{step.step}</div>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="why-choose-section">
        <div className="why-choose-content">
          <span className="why-tag">WHY CHOOSE US</span>
          <h2 className="why-title">We Deliver Excellence <br />In Every Drop</h2>
          <div className="why-grid">
            <div className="why-item">
              <div className="why-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div>
                <h4>100% Authentic</h4>
                <p>Guaranteed genuine products directly from master perfumers</p>
              </div>
            </div>
            <div className="why-item">
              <div className="why-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div>
                <h4>Expert Guidance</h4>
                <p>Certified perfumers to help you find your signature scent</p>
              </div>
            </div>
            <div className="why-item">
              <div className="why-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div>
                <h4>Premium Quality</h4>
                <p>Only the finest ingredients from around the world</p>
              </div>
            </div>
            <div className="why-item">
              <div className="why-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div>
                <h4>Satisfaction Guaranteed</h4>
                <p>Love your fragrance or get a full refund</p>
              </div>
            </div>
          </div>
        </div>
        <div className="why-choose-image">
          <img src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format" alt="Luxury perfume" />
        </div>
      </div>

      {/* Testimonial */}
      <div className="testimonial-section">
        <div className="testimonial-card">
          <div className="quote-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ffb347" strokeWidth="1.5">
              <path d="M3 10c0-5 8-7 8-7s7 2 7 7c0 6-5 8-7 11-2-3-8-5-8-11z" />
            </svg>
          </div>
          <p className="testimonial-text">
            The custom perfume creation service was incredible! I created my own unique scent 
            and it's now my signature fragrance. Highly recommend!
          </p>
          <div className="testimonial-author">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Customer" />
            <div>
              <h4>Sarah Johnson</h4>
              <span>Verified Customer</span>
            </div>
          </div>
        </div>
        <div className="testimonial-card">
          <div className="quote-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ffb347" strokeWidth="1.5">
              <path d="M3 10c0-5 8-7 8-7s7 2 7 7c0 6-5 8-7 11-2-3-8-5-8-11z" />
            </svg>
          </div>
          <p className="testimonial-text">
            The subscription box is amazing! I love discovering new scents every month. 
            Great value and excellent customer service.
          </p>
          <div className="testimonial-author">
            <img src="https://randomuser.me/api/portraits/men/42.jpg" alt="Customer" />
            <div>
              <h4>Michael Chen</h4>
              <span>Subscriber since 2023</span>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="services-cta">
        <div className="cta-content">
          <h2>Ready to Begin Your Fragrance Journey?</h2>
          <p>Book a consultation or explore our services today</p>
          <div className="cta-buttons">
            <button className="cta-primary" onClick={() => window.location.href = '/home/contact'}>
              Book Consultation →
            </button>
            <button className="cta-secondary" onClick={() => window.location.href = '/home/products'}>
              Explore Products
            </button>
          </div>
        </div>
      </div>

      {/* Modal for Service Details */}
      {showModal && selectedService && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <h2>{selectedService.title}</h2>
            
            <div className="modal-section">
              <h3>Overview</h3>
              <p>{selectedService.fullDocs.overview}</p>
            </div>

            <div className="modal-section">
              <h3>Process</h3>
              <ul>
                {selectedService.fullDocs.process.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h3>Benefits</h3>
              <ul>
                {selectedService.fullDocs.benefits.map((benefit, idx) => (
                  <li key={idx}>{benefit}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h3>Pricing & Duration</h3>
              <p><strong>Price:</strong> {selectedService.fullDocs.pricing}</p>
              <p><strong>Duration:</strong> {selectedService.fullDocs.duration}</p>
            </div>

            <button className="modal-book-btn" onClick={() => window.location.href = '/home/contact'}>
              Book This Service →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;