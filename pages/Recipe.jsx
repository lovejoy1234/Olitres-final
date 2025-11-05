import React, { useState, useEffect } from "react";
import { Container, Button } from "react-bootstrap";
import axios from "axios";
import RecipeTable from "../components/RecipeTable";
import RecipeModal from "../components/RecipeModal";

const Recipe = () => {
  const [recipes, setRecipes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const fetchRecipes = async () => {
    try {
      const res = await axios.get("/api/recipe");
      setRecipes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async (recipe) => {
    try {
      if (recipe.RecipeID) {
        await axios.put(`/api/recipe/${recipe.RecipeID}`, recipe);
      } else {
        await axios.post("/api/recipe", recipe);
      }
      fetchRecipes();
      setShowModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/recipe/${id}`);
      fetchRecipes();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (recipe) => {
    setSelectedRecipe(recipe);
    setShowModal(true);
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  return (
    <Container className="mt-4">
      <h2>Recipes</h2>
      <Button
        className="mb-3"
        onClick={() => {
          setSelectedRecipe(null);
          setShowModal(true);
        }}
      >
        + Add Recipe
      </Button>

      <RecipeTable
        recipes={recipes}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

      <RecipeModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        handleSave={handleSave}
        selectedRecipe={selectedRecipe}
      />
    </Container>
  );
};

export default Recipe;
