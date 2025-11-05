import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Button } from "react-bootstrap";
import IngredientTable from "../components/IngredientTable";
import IngredientModal from "../components/IngredientModal";

const Ingredient = () => {
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]); // fixed variable name (plural)
  const [showModal, setShowModal] = useState(false);
  const [selectedIngredient, setSelectedIngredient] = useState(null);

  // ✅ Fetch ingredients and recipes
  const fetchData = async () => {
    try {
      const [ingRes, recipeRes] = await Promise.all([
        axios.get("/api/ingredients"),
        axios.get("/api/recipes"),
      ]);
      setIngredients(ingRes.data);
      setRecipes(recipeRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // ✅ Save or update ingredient
  const handleSave = async (ingredient) => {
    try {
      if (ingredient.IngredientID) {
        await axios.put(
          `/api/ingredients/${ingredient.IngredientID}`,
          ingredient
        );
      } else {
        await axios.post("/api/ingredients", ingredient);
      }
      fetchData();
    } catch (error) {
      console.error("Error saving ingredient:", error);
    }
  };

  // ✅ Delete ingredient
  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/ingredients/${id}`);
      fetchData();
    } catch (error) {
      console.error("Error deleting ingredient:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Container className="mt-4">
      <h2>Ingredients</h2>
      <Button
        className="mb-3"
        onClick={() => {
          setSelectedIngredient(null);
          setShowModal(true);
        }}
      >
        + Add Ingredient
      </Button>

      <IngredientTable
        ingredients={ingredients}
        onEdit={(ing) => {
          setSelectedIngredient(ing);
          setShowModal(true);
        }}
        onDelete={handleDelete}
      />

      <IngredientModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        handleSave={handleSave}
        selectedIngredient={selectedIngredient}
        recipes={recipes} // 🔥 pass recipes so user can choose a recipe
      />
    </Container>
  );
};

export default Ingredient;
