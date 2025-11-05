import React from "react";
import { Modal, Button, ListGroup } from "react-bootstrap";

const RecipeModal = ({ show, handleClose, recipe }) => {
  if (!recipe) return null;

  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{recipe.Title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <h5>Ingredients</h5>
        <ListGroup variant="flush">
          {recipe.ingredients.map((ing, idx) => (
            <ListGroup.Item key={idx}>
              {ing.Quantity} - {ing.Name}
            </ListGroup.Item>
          ))}
        </ListGroup>

        <h5 className="mt-3">Steps</h5>
        <ListGroup variant="flush">
          {recipe.steps.map((step, idx) => (
            <ListGroup.Item key={idx}>
              {step.StepNumber}. {step.Description}
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default RecipeModal;
