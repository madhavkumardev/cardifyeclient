import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaDownload, FaChartLine } from "react-icons/fa";
import TargetUrlConfig from "../../../../utils/targetUrlConfig";

import 'animate.css';

const AnimatedNavbar = () => {
  return (
    <Navbar expand="lg" bg="white"  sticky="top" className="shadow-sm animate__animated animate__fadeInDown">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img
            src="https://cardifye.com/app/assets/img/logo/cardifye1.png"
            height="40"
            alt="Cardifye Logo"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to={TargetUrlConfig.defaultPage}>Home</Nav.Link>
            <Nav.Link as={Link} to={TargetUrlConfig.products}>Products</Nav.Link>
            <Nav.Link as={Link} to={TargetUrlConfig.creditCard}>Credit Cards</Nav.Link>
            <Nav.Link as={Link} to={TargetUrlConfig.loans}>Loans</Nav.Link>
            <Nav.Link as={Link} to={TargetUrlConfig.aboutUs}>About</Nav.Link>
            <Nav.Link as={Link} to={TargetUrlConfig.blog}>Blog</Nav.Link>
          </Nav>
          <div className="d-flex gap-2">
            <Button variant="outline-primary" href="https://cardifye.com/login.php">Login</Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AnimatedNavbar;
