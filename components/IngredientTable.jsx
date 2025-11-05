import React from "react";
import { Table, Button } from "react-bootstrap";

const IngredientTable = ({ ingredients, onEdit, onDelete }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>#</th>
        <th>Name</th>
        <th>Quantity</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {ingredients.map((i, idx) => (
        <tr key={i.IngredientID}>
          <td>{idx + 1}</td>
          <td>{i.Name}</td>
          <td>{i.Quantity}</td>
          <td>
            <Button variant="warning" size="sm" onClick={() => onEdit(i)}>
              Edit
            </Button>{" "}
            <Button
              variant="danger"
              size="sm"
              onClick={() => onDelete(i.IngredientID)}
            >
              Delete
            </Button>
          </td>
        </tr>
      ))}
    </tbody>
  </Table>
);

export default IngredientTable;
