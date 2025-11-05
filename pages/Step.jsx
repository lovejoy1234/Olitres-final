import React, { useState } from "react";
import Container from "react-bootstrap/Container";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

const Step = () => {
  const steps = [
    { id: 1, stepNumber: 1, description: "Boil water and add pasta." },
    { id: 2, stepNumber: 1, description: "Fry bacon until crispy." },
    {
      id: 3,
      stepNumber: 1,
      description: "Mix eggs, cheese, and pepper together.",
    },
  ];

  // Modal state
  const [show, setShow] = useState(false);
  const [selectedStep, setSelectedStep] = useState(null);

  // Open modal with selected step
  const handleShow = (step) => {
    setSelectedStep(step);
    setShow(true);
  };

  // Close modal
  const handleClose = () => {
    setShow(false);
    setSelectedStep(null);
  };

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">Cooking Steps 🍳</h2>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Step #</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {steps.map((step) => (
            <tr key={step.id}>
              <td>{step.id}</td>
              <td>{step.stepNumber}</td>
              <td>{step.description}</td>
              <td>
                <Button
                  variant="info"
                  size="sm"
                  onClick={() => handleShow(step)}
                >
                  View
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Modal for step details */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Step Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedStep ? (
            <div>
              <p>
                <strong>ID:</strong> {selectedStep.id}
              </p>
              <p>
                <strong>Step Number:</strong> {selectedStep.stepNumber}
              </p>
              <p>
                <strong>Description:</strong> {selectedStep.description}
              </p>
            </div>
          ) : (
            <p>No step selected.</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Step;
