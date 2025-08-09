import { ProgressBar } from 'react-bootstrap';

const ProgressBarC = ({ bank, progress }) => {
  return (
    <div className="mb-2">
      <div className="d-flex justify-content-between">
        <span>{bank}</span>
        <span>{progress}</span>
      </div>
      <ProgressBar now={parseInt(progress)} variant="info" animated />
    </div>
  );
};

export default ProgressBarC;
