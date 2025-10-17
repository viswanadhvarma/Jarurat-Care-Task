import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <h1>About Jarurat Care</h1>
      <p>
        Jarurat Care is a modern healthcare management platform dedicated to 
        streamlining patient record handling and hospital workflows. 
        We aim to empower healthcare providers with technology that saves time, 
        improves accuracy, and enhances the quality of patient care.
      </p>

      <div className="about-section">
        <h2>Who We Are</h2>
        <p>
          We are a team of healthcare and technology professionals passionate about 
          creating tools that make clinical data management easy and efficient. 
          Our platform bridges the gap between medical expertise and digital innovation.
        </p>
      </div>

      <div className="about-section">
        <h2>What We Do</h2>
        <ul>
          <li>Develop secure and scalable patient data management systems.</li>
          <li>Provide real-time access to medical records for healthcare providers.</li>
          <li>Ensure compliance with modern healthcare privacy standards.</li>
          <li>Offer analytics and insights to improve patient outcomes.</li>
        </ul>
      </div>

      <div className="about-section">
        <h2>Our Vision</h2>
        <p>
          To become a leading healthcare technology provider by enabling 
          smarter patient record systems that improve lives and simplify healthcare 
          administration for all.
        </p>
      </div>
    </div>
  );
};

export default About;
