import React from "react";
import { Table, Button } from "react-bootstrap";

const RecipeTable = ({ recipes, onView }) => {
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Title</th>
          <th>Prep Time</th>
          <th>Cook Time</th>
          <th>Servings</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {recipes.map((recipe) => (
          <tr key={recipe.RecipeID}>
            <td>{recipe.Title}</td>
            <td>{recipe.PrepTime} mins</td>
            <td>{recipe.CookTime} mins</td>
            <td>{recipe.Servings}</td>
            <td>
              <Button variant="primary" onClick={() => onView(recipe)}>
                View
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default RecipeTable;
