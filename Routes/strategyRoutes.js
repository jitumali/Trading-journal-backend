import express from "express";
import Strategy from "../Models/StrategyModel.js";
import { verifyToken } from "../Middleware/verifyToken.js";
const router = express.Router();

// Get strategies (system + user)
router.get("/", verifyToken, async (req, res) => {
  const strategies = await Strategy.find({
    $or: [{ userId: req.user._id }, { userId: null }],
  });
  res.json(strategies);
});

// Add strategy (user only)
router.post("/", verifyToken, async (req, res) => {
  const { name, description } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Strategy name is required" });
  }

  try {
    const strategy = await Strategy.create({
      name,
      description,
      userId: req.user._id,
    });
    res.status(201).json(strategy);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
