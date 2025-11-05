const express = require("express");
const router = express.Router();
const { Favorite, User, Recipe } = require("../models");

//Add a new favorite
router.get("/", async (req, res) => {
  try {
    const favorites = await Favorite.findAll({
      where: { UserId: req.user.id },
      include: [Recipe],
      order: [["savedAt", "DESC"]],
    });
    res.json(favorites);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch favorites" });
  }
});

// ✅ Add a new favorite
router.post("/", async (req, res) => {
  const { recipeId, title } = req.body;

  if (!recipeId || !title) {
    return res.status(400).json({ error: "recipeId and title are required" });
  }

  try {
    // Optional: prevent duplicate favorites
    const exists = await Favorite.findOne({
      where: {
        RecipeId: recipeId,
        UserId: req.user.id,
      },
    });
    if (exists) {
      return res.status(400).json({ error: "Already favorited" });
    }

    res.status(201).json(newFavorite);
  } catch (err) {
    res.status(500).json({ error: "Failed to create favorite" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const delTrans = await Favorite.findOne({
      where: { id: id },
    });
    res.status(200).send({
      message: "Delete Succesfully",
      Favorite: deleteFavorite,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured while deleting favorite data table",
      error,
    });
  }
});

module.exports = router;
