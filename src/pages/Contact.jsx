import React from "react";
import "../styles/Contact.scss";

function Contact() {
  return (
    <section className="contact-section py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-5 display-5 fw-bold text-primary">Contact Us</h2>
        <div className="row g-4">
          {/* Contact Info */}
          <div className="col-12 col-lg-4 mb-4 mb-lg-0">
            <div className="contact-info p-4 shadow-sm bg-white rounded">
              <h5 className="text-uppercase mb-3">Get in Touch</h5>
              <p className="text-muted mb-2">
                <i className="bi bi-geo-alt-fill me-2"></i> 123 Cloud Street, Tech City, IN 400001
              </p>
              <p className="text-muted mb-2">
                <i className="bi bi-envelope-fill me-2"></i> <a href="mailto:support@shield.com" className="text-muted text-decoration-none">support@shield.com</a>
              </p>
              <p className="text-muted mb-2">
                <i className="bi bi-telephone-fill me-2"></i> <a href="tel:+919876543210" className="text-muted text-decoration-none">+91 98765 43210</a>
              </p>
              <div className="socials mt-3">
                <a href="#" className="text-muted me-3"><i className="bi bi-facebook"></i></a>
                <a href="#" className="text-muted me-3"><i className="bi bi-twitter"></i></a>
                <a href="#" className="text-muted me-3"><i className="bi bi-instagram"></i></a>
                <a href="#" className="text-muted"><i className="bi bi-linkedin"></i></a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-12 col-lg-8">
            <div className="contact-form p-4 shadow-sm bg-white rounded">
              <h5 className="mb-4">Send Us a Message</h5>
              <form>
                <div className="mb-3">
                  <input type="text" className="form-control" placeholder="Your Name" required />
                </div>
                <div className="mb-3">
                  <input type="email" className="form-control" placeholder="Your Email" required />
                </div>
                <div className="mb-3">
                  <textarea className="form-control" rows="4" placeholder="Your Message" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;