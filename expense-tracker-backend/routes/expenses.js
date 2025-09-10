const express = require("express");
const router = express.Router();
const Expense = require("../models/expenseModel");
const authenticate = require("../middleware/auth");

// Get expenses
router.get("/", authenticate, (req, res) => {
  Expense.getAllExpenses(req.user.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Add expense
router.post("/", authenticate, (req, res) => {
  const { title, amount, category } = req.body;
  if (!title || !amount || !category)
    return res.status(400).json({ error: "All fields required" });

  Expense.addExpense(
    { title, amount, category, user_id: req.user.id },
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, title, amount, category });
    }
  );
});

// Delete expense
router.delete("/:id", authenticate, (req, res) => {
  const { id } = req.params;
  Expense.deleteExpense(id, req.user.id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Expense deleted" });
  });
});

// Update expense
router.put("/:id", authenticate, (req, res) => {
  const { id } = req.params;
  const { title, amount, category } = req.body;

  Expense.updateExpense(
    { id, title, amount, category, user_id: req.user.id },
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Expense updated" });
    }
  );
});

module.exports = router;

