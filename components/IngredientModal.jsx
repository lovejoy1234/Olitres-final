import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const IngredientModal = ({
  show,
  handleClose,
  handleSave,
  selectedIngredient,
}) => {
  const [formData, setFormData] = useState({ Name: "", Quantity: "" });
  useEffect(() => {
    if (selectedIngredient) setFormData(selectedIngredient);
  }, [selectedIngredient]);
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = () => {
    handleSave(formData);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>
          {selectedIngredient ? "Edit" : "Add"} Ingredient
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group>
            <Form.Label>Name</Form.Label>
            <Form.Control
              name="Name"
              value={formData.Name}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Quantity</Form.Label>
            <Form.Control
              name="Quantity"
              value={formData.Quantity}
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

export default IngredientModal;
