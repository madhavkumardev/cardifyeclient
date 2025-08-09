import React from 'react';
import { Card } from 'react-bootstrap';

const EarningCard = ({ icon, amount, title }) => {
  return (
    <Card className="text-center border-0 shadow-sm p-3">
      {icon}
      <div className="fw-bold fs-5">{amount}</div>
      <div className="text-muted small">{title}</div>
    </Card>
  );
};

export default EarningCard;
