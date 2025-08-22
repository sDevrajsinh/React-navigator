import React from "react";
import "../styles/About.scss";

function About() {
  return (
    <section className="about-section py-5 bg-light">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12 col-lg-6 mb-4 mb-lg-0">
            <h2 className="display-4 fw-bold text-primary">About Us</h2>
            <p className="lead text-muted">
              SHIELD is a leading cloud hosting provider with over 10 years of experience, delivering scalable, secure, and innovative solutions for startups and enterprises worldwide.
            </p>
            <p className="text-muted">
              Our mission is to empower businesses with cutting-edge technology, ensuring 99.9% uptime, robust security, and 24/7 customer support. Join thousands of satisfied clients who trust us for their digital infrastructure.
            </p>
            <a href="#contact" className="btn btn-primary btn-lg mt-3">
              Get in Touch
            </a>
          </div>
          <div className="col-12 col-lg-6">
            <div className="about-image">
              <img src="https://media.istockphoto.com/id/1355296064/vector/the-team-manages-the-cloud-server-and-data-security-analyst.jpg?s=612x612&w=0&k=20&c=Kkzk_2-KvXkXPmMB8sdMftF73cHBMaxgatbupt_f54M=" alt="Team working on cloud solutions" className="img-fluid rounded shadow-sm" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;