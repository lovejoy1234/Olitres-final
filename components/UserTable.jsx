import React from "react";
import { Table, Button } from "react-bootstrap";

const UserTable = ({ users, onEdit, onDelete }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>#</th>
        <th>Name</th>
        <th>Email</th>
        <th>Created At</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {users.map((u, i) => (
        <tr key={u.UserID}>
          <td>{i + 1}</td>
          <td>{u.Name}</td>
          <td>{u.Email}</td>
          <td>{new Date(u.CreatedAt).toLocaleString()}</td>
          <td>
            <Button size="sm" variant="warning" onClick={() => onEdit(u)}>
              Edit
            </Button>{" "}
            <Button
              size="sm"
              variant="danger"
              onClick={() => onDelete(u.UserID)}
            >
              Delete
            </Button>
          </td>
        </tr>
      ))}
    </tbody>
  </Table>
);

export default UserTable;
