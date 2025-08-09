import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
} from "react-bootstrap";
import {
  FaRobot,
  FaShieldAlt,
  FaBolt,
} from "react-icons/fa";
import AnimatedNavbar from "../components/common/Navbar";
import sampleCards from "../../../utils/creditCardsconfig";
import ApiConfig from "../../../config/apiConfig";
import axios from "axios";
import "animate.css";
import "./CreditCard.css"; // <-- Import premium styling

const CreditCardPage = () => {
  const [goal, setGoal] = useState("");
  const [salary, setSalary] = useState("");
  const [results, setResults] = useState([]);

  const [data, setData] = useState([]);
  const [loading, setLoadning] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoadning(true);
    axios
      .get(ApiConfig.creditCardBaseUrl)
      .then((response) => {
        setData(response.data);
        setLoadning(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoadning(false);
      });
  }, []);

  const handleAISuggest = () => {
    const filtered = sampleCards.filter(
      (card) =>
        parseInt(salary) >= card.minSalary &&
        card.tags.some((tag) =>
          tag.toLowerCase().includes(goal.toLowerCase())
        )
    );
    setResults(filtered);
  };

  return (
    <div style={{ backgroundColor: "#f9fafe", minHeight: "100vh" }}>
      <AnimatedNavbar />

      {/* Hero Section */}
      <Container fluid className="py-5 px-lg-5" style={{ background: "linear-gradient(to right, #f0f4ff, #ffffff)" }}>
        <Row className="align-items-center justify-content-center">
          <Col md={6}>
            <div className="animate__animated animate__fadeInLeft">
              <h1 className="fw-bold mb-3" style={{
                fontSize: "2.2rem",
                background: "linear-gradient(to right, #007bff, #6f42c1)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>
                Smart AI Suggestions<br />for the Right Credit Card
              </h1>
              <p className="text-muted" style={{ fontSize: "1rem", maxWidth: "500px" }}>
                🚀 Get personalized card recommendations based on your <strong>salary</strong> and <strong>goals</strong>. Fast, Secure & AI-Powered.
              </p>
            </div>
          </Col>

          <Col md={6}>
            <div className="p-4 shadow-lg rounded-4 glass-card animate__animated animate__fadeInRight">
              <h5 className="fw-semibold text-center mb-3">🎯 Enter Details to Match Best Cards</h5>
              <Form className="d-flex flex-column gap-3">
                <Form.Control
                  size="sm"
                  type="number"
                  placeholder="Your Salary (₹)"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                />
                <Form.Control
                  size="sm"
                  type="text"
                  placeholder="Goal (travel, cashback, fuel...)"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                />
                <Button
                  size="sm"
                  variant="primary"
                  className="w-100"
                  onClick={handleAISuggest}
                >
                  <FaRobot className="me-2" />
                  Suggest Cards
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>

      {/* AI Suggested Cards */}
      {results.length > 0 && (
        <Container className="py-5">
          <h5 className="fw-bold mb-4 text-center">🔎 AI Suggestions for You</h5>
          <Row className="g-4 justify-content-center">
            {results.map((card) => (
              <Col md={6} lg={4} key={card.id}>
                <Card className="credit-card-premium">
                  <div className="credit-card-chip"></div>
                  <div className="credit-card-number">**** **** **** {card.id.slice(-4)}</div>
                  <div className="credit-card-name">{card.name}</div>
                  <div className="credit-card-expiry">Valid Thru: 11/28</div>
                  <Button
                    href={card.applyUrl}
                    size="sm"
                    className="w-100 card-apply-btn"
                  >
                    Apply Now
                  </Button>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      )}

      {/* All Cards Section */}
      <Container className="py-5">
        <h5 className="fw-bold mb-4 text-center">💳 Explore All Cards</h5>
        <Row className="g-4">
          {sampleCards.map((card) => (
            <Col md={6} lg={4} key={card.id}>
              <Card className="h-100 shadow-sm border-0 rounded-3 p-2">
                <Card.Body>
                  <Card.Title className="fw-semibold fs-6 mb-2">{card.name}</Card.Title>
                  <div className="small text-muted mb-2">
                    <strong>Min Salary:</strong> ₹{card.minSalary}
                  </div>
                  <div className="small text-muted mb-2">
                    <strong>Benefits:</strong> {card.rewardCategory}
                  </div>
                  <div className="small text-muted mb-3">
                    <strong>Tags:</strong> {card.tags.join(", ")}
                  </div>
                  <Button
                    variant="outline-primary"
                    href={card.applyUrl}
                    size="sm"
                    className="w-100"
                  >
                    Know More
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Trust Section */}
      <Container className="text-center py-5 bg-white border-top">
        <Row className="g-4 justify-content-center">
          <Col md={4}>
            <FaShieldAlt className="text-primary fs-3 mb-2" />
            <h6>Secure</h6>
            <p className="small text-muted">End-to-end encrypted and privacy-focused.</p>
          </Col>
          <Col md={4}>
            <FaBolt className="text-primary fs-3 mb-2" />
            <h6>Instant Matching</h6>
            <p className="small text-muted">Get top cards in seconds using AI.</p>
          </Col>
          <Col md={4}>
            <FaRobot className="text-primary fs-3 mb-2" />
            <h6>Smart & Reliable</h6>
            <p className="small text-muted">Constantly learning to improve suggestions.</p>
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <div className="text-center py-3 bg-light border-top">
        <small className="text-muted">
          © {new Date().getFullYear()} <strong>Cardifye</strong> – India’s AI Credit Card Advisor
        </small>
      </div>
    </div>
  );
};

export default CreditCardPage;
