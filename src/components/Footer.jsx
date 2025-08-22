import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/Footer.scss";

function Footer() {
  return (
    <footer className="footer bg-dark text-light py-4">
      <div className="container">
        <div className="row">

          {/* Logo + About */}
          <div className="col-12 col-md-4 mb-4 mb-md-0">
            <h3 className="footer-logo">SHIELD</h3>
            <p className="text-muted">
              Fully managed cloud hosting & web solutions for startups and enterprises.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-2 mb-4 mb-md-0">
            <h5 className="text-uppercase">Quick Links</h5>
            <ul className="list-unstyled">
              <li><NavLink to="/" className="text-light text-decoration-none">Home</NavLink></li>
              <li><NavLink to="/about" className="text-light text-decoration-none">About Us</NavLink></li>
              <li><NavLink to="/service" className="text-light text-decoration-none">Service</NavLink></li>
              <li><NavLink to="/contact" className="text-light text-decoration-none">Contact</NavLink></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-6 col-md-3 mb-4 mb-md-0">
            <h5 className="text-uppercase">Services</h5>
            <ul className="list-unstyled">
              <li>Cloud Hosting</li>
              <li>Managed VPS</li>
              <li>Dedicated Servers</li>
              <li>Domain & SSL</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-12 col-md-3 mb-4 mb-md-0">
            <h5 className="text-uppercase">Contact</h5>
            <p>Email: <a href="mailto:support@shield.com" className="text-light text-decoration-none">support@shield.com</a></p>
            <p>Phone: <a href="tel:+919876543210" className="text-light text-decoration-none">+91 98765 43210</a></p>
            <div className="socials">
              <a href="#" className="text-light me-3"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-light me-3"><i className="bi bi-twitter"></i></a>
              <a href="#" className="text-light me-3"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-light"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom text-center mt-4">
          <p className="mb-0">&copy; {new Date().getFullYear()} SHIELD Hosting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;