import React from 'react';
import { Container, Form } from 'react-bootstrap';
import InputFieldConfig from '../../../utils/InpurFieldConfig';
import InputFieldComp from '../../common/components/InputField';
import { Link } from 'react-router-dom';

const SignupCardPage = () => {
  // Get signup input field data from config
  const signupData = InputFieldConfig["signUp"];

  return (
    <Container className="py-5">
      {/* Back + Login Row (if needed) */}
      
      <Form>
        {Object.entries(signupData).map(([key, field], index) => (
          <InputFieldComp
              key={index}
              type={field.type}
              placeholder={field.placeholder}
              className={field.className}
              style={field.style}
              icon={field.icon}
            />
        ))}
      </Form>
    </Container>
  );
};

export default SignupCardPage;
