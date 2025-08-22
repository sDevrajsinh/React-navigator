import React from "react";
import "../styles/Login.scss";

function Login() {
  return (
    <section className="login-section d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ maxWidth: "400px", width: "100%" }}>
        <h3 className="text-center mb-4 text-primary">Login</h3>
        <form>
          <div className="mb-3">
            <input type="email" className="form-control" placeholder="Email" required />
          </div>
          <div className="mb-3">
            <input type="password" className="form-control" placeholder="Password" required />
          </div>
          <div className="mb-3">
            <a href="#forgot" className="text-muted text-decoration-none small float-end">Forgot Password?</a>
          </div>
          <button type="submit" className="btn btn-primary w-100 mb-3">Login</button>
          <p className="text-center mb-0">
            Don't have an account? <a href="#signup" className="text-primary text-decoration-none">Sign Up</a>
          </p>
        </form>
      </div>
    </section>
  );
}

export default Login;