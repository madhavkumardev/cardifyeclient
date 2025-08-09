import React, { useState } from 'react';
import { Container, Form, Button, Card } from 'react-bootstrap';
import { FaEnvelope, FaArrowLeft } from 'react-icons/fa';

const ForgotPasswordPage = () => {
  const [emailOrMobile, setEmailOrMobile] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (emailOrMobile) {
      alert('Reset link sent to your email or phone!');
      // You can call API here
    }
  };

  return (
    <Container className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <Card className="shadow p-4" style={{ width: '100%', maxWidth: '400px', borderRadius: '20px' }}>
        
        {/* Logo */}
        <div className="text-center mb-3">
          <img
            src="https://cardifye.com/app/assets/img/logo/cardifye1.png"
            alt="Cardifye Logo"
            style={{ height: '60px' }}
          />
        </div>

        {/* Back Link */}
        <div className="mb-3 text-start">
          <a href="/login" className="text-decoration-none text-primary fw-semibold">
            <FaArrowLeft className="me-1" /> Back to Login
          </a>
        </div>

        {/* Heading */}
        <h5 className="text-center mb-3 fw-bold">Forgot Password?</h5>
        <p className="text-center text-muted mb-4" style={{ fontSize: '14px' }}>
          Enter your registered email or mobile number to receive a reset link.
        </p>

        {/* Form */}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-4 position-relative">
            <FaEnvelope className="position-absolute" style={{ top: '50%', left: '10px', transform: 'translateY(-50%)', color: '#007bff' }} />
            <Form.Control
              type="text"
              placeholder="Email or Mobile Number"
              value={emailOrMobile}
              onChange={(e) => setEmailOrMobile(e.target.value)}
              required
              style={{ paddingLeft: '40px', borderRadius: '8px' }}
            />
          </Form.Group>

          <Button
            type="submit"
            className="w-100"
            style={{
              backgroundColor: '#007bff',
              border: 'none',
              padding: '10px',
              fontWeight: 'bold',
              borderRadius: '8px'
            }}
          >
            Send Reset Link
          </Button>
        </Form>

      </Card>
    </Container>
  );
};

export default ForgotPasswordPage;
