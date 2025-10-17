import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <section className="hero-section">
        <h1>Welcome to Jarurat Care</h1>
        <p>
          Your trusted digital healthcare partner — where technology meets compassion. 
          Jarurat Care helps hospitals, clinics, and doctors manage patient records 
          efficiently, ensuring seamless access to health information anytime, anywhere.
        </p>
      </section>

      <section className="features-section">
        <h2>Our Core Services</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Patient Management</h3>
            <p>
              Keep track of patient histories, appointments, and health progress 
              with an easy-to-use dashboard designed for efficiency.
            </p>
          </div>

          <div className="feature-card">
            <h3>Secure Health Data</h3>
            <p>
              We prioritize your privacy. All data is securely managed and stored, 
              ensuring compliance with healthcare data standards.
            </p>
          </div>

          <div className="feature-card">
            <h3>Real-Time Access</h3>
            <p>
              Doctors and staff can instantly access records from anywhere, 
              reducing delays and improving care quality.
            </p>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <h2>Our Mission</h2>
        <p>
          To simplify healthcare record management through smart, reliable, 
          and accessible digital solutions that empower both healthcare 
          professionals and patients.
        </p>
      </section>
    </div>
  );
};

export default Home;
