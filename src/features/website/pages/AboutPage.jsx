import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import AnimatedNavbar from "../components/common/Navbar";
import {
  FaBuilding,
  FaRobot,
  FaBolt,
  FaShieldAlt,
  FaLink,
  FaArrowRight,
} from "react-icons/fa";
import "animate.css";

const AboutPage = () => {
  return (
    <div style={{ backgroundColor: "#f4f7fc", minHeight: "100vh" }}>
      <AnimatedNavbar />

      {/* Hero Section */}
      <Container className="text-center py-5">
        <h2 className="fw-bold mb-2 animate__animated animate__fadeInDown">
          Empowering Finance with <span className="text-primary">Cardifye AI</span>
        </h2>
        <p className="text-muted" style={{ fontSize: "0.95rem" }}>
          Smarter decisions. Simpler choices. Cardifye is your AI-powered assistant for credit cards, loans & financial automation.
        </p>
      </Container>

      {/* Main Card – About Cardifye */}
      <Container className="pb-4">
        <Row className="justify-content-center">
          <Col md={10} lg={9}>
            <Card className="shadow-lg border-0 rounded-4 bg-white p-4 animate__animated animate__fadeInUp">
              <Card.Body>
                <h5 className="fw-semibold text-primary mb-3">
                  <FaRobot className="me-2" />
                  What is Cardifye?
                </h5>
                <p className="text-muted small mb-3">
                  Cardifye is a futuristic platform that helps users compare, choose, and apply for the best <strong>credit cards</strong> and <strong>loans</strong> using advanced AI recommendations.
                </p>
                <p className="text-muted small mb-3">
                  We understand your income, lifestyle, and financial goals — and guide you to the right products with instant approvals and smart filtering.
                </p>
                <p className="text-muted small mb-0">
                  <strong>Cardifye</strong> is proudly developed and operated under the umbrella of <strong>Sribalaji Callnet Pvt. Ltd.</strong>
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Key Features */}
      <Container className="py-5">
        <Row className="g-4 text-center">
          <Col md={4}>
            <div className="p-4 bg-white shadow rounded-4 h-100">
              <FaBolt className="text-primary fs-2 mb-2" />
              <h6 className="fw-bold mb-1">AI-Powered Decisions</h6>
              <p className="small text-muted">
                Real-time credit & loan suggestions backed by smart algorithms.
              </p>
            </div>
          </Col>
          <Col md={4}>
            <div className="p-4 bg-white shadow rounded-4 h-100">
              <FaShieldAlt className="text-primary fs-2 mb-2" />
              <h6 className="fw-bold mb-1">Secure & Trusted</h6>
              <p className="small text-muted">
                Bank-grade encryption with 100% data privacy & compliance.
              </p>
            </div>
          </Col>
          <Col md={4}>
            <div className="p-4 bg-white shadow rounded-4 h-100">
              <FaRobot className="text-primary fs-2 mb-2" />
              <h6 className="fw-bold mb-1">Built with AI</h6>
              <p className="small text-muted">
                Self-learning models improve user experience and approvals.
              </p>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Sribalaji Callnet Info */}
      <Container className="py-5 text-center">
        <h5 className="fw-bold mb-3">
          <FaBuilding className="me-2 text-secondary" />
          About Sribalaji Callnet Pvt. Ltd.
        </h5>
        <p className="text-muted small mb-3">
          The parent company of Cardifye — Sribalaji Callnet Pvt. Ltd. — is a leader in BPO, tech-driven automation, CRM solutions, WhatsApp marketing tools, and digital infrastructure for SMEs and startups.
        </p>
        <Button
          variant="outline-dark"
          size="sm"
          href="https://balajicallnet.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLink className="me-2" />
          Visit SribalajiCallnet.com
        </Button>
      </Container>

      {/* Call to Share */}
      <Container className="pb-5 text-center">
        <h6 className="text-primary fw-semibold mb-2">
          Know a business that needs automation?
        </h6>
        <Button
          variant="success"
          size="sm"
          href="https://balajicallnet.com"
          target="_blank"
        >
          <FaArrowRight className="me-2" />
          Share SribalajiCallnet.com
        </Button>
      </Container>

      {/* Footer */}
      <div className="text-center py-3 bg-light border-top">
        <small className="text-muted">
          © {new Date().getFullYear()} <strong>Cardifye</strong> – A product of Sribalaji Callnet Pvt. Ltd.
        </small>
      </div>
    </div>
  );
};

export default AboutPage;
