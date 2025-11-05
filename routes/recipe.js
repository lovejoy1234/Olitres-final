const express = require("express");
const router = express.Router();
const { Recipe, Ingredient } = require("../models");

// GET all recipes with ingredients
router.get("/", async (req, res) => {
  try {
    const recipes = await Recipe.findAll({ include: [Ingredient] });
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// CREATE a recipe
router.post("/", async (req, res) => {
  try {
    const newRecipe = await Recipe.create(req.body);
    res.status(201).json(newRecipe);
  } catch (err) {
    res.status(400).json({ error: "Invalid data" });
  }
});

module.exports = router;
