const express = require("express");
const router = express.Router();
const { Ingredient, Recipe } = require("../models");

// ✅ GET /ingredients — Get all ingredients
router.get("/", async (req, res) => {
  try {
    const ingredients = await Ingredient.findAll({ include: [Recipe] });
    res.json(ingredients);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch ingredients" });
  }
});

// ✅ GET /ingredients/recipe/:recipeId — Get ingredients for a specific recipe
router.get("/recipe/:recipeId", async (req, res) => {
  try {
    const ingredients = await Ingredient.findAll({
      where: { RecipeId: req.params.recipeId },
    });
    res.json(ingredients);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch ingredients for recipe" });
  }
});

// ✅ POST /ingredients — Create a new ingredient
router.post("/", async (req, res) => {
  const { name, quantity, recipeId } = req.body;

  if (!name || !quantity || !recipeId) {
    return res
      .status(400)
      .json({ error: "name, quantity, and recipeId are required" });
  }

  try {
    const newIngredient = await Ingredient.create({
      name,
      quantity,
      RecipeId: recipeId,
    });
    res.status(201).json(newIngredient);
  } catch (err) {
    res.status(500).json({ error: "Failed to create ingredient" });
  }
});

// ✅ PUT /ingredients/:id — Update an ingredient
router.put("/:id", async (req, res) => {
  try {
    const ingredient = await Ingredient.findByPk(req.params.id);
    if (!ingredient) {
      return res.status(404).json({ error: "Ingredient not found" });
    }
    const { name, quantity } = req.body;

    ingredient.name = name || ingredient.name;
    ingredient.quantity = quantity || ingredient.quantity;

    await ingredient.save();
    res.json(ingredient);
  } catch (err) {
    res.status(500).json({ error: "Failed to update ingredient" });
  }
});

// ✅ DELETE /ingredients/:id — Delete an ingredient
router.delete("/:id", async (req, res) => {
  try {
    const ingredient = await Ingredient.findByPk(req.params.id);
    if (!ingredient) {
      return res.status(404).json({ error: "Ingredient not found" });
    }

    await ingredient.destroy();
    res.json({ message: "Ingredient deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete ingredient" });
  }
});

module.exports = router;
