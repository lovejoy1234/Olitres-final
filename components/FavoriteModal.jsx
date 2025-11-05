import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const FavoriteModal = ({
  show,
  handleClose,
  handleSave,
  selectedFavorite,
  users,
  recipes,
}) => {
  const [formData, setFormData] = useState({
    UserID: "",
    RecipeID: "",
    SavedAt: "",
  });

  useEffect(() => {
    if (selectedFavorite) {
      setFormData({
        UserID: selectedFavorite.UserID || "",
        RecipeID: selectedFavorite.RecipeID || "",
        SavedAt: selectedFavorite.SavedAt || new Date().toISOString(),
      });
    } else {
      setFormData({
        UserID: "",
        RecipeID: "",
        SavedAt: new Date().toISOString(),
      });
    }
  }, [selectedFavorite]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    handleSave(formData);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>
          {selectedFavorite ? "Edit Favorite" : "Add Favorite"}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>User</Form.Label>
            <Form.Select
              name="UserID"
              value={formData.UserID}
              onChange={handleChange}
              required
            >
              <option value="">-- Select User --</option>
              {users.map((u) => (
                <option key={u.UserID} value={u.UserID}>
                  {u.Name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Recipe</Form.Label>
            <Form.Select
              name="RecipeID"
              value={formData.RecipeID}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Recipe --</option>
              {recipes.map((r) => (
                <option key={r.RecipeID} value={r.RecipeID}>
                  {r.Title}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Saved At</Form.Label>
            <Form.Control
              type="datetime-local"
              name="SavedAt"
              value={formData.SavedAt.slice(0, 16)}
              onChange={handleChange}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          Save
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default FavoriteModal;
