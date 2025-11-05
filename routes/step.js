const express = require("express");
const router = express.Router();
const { Step } = require("../models");

// Create a new step
router.post("/", async (req, res) => {
  try {
    const step = await Step.create(req.body);
    res.status(201).json(step);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all steps
router.get("/", async (req, res) => {
  try {
    const steps = await Step.findAll();
    res.json(steps);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// Get a step by ID
router.get("/:id", async (req, res) => {
  try {
    const step = await Step.findByPk(req.params.id);
    if (step) {
      res.json(step);
    } else {
      res.status(404).json({ error: "Step not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update a step
router.put("/:id", async (req, res) => {
  try {
    const [updated] = await Step.update(req.body, {
      where: { id: req.params.id },
    });
    if (updated) {
      const updatedStep = await Step.findByPk(req.params.id);
      res.json(updatedStep);
    } else {
      res.status(404).json({ error: "Step not found" });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete a step
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Step.destroy({
      where: { id: req.params.id },
    });
    if (deleted) {
      res.json({ message: "Step deleted" });
    } else {
      res.status(404).json({ error: "Step not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
module.exports = router;
