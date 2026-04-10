const Expense = require("../models/Expense");

// CREATE
exports.createExpense = async (req, res) => {
  const expense = await Expense.create(req.body);
  res.json(expense);
};

// READ
exports.getExpenses = async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
};

// UPDATE
exports.updateExpense = async (req, res) => {
  const updated = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

// DELETE
exports.deleteExpense = async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};