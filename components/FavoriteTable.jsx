import React from "react";
import { Table, Button } from "react-bootstrap";

const FavoriteTable = ({ favorites, onDelete }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>#</th>
        <th>User</th>
        <th>Recipe</th>
        <th>Saved At</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {favorites.map((f, i) => (
        <tr key={f.FavoriteID}>
          <td>{i + 1}</td>
          <td>{f.User?.Name}</td>
          <td>{f.Recipe?.Title}</td>
          <td>{new Date(f.SavedAt).toLocaleString()}</td>
          <td>
            <Button
              variant="danger"
              size="sm"
              onClick={() => onDelete(f.FavoriteID)}
            >
              Remove
            </Button>
          </td>
        </tr>
      ))}
    </tbody>
  </Table>
);

export default FavoriteTable;
