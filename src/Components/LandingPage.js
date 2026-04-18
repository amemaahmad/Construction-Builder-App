import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/LandingPage.css";
import heroImage from "../assets/hero.jpg";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">🏗️ BuildBoard</h1>
        <div className="nav-buttons">
          <button
            className="btn-outline"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
          <button
            className="btn-solid"
            onClick={() => navigate("/register")}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h2>Revolutionize Construction Management</h2>
          <p>
            Transform your construction projects with intelligent tracking,
            real-time collaboration, and data-driven insights. From blueprint
            to completion, manage everything in one powerful platform.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat">
              <span className="stat-number">98%</span>
              <span className="stat-label">On-Time Delivery</span>
            </div>
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
          </div>
          <div className="hero-buttons">
            <button
              className="btn-solid big"
              onClick={() => navigate("/register")}
            >
              Start Building Today
            </button>
            <button
              className="btn-outline big"
              onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Features
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="Modern Construction Management" />
          <div className="hero-badge">
            <span>🚀 Trusted by Industry Leaders</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="section-header">
          <h2>Powerful Features for Modern Construction</h2>
          <p>Everything you need to manage construction projects efficiently</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Real-Time Analytics</h3>
            <p>Track project progress, costs, and performance with live dashboards and comprehensive reporting.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Team Collaboration</h3>
            <p>Connect engineers, managers, and clients with integrated communication and task management.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>Smart Task Management</h3>
            <p>Organize tasks, track milestones, and manage deadlines with intelligent priority systems.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Mobile Access</h3>
            <p>Access your projects anywhere with our responsive mobile interface and offline capabilities.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Compliant</h3>
            <p>Enterprise-grade security with OSHA compliance tracking and data protection standards.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI-Powered Insights</h3>
            <p>Get predictive analytics and recommendations to optimize project timelines and budgets.</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="section-header">
          <h2>How BuildBoard Works</h2>
          <p>Simple steps to transform your construction management</p>
        </div>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">01</div>
            <h3>Sign Up & Set Up</h3>
            <p>Create your account and import existing projects or start fresh with our intuitive project setup wizard.</p>
          </div>
          <div className="step">
            <div className="step-number">02</div>
            <h3>Invite Your Team</h3>
            <p>Add engineers, managers, and stakeholders with role-based permissions and instant notifications.</p>
          </div>
          <div className="step">
            <div className="step-number">03</div>
            <h3>Track & Monitor</h3>
            <p>Use real-time dashboards to monitor progress, costs, and quality metrics across all your projects.</p>
          </div>
          <div className="step">
            <div className="step-number">04</div>
            <h3>Scale & Succeed</h3>
            <p>Grow your business with detailed analytics, automated reporting, and continuous improvement insights.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="section-header">
          <h2>What Our Clients Say</h2>
          <p>Join thousands of satisfied construction professionals</p>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <p>"BuildBoard transformed how we manage our construction projects. The real-time tracking and team collaboration features saved us countless hours and improved our delivery times significantly."</p>
            </div>
            <div className="testimonial-author">
              <div className="author-avatar">👨‍💼</div>
              <div className="author-info">
                <h4>Sarah Ahad</h4>
                <span>Project Manager, Metro Construction</span>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-content">
              <p>"As a site engineer, having all project information in one place with mobile access has been a game-changer. The bug tracking and document management features are exceptional."</p>
            </div>
            <div className="testimonial-author">
              <div className="author-avatar">👷‍♂️</div>
              <div className="author-info">
                <h4>Amema Ahmad</h4>
                <span>Senior Engineer, Urban Builders</span>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-content">
              <p>"The analytics and reporting capabilities helped us identify bottlenecks and optimize our processes. Our profit margins improved by 25% in the first quarter alone."</p>
            </div>
            <div className="testimonial-author">
              <div className="author-avatar">👩‍💼</div>
              <div className="author-info">
                <h4>Tayyaba Amjad</h4>
                <span>Operations Director, Summit Contractors</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your Construction Business?</h2>
          <p>Join over 500+ construction professionals who trust BuildBoard for their project management needs.</p>
          <div className="cta-buttons">
            <button
              className="btn-solid big"
              onClick={() => navigate("/register")}
            >
              Start Free Trial
            </button>
            <button
              className="btn-outline big"
              onClick={() => navigate("/login")}
            >
              Sign In
            </button>
          </div>
          <div className="cta-features">
            <span>✓ No credit card required</span>
            <span>✓ 14-day free trial</span>
            <span>✓ Cancel anytime</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>🏗️ BuildBoard</h3>
            <p>Revolutionizing construction management with intelligent technology and real-time collaboration.</p>
          </div>
          <div className="footer-section">
            <h4>Product</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#security">Security</a></li>
              <li><a href="#integrations">Integrations</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#docs">Documentation</a></li>
              <li><a href="#status">System Status</a></li>
              <li><a href="#feedback">Feedback</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 BuildBoard. All rights reserved. | <a href="#privacy">Privacy Policy</a> | <a href="#terms">Terms of Service</a></p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
