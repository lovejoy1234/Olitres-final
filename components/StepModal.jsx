import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const StepModal = ({ show, handleClose, handleSave, selectedStep }) => {
  const [formData, setFormData] = useState({ StepNumber: "", Description: "" });
  useEffect(() => {
    if (selectedStep) setFormData(selectedStep);
  }, [selectedStep]);
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = () => {
    handleSave(formData);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>{selectedStep ? "Edit" : "Add"} Step</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group>
            <Form.Label>Step Number</Form.Label>
            <Form.Control
              type="number"
              name="StepNumber"
              value={formData.StepNumber}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Description</Form.Label>
            <Form.Control
              name="Description"
              value={formData.Description}
              onChange={handleChange}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={handleClose}>Cancel</Button>
        <Button variant="primary" onClick={handleSubmit}>
          Save
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default StepModal;
