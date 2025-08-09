import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Navbar,
  Nav,
  Button,
} from "react-bootstrap";
import { FaCreditCard, FaMoneyCheckAlt, FaRobot, FaUsers,FaChartLine } from "react-icons/fa";
import AnimatedNavbar from "../components/common/Navbar";


const ProductPage = () => {
  return (
    <div style={{ backgroundColor: "#f9fafe", minHeight: "100vh" }}>
      {/* Header */}
       <AnimatedNavbar/>

      {/* Products Section */}
      <Container className="py-5">
        <h2 className="text-center fw-bold mb-5">Our AI-Driven Products</h2>
        <Row className="g-4">
          <Col md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <FaCreditCard className="text-primary fs-3 mb-3" />
                <Card.Title>Smart Credit Card Finder</Card.Title>
                <Card.Text>
                  Use AI to compare, filter, and apply for the best credit cards
                  based on your income, spending habits, and preferences.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <FaMoneyCheckAlt className="text-primary fs-3 mb-3" />
                <Card.Title>Loan Intelligence</Card.Title>
                <Card.Text>
                  AI suggests the most optimal personal and business loan options
                  with approval probability and EMI estimation.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <FaRobot className="text-primary fs-3 mb-3" />
                <Card.Title>Lead AI CRM</Card.Title>
                <Card.Text>
                  Automatically capture, qualify, and assign leads using our
                  AI-powered CRM engine for higher sales conversion.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <FaUsers className="text-primary fs-3 mb-3" />
                <Card.Title>Customer Journey Mapping</Card.Title>
                <Card.Text>
                  Visualize and personalize every customer's financial journey
                  using behavioral data and AI insights.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <FaRobot className="text-primary fs-3 mb-3" />
                <Card.Title>SmartPay Engine</Card.Title>
                <Card.Text>
                  Automate payouts, commissions, and settlement processes with
                  Cardifye’s seamless smart payment engine.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <FaChartLine className="text-primary fs-3 mb-3" />
                <Card.Title>AI Analytics Dashboard</Card.Title>
                <Card.Text>
                  Get real-time insights, forecast revenues, and optimize user
                  experience with smart dashboards.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <div className="text-center py-4 bg-light border-top">
        <small>
          © {new Date().getFullYear()} <strong>Cardifye</strong>. Built with AI.
        </small>
      </div>
    </div>
  );
};

export default ProductPage;
