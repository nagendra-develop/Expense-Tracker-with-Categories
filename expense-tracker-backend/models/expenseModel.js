const db = require("../db");

exports.getAllExpenses = (user_id, callback) => {
  db.query("SELECT * FROM expenses WHERE user_id=? ORDER BY id DESC", [user_id], callback);
};

exports.addExpense = ({ title, amount, category, user_id }, callback) => {
  db.query(
    "INSERT INTO expenses (title, amount, category, user_id) VALUES (?, ?, ?, ?)",
    [title, amount, category, user_id],
    callback
  );
};

exports.deleteExpense = (id, user_id, callback) => {
  db.query(
    "DELETE FROM expenses WHERE id=? AND user_id=?",
    [id, user_id],
    callback
  );
};

exports.updateExpense = ({ id, title, amount, category, user_id }, callback) => {
  db.query(
    "UPDATE expenses SET title=?, amount=?, category=? WHERE id=? AND user_id=?",
    [title, amount, category, id, user_id],
    callback
  );
};

