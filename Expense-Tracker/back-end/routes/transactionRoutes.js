import express from "express";
import Transaction from "../models/Transaction.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Get all transactions
router.get("/", protect, async (req, res) => {
  const transactions = await Transaction.find({ user: req.user });
  res.json(transactions);
});

// Add transaction
router.post("/", protect, async (req, res) => {
  const { text, amount, type } = req.body;
  const transaction = await Transaction.create({
    user: req.user,
    text,
    amount,
    type,
  });
  res.json(transaction);
});

// Delete transaction
router.delete("/:id", protect, async (req, res) => {
  const transaction = await Transaction.findById(req.params.id);
  if (!transaction) return res.status(404).json({ message: "Not found" });
  if (transaction.user.toString() !== req.user)
    return res.status(401).json({ message: "Not authorized" });

  await transaction.deleteOne();
  res.json({ message: "Transaction deleted" });
});

export default router;
