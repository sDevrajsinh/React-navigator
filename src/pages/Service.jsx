import React from "react";
import "../styles/Service.scss";

function Service() {
  return (
    <section className="service-section py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-5 display-5 fw-bold text-primary">Our Services</h2>
        <div className="row g-4">
          <div className="col-12 col-md-4">
            <div className="card h-100 p-4 shadow-sm service-card">
              <div className="card-icon">
                <i className="bi bi-cloud-fill"></i>
              </div>
              <h5 className="card-title mt-3">Cloud Hosting</h5>
              <p className="card-text text-muted">
                Secure, scalable cloud servers with 99.9% uptime and robust security features tailored for your needs.
              </p>
              <a href="#cloud" className="btn btn-outline-primary mt-auto">Learn More</a>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="card h-100 p-4 shadow-sm service-card">
              <div className="card-icon">
                <i className="bi bi-server"></i>
              </div>
              <h5 className="card-title mt-3">Managed VPS</h5>
              <p className="card-text text-muted">
                Full root access with flexible resource allocation and expert 24/7 management for optimal performance.
              </p>
              <a href="#vps" className="btn btn-outline-primary mt-auto">Learn More</a>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="card h-100 p-4 shadow-sm service-card">
              <div className="card-icon">
                <i className="bi bi-hdd-stack-fill"></i>
              </div>
              <h5 className="card-title mt-3">Dedicated Servers</h5>
              <p className="card-text text-muted">
                High-performance servers dedicated to your business, ensuring maximum power and reliability.
              </p>
              <a href="#dedicated" className="btn btn-outline-primary mt-auto">Learn More</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Service;