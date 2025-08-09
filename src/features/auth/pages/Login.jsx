import React from 'react';
import { Container, Form, Row, Col, Card } from 'react-bootstrap';
import ButtonComp from '../../common/components/Button';
import ImageComp from '../../common/components/Image';
import InputFieldComp from '../../common/components/InputField';
import LinkComp from '../../common/components/LinkComp';
import LabelComp from '../../common/components/LabelComp';

// Config imports
import imageConfig from '../../../utils/imageConfig';
import buttonConfig from '../../../utils/buttonConfig';
import inputFieldConfig from '../../../utils/InpurFieldConfig';
import linkConfig from '../../../utils/linkConfig';
import paragraphLabelConfig from '../../../utils/paragraphLabelConfig';
import containerConfig from '../../../utils/containerConfig';
import CardConfig from '../../../utils/cardConfig';

const LoginPage = () => {
  // === Extract configurations ===
  const loginBtn = buttonConfig.login;
  const appTagLine = buttonConfig.cardifyeTagLine;
  const logoImage = imageConfig.logo;
  const loginInputFields = inputFieldConfig.login;
  const forgotPasswordLink = linkConfig.forgotPassword;
  const signupLink = linkConfig.signup;
  const paragraphLabel = paragraphLabelConfig.footerFixedLine;

  return (
    <Container className={containerConfig.loginContainer.className}>
      <Card
        className={CardConfig.authCard.className}
        style={CardConfig.authCard.style}
      >
        {/* === Logo Section === */}
        <div className="text-center mb-4">
          <ImageComp
            src={logoImage.src}
            style={logoImage.style}
            className={logoImage.className}
          />
        </div>

    
        <Form>
          {/* Dynamically render all input fields */}
          {Object.entries(loginInputFields).map(([key, field], index) => (
            <InputFieldComp
              key={index}
              type={field.type}
              placeholder={field.placeholder}
              className={field.className}
              style={field.style}
              icon={field.icon}
            />
          ))}

          {/* Remember Me & Links */}
          <Row className="mb-4">
          
            <Col className="text-start">
              <LinkComp
                label={signupLink.label}
                target={signupLink.target}
                className={signupLink.className}
                style={signupLink.style}
              />
            </Col>
            <Col className="text-end">
              <LinkComp
                label={forgotPasswordLink.label}
                target={forgotPasswordLink.target}
                className={forgotPasswordLink.className}
                style={forgotPasswordLink.style}
              />
            </Col>
          </Row>

          {/* Login Button */}
          <div className="text-center mb-4">
            <ButtonComp
              type={loginBtn.type}
              label={loginBtn.label}
              style={loginBtn.style}
              onClick={loginBtn.onClick}
            />
          </div>
        </Form>

        {/* === Footer Developer Label === */}
        <div className="text-center mt-3">
          <LabelComp label={paragraphLabel.label} />
        </div>
      </Card>
    </Container>
  );
};

export default LoginPage;
