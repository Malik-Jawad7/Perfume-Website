import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("success");
    setTimeout(() => {
      setFormStatus(null);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }, 3000);
  };

  const contactInfo = [
    {
      title: "Visit Us",
      details: ["123 Clifton Street, DHA Phase 8", "Karachi, Pakistan"],
    },
    {
      title: "Call Us",
      details: ["+92 331 1367234", "+92 21 1234567"],
    },
    {
      title: "Email Us",
      details: ["care@genzstore.com", "support@genzstore.com"],
    },
    {
      title: "Business Hours",
      details: ["Monday - Friday: 9AM - 9PM", "Saturday - Sunday: 10AM - 6PM"],
    },
  ];

  const faqs = [
    {
      question: "How long does shipping take?",
      answer:
        "Standard shipping takes 2-3 business days nationwide. Express shipping delivers within 24 hours in Karachi, Lahore, and Islamabad.",
    },
    {
      question: "Do you offer international shipping?",
      answer:
        "Yes, we ship worldwide. International delivery typically takes 7-14 business days depending on the destination.",
    },
    {
      question: "What is your return policy?",
      answer:
        "We offer a 30-day return policy on all unopened products. Custom fragrances are non-refundable.",
    },
    {
      question: "Can I book a fragrance consultation?",
      answer:
        "Absolutely! You can book a personalized consultation through our services page or by calling our customer care.",
    },
  ];

  return (
    <div className="contact-container">
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="contact-hero-overlay">
          <h1 className="contact-hero-title">Get In Touch</h1>
          <p className="contact-hero-subtitle">We'd love to hear from you</p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="contact-info-section">
        <div className="contact-info-grid">
          {contactInfo.map((info, index) => (
            <div className="contact-info-card" key={index}>
              <div className="contact-info-icon">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffb347"
                  strokeWidth="1.5"
                >
                  {index === 0 && (
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  )}
                  {index === 0 && <circle cx="12" cy="10" r="3" />}
                  {index === 1 && (
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  )}
                  {index === 2 && (
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  )}
                  {index === 2 && <polyline points="22,6 12,13 2,6" />}
                  {index === 3 && <circle cx="12" cy="12" r="10" />}
                  {index === 3 && <polyline points="12 6 12 12 16 14" />}
                </svg>
              </div>
              <h3>{info.title}</h3>
              {info.details.map((detail, idx) => (
                <p key={idx}>{detail}</p>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form & Map Section */}
      <div className="contact-form-section">
        <div className="contact-form-container">
          <div className="contact-form-left">
            <span className="form-tag">SEND US A MESSAGE</span>
            <h2 className="form-title">
              Let's Start a <br />
              Conversation
            </h2>
            <p className="form-description">
              Have a question about our products or services? We're here to
              help. Fill out the form and our team will get back to you within
              24 hours.
            </p>

            <div className="contact-features">
              <div className="contact-feature">
                <div className="feature-check">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ffb347"
                    strokeWidth="3"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span>24/7 Customer Support</span>
              </div>
              <div className="contact-feature">
                <div className="feature-check">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ffb347"
                    strokeWidth="3"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span>Response within 24 hours</span>
              </div>
              <div className="contact-feature">
                <div className="feature-check">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ffb347"
                    strokeWidth="3"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span>Free consultation available</span>
              </div>
            </div>
          </div>

          <div className="contact-form-right">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group full-width">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="submit-btn">
                Send Message →
              </button>
              {formStatus === "success" && (
                <div className="form-success">
                  Message sent successfully! We'll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Map Section - Karachi Map */}
      <div className="map-section">
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d231166.0746722497!2d66.97591850575176!3d24.86145028774348!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb3154c76b17bcf%3A0x2adf1e9b020afb7a!2sClifton%2C%20Karachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Store Location - Clifton, Karachi Pakistan"
          ></iframe>
        </div>
        <div className="map-overlay">
          <div className="map-info">
            <h3>Visit Our Flagship Store</h3>
            <p>123 Clifton Street, DHA Phase 8</p>
            <p>Karachi, Pakistan</p>
            <button
              className="map-btn"
              onClick={() =>
                window.open(
                  "https://maps.google.com/?q=Clifton+Karachi+Pakistan",
                  "_blank",
                )
              }
            >
              Get Directions →
            </button>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <div className="faq-header">
          <span className="faq-tag">FAQ</span>
          <h2 className="faq-title">
            Frequently Asked <br />
            Questions
          </h2>
          <p className="faq-description">
            Can't find what you're looking for? Check out our most common
            questions below.
          </p>
        </div>
        <div className="faq-grid">
          {faqs.map((faq, index) => (
            <div className="faq-card" key={index}>
              <div className="faq-question">
                <span className="faq-q">Q.</span>
                <h4>{faq.question}</h4>
              </div>
              <div className="faq-answer">
                <span className="faq-a">A.</span>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="newsletter-content">
          <h2>Stay Updated</h2>
          <p>
            Subscribe to our newsletter for exclusive offers, new launches, and
            fragrance tips
          </p>
          <form
            className="newsletter-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input type="email" placeholder="Enter your email address" />
            <button type="submit">Subscribe →</button>
          </form>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="contact-cta">
        <div className="cta-content">
          <h2>Ready to Find Your Signature Scent?</h2>
          <p>Book a personalized consultation with our experts today</p>
          <button
            className="cta-button"
            onClick={() => (window.location.href = "/home/services")}
          >
            Book Consultation →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
