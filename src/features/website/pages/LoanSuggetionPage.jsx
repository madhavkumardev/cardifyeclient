import React, { useState } from "react";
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
import loanProducts from "../../../utils/loanProductsConfig";
import "animate.css";

const LoanSuggestionPage = () => {
  const [goal, setGoal] = useState("");
  const [income, setIncome] = useState("");
  const [results, setResults] = useState([]);

  const handleLoanSuggest = () => {
    const filtered = loanProducts.filter(
      (loan) =>
        parseInt(income) >= loan.minIncome &&
        loan.tags.some((tag) => tag.toLowerCase().includes(goal.toLowerCase()))
    );
    setResults(filtered);
  };

  return (
    <div style={{ backgroundColor: "#f9fafe", minHeight: "100vh" }}>
      <AnimatedNavbar />

      {/* Hero Section */}
      <Container fluid className="py-5 px-lg-5" style={{ background: "linear-gradient(to right, #f0f4ff, #ffffff)" }}>
        <Row className="align-items-center justify-content-center">
          <Col md={6} className="mb-4 mb-md-0">
            <div className="animate__animated animate__fadeInLeft">
              <h1 className="fw-bold mb-3" style={{ fontSize: "2.2rem", background: "linear-gradient(to right, #007bff, #6f42c1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Get the Best Loan for Your Needs
              </h1>
              <p className="text-muted" style={{ fontSize: "1rem", maxWidth: "500px" }}>
                🎯 Personalized AI suggestions for personal, home, education, and business loans based on your income and goal.
              </p>
            </div>
          </Col>
          <Col md={6}>
            <div className="p-4 shadow-lg rounded-4 glass-card animate__animated animate__fadeInRight">
              <h5 className="fw-semibold text-center mb-3">🔍 Enter Details to Find the Best Loan</h5>
              <Form className="d-flex flex-column gap-3">
                <Form.Control
                  size="sm"
                  type="number"
                  placeholder="Your Monthly Income (₹)"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                />
                <Form.Control
                  size="sm"
                  type="text"
                  placeholder="Loan Purpose (education, personal, home...)"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                />
                <Button size="sm" variant="primary" className="w-100" onClick={handleLoanSuggest}>
                  <FaRobot className="me-2" /> Suggest Loans
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>

      {/* AI Results */}
      {results.length > 0 && (
        <Container className="pb-5">
          <h5 className="fw-bold mb-3 text-center">🤖 AI Recommended Loan Options</h5>
          <Row className="g-3">
            {results.map((loan) => (
              <Col md={6} lg={4} key={loan.id}>
                <Card className="shadow-sm h-100 border-0 rounded-3 p-2">
                  <Card.Body>
                    <Card.Title className="fw-semibold fs-6 mb-2">{loan.name}</Card.Title>
                    <div className="small text-muted mb-2">
                      <strong>Min Income:</strong> ₹{loan.minIncome}
                    </div>
                    <div className="small text-muted mb-2">
                      <strong>Interest Rate:</strong> {loan.interestRate}%
                    </div>
                    <div className="small text-muted mb-3">
                      <strong>Tags:</strong> {loan.tags.join(", ")}
                    </div>
                    <Button href={loan.applyUrl} variant="success" size="sm" className="w-100">
                      Apply Now
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      )}

      {/* Footer */}
      <Container className="text-center py-5 bg-white border-top">
        <Row className="g-4 justify-content-center">
          <Col md={4}>
            <FaShieldAlt className="text-primary fs-3 mb-2" />
            <h6>Secure Process</h6>
            <p className="small text-muted">Your data is private and protected.</p>
          </Col>
          <Col md={4}>
            <FaBolt className="text-primary fs-3 mb-2" />
            <h6>Fast Approval</h6>
            <p className="small text-muted">Get instant suggestions and fast approval.</p>
          </Col>
          <Col md={4}>
            <FaRobot className="text-primary fs-3 mb-2" />
            <h6>AI Matched</h6>
            <p className="small text-muted">Backed by data and AI intelligence.</p>
          </Col>
        </Row>
      </Container>

      <div className="text-center py-3 bg-light border-top">
        <small className="text-muted">
          © {new Date().getFullYear()} <strong>Cardifye</strong> – Your AI Loan Matchmaker
        </small>
      </div>
    </div>
  );
};

export default LoanSuggestionPage;
