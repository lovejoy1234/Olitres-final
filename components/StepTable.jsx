import React from "react";
import { Table, Button } from "react-bootstrap";

const StepTable = ({ steps, onEdit, onDelete }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>#</th>
        <th>Step Number</th>
        <th>Description</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {steps.map((s, i) => (
        <tr key={s.StepID}>
          <td>{i + 1}</td>
          <td>{s.StepNumber}</td>
          <td>{s.Description}</td>
          <td>
            <Button variant="warning" size="sm" onClick={() => onEdit(s)}>
              Edit
            </Button>{" "}
            <Button
              variant="danger"
              size="sm"
              onClick={() => onDelete(s.StepID)}
            >
              Delete
            </Button>
          </td>
        </tr>
      ))}
    </tbody>
  </Table>
);

export default StepTable;
