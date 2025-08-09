import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { FaDownload, FaRobot, FaCreditCard, FaChartLine } from "react-icons/fa";
import { Link } from "react-router-dom";
import AnimatedNavbar from "../components/common/Navbar";
import "animate.css";
import "./IndexPage.css"; // 💡 Import custom CSS

const IndexPage = () => {
  return (
    <div style={{ backgroundColor: "#f9fafe", minHeight: "100vh" }}>
      {/* Navbar */}
      <AnimatedNavbar />

      {/* Hero Section with 360 Video Background */}
      <div className="hero-section">
        {/* Background Video */}
        <video
          src="https://cardifye.com/c.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="hero-video"
        />

        {/* Overlay Content */}
        <div className="d-flex flex-column justify-content-center align-items-center text-center hero-overlay">
          <h1 className="fw-bold animate__animated animate__fadeInDown" style={{ fontSize: "3rem" }}>
            Explore the Future with <span style={{ color: "#8A2BE2" }}>Cardifye</span>
          </h1>
          <p className="lead animate__animated animate__zoomIn animate__delay-1s" style={{ maxWidth: "700px" }}>
            India’s first AI-powered finance assistant for credit cards, loans,
            leads & payouts — all in one intelligent dashboard.
          </p>
          <Button
            variant="light"
            size="lg"
            className="mt-4 animate__animated animate__fadeInUp animate__delay-2s"
            href="#features"
          >
            <FaDownload className="me-2" /> Download App
          </Button>
        </div>
      </div>

      {/* Features Section */}
      <Container className="py-5 mt-4" id="features">
        <h2 className="text-center mb-5 fw-bold">How Cardifye Helps You</h2>
        <Row className="g-4">
          <Col md={4}>
            <div className="p-4 border rounded shadow-sm bg-white h-100">
              <h5 className="fw-bold">
                <FaRobot className="me-2 text-primary" />
                AI Card Matching
              </h5>
              <p>
                Recommends the perfect credit card based on your lifestyle,
                income, and spending habits.
              </p>
            </div>
          </Col>

          <Col md={4}>
            <div className="p-4 border rounded shadow-sm bg-white h-100">
              <h5 className="fw-bold">
                <FaCreditCard className="me-2 text-primary" />
                Smart Loan Assistance
              </h5>
              <p>
                Suggests best-fit loans with instant eligibility check and real-time tracking.
              </p>
            </div>
          </Col>

          <Col md={4}>
            <div className="p-4 border rounded shadow-sm bg-white h-100">
              <h5 className="fw-bold">
                <FaChartLine className="me-2 text-primary" />
                Growth Analytics
              </h5>
              <p>
                Visualize user behavior, performance, and lead data using AI insights.
              </p>
            </div>
          </Col>
        </Row>

        <Row className="g-4 mt-4">
          <Col md={4}>
            <div className="p-4 border rounded shadow-sm bg-white h-100">
              <h5 className="fw-bold">Lead CRM & Automation</h5>
              <p>
                Assign and manage leads with automated alerts and smart segmentation.
              </p>
            </div>
          </Col>

          <Col md={4}>
            <div className="p-4 border rounded shadow-sm bg-white h-100">
              <h5 className="fw-bold">SmartPay & Payouts</h5>
              <p>
                Schedule payouts with rule-based logic for vendors, agents, and clients.
              </p>
            </div>
          </Col>

          <Col md={4}>
            <div className="p-4 border rounded shadow-sm bg-white h-100">
              <h5 className="fw-bold">Seamless User Experience</h5>
              <p>
                Intuitive UI for mobile and desktop—smooth journey from signup to earnings.
              </p>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <div className="text-center py-4 bg-light border-top">
        <small>
          © {new Date().getFullYear()} <strong>Cardifye</strong>. All rights reserved. | Built in India 🇮🇳
        </small>
      </div>
    </div>
  );
};

export default IndexPage;
