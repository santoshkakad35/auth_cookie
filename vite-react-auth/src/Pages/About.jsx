import React from 'react';
import '../styles/components.css';

const About = () => {
  return (
    <div className="page-container">
      <div className="about-container">
        <h1>About AuthApp</h1>
        
        <div className="about-content">
          <section className="about-section">
            <h2>Our Mission</h2>
            <p>
              AuthApp provides a robust, secure, and user-friendly authentication 
              system built with modern web technologies. We believe in making 
              security accessible without compromising on user experience.
            </p>
          </section>

          <section className="about-section">
            <h2>Technology Stack</h2>
            <div className="tech-stack">
              <div className="tech-item">
                <h4>Backend</h4>
                <ul>
                  <li>Django & Django REST Framework</li>
                  <li>Cookie-based Session Authentication</li>
                  <li>SQLite Database</li>
                </ul>
              </div>
              <div className="tech-item">
                <h4>Frontend</h4>
                <ul>
                  <li>React 18</li>
                  <li>React Router DOM</li>
                  <li>Axios for API calls</li>
                  <li>Context API for State Management</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Security Features</h2>
            <ul className="security-features">
              <li>✅ Email verification with OTP</li>
              <li>✅ CSRF token protection</li>
              <li>✅ Secure cookie handling</li>
              <li>✅ Password validation</li>
              <li>✅ Session management</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;