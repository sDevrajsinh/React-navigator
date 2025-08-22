import React, { useEffect, useRef } from "react";
import "../styles/Hero.scss";
import heroImg from "../assets/Hero-1.png"; // ✅ import image

function Hero() {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const heroElement = heroRef.current;
    const textElement = textRef.current;
    const buttonElement = buttonRef.current;
    const imageElement = imageRef.current;

    // Add fade-in animation to the entire section
    heroElement.classList.add("fade-in");

    // Add slide-in animation to text after a delay
    setTimeout(() => {
      textElement.classList.add("slide-in");
    }, 300);

    // Add bounce animation to button after a delay
    setTimeout(() => {
      buttonElement.classList.add("bounce");
    }, 600);

    // Add fade-in animation to image after a delay
    setTimeout(() => {
      imageElement.classList.add("fade-in-image");
    }, 900);
  }, []);

  return (
    <section className="hero d-flex align-items-center" ref={heroRef}>
      <div className="container text-start">
        <div className="row align-items-center">
          {/* Left Content */}
          <div className="col-12 col-md-6">
            <div ref={textRef}>
              <h1 className="display-4 fw-bold text-primary">
                Fully Managed Cloud & <br /> Web Hosting
              </h1>
              <p className="lead text-muted mb-4">
                Dedicated resources, full root access, & easy scaling.  
                It’s the virtual private server you’ve been craving.
              </p>
            </div>
            <a href="#pricing" className="btn btn-primary btn-lg px-4" ref={buttonRef}>
              View Pricing
            </a>
          </div>

          {/* Right Illustration */}
          <div className="col-12 col-md-6 text-md-end text-center">
            <img src={heroImg} alt="Hero Illustration" className="img-fluid hero-image" ref={imageRef} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;