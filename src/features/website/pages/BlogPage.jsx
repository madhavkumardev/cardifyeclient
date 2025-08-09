import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import AnimatedNavbar from "../components/common/Navbar";
import { FaCalendarAlt, FaRobot, FaArrowRight } from "react-icons/fa";
import "animate.css";
// Sample blog data
const blogData = [
  {
    id: 1,
    title: "How AI is Transforming Credit Card Recommendations",
    date: "August 10, 2025",
    summary: "Explore how artificial intelligence is reshaping how users select the best credit cards based on income, habits, and goals.",
    image: "https://bernardmarr.com/wp-content/uploads/2023/04/The-Evolution-Of-AI_-Transforming-The-World-One-Algorithm-At-A-Time-1.jpg",
    link: "https://cardifye.com/",
  },
  {
    id: 2,
    title: "Top 5 Loan Myths Debunked by Cardifye AI",
    date: "August 2, 2025",
    summary: "Still afraid to take a loan? Learn the top myths that AI can help you bust today with smarter insights.",
    image: "https://media.istockphoto.com/id/1703899318/photo/home-appraisal.jpg?s=612x612&w=0&k=20&c=SprN3VwR1F_y9tSZ94SlgU8YTugHlQN_sh4BZELvP1c=",
    link: "https://cardifye.com/",
  },
  {
    id: 3,
    title: "Smart Budgeting in 2025 – The AI Way",
    date: "July 26, 2025",
    summary: "Discover AI-powered budgeting tips to save better, spend smarter, and plan your financial future.",
    image: "https://assets.futuregenerali.in/blogs-image/travel/five-quick-and-effective-tips-for-smart-budgeting.jpeg",
    link: "https://cardifye.com/",
  },
];

const BlogPage = () => {
  return (
    <div style={{ backgroundColor: "#f4f7fc", minHeight: "100vh" }}>
      <AnimatedNavbar />

      {/* Hero Section */}
      <Container className="text-center py-5">
        <h2 className="fw-bold animate__animated animate__fadeInDown">
          Explore the <span className="text-primary">Cardifye Blog</span>
        </h2>
        <p className="text-muted" style={{ fontSize: "0.95rem" }}>
          Stay updated with the latest in credit, loans, AI tools, and smart money tips.
        </p>
      </Container>

      {/* Blog Cards */}
      <Container className="pb-5">
        <Row className="g-4">
          {blogData.map((blog) => (
            <Col md={6} lg={4} key={blog.id}>
              <Card className="h-100 shadow-sm border-0 rounded-4 animate__animated animate__fadeInUp">
                <Card.Img variant="top" src={blog.image} alt={blog.title} />
                <Card.Body>
                  <h6 className="fw-semibold mb-2">{blog.title}</h6>
                  <div className="text-muted small mb-2">
                    <FaCalendarAlt className="me-1" /> {blog.date}
                  </div>
                  <p className="small text-muted mb-3">{blog.summary}</p>
                  <Button
                    href={blog.link}
                    variant="primary"
                    size="sm"
                    className="w-100"
                  >
                    Read More <FaArrowRight className="ms-1" />
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Footer */}
      <div className="text-center py-3 bg-light border-top">
        <small className="text-muted">
          © {new Date().getFullYear()} <strong>Cardifye Blog</strong> – AI meets Finance.
        </small>
      </div>
    </div>
  );
};

export default BlogPage;
