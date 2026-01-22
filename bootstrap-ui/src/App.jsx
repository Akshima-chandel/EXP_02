import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

export default function App() {
  return (
    <div className="page-wrapper">
      {/* Top Bar */}
      <nav className="navbar navbar-light bg-white shadow-sm px-4">
        <span className="navbar-brand fw-semibold text-primary">
          Bootstrap UI Lab
        </span>
        <span className="text-muted small">Experiment-2.1</span>
      </nav>

      <div className="container py-4">
        {/* Intro Card */}
        <div className="row mb-4">
          <div className="col-lg-8">
            <div className="card intro-card">
              <div className="card-body">
                <h4 className="card-title">Responsive UI with Bootstrap</h4>
                <p className="card-text">
                  This single-page application demonstrates how Bootstrap
                  components can be used inside a React environment to build
                  responsive and reusable user interfaces.
                </p>
                <button className="btn btn-outline-primary btn-sm">
                  Learn More
                </button>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card stats-card">
              <div className="card-body">
                <h6 className="text-muted">Technologies Used</h6>
                <span className="badge bg-primary me-2">React</span>
                <span className="badge bg-secondary me-2">Bootstrap</span>
                <span className="badge bg-success">Vite</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="row mb-4">
          {[
            "Reusable Components",
            "Responsive Layout",
            "Fast Development",
          ].map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="card feature-card">
                <div className="card-body">
                  <h6 className="card-title">{item}</h6>
                  <p className="card-text small text-muted">
                    Bootstrap provides pre-styled components that simplify UI
                    development in modern web applications.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        

        {/* Form Section */}
        <div className="card form-card">
          <div className="card-body">
            <h5 className="mb-3">User Feedback</h5>
            <form className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                />
              </div>
              <div className="col-md-6">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email Address"
                />
              </div>
              <div className="col-12">
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Feedback"
                ></textarea>
              </div>
              <div className="col-12">
                <button className="btn btn-primary px-4">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <small>Experiment-2.1 • React + Bootstrap</small>
      </footer>
    </div>
  );
}
