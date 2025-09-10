import React, { useState } from "react";

export default function ExpenseList({ expenses, updateExpense, deleteExpense }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: "", amount: "", category: "Food" });

  const startEdit = (exp) => {
    setEditingId(exp.id);
    setForm({ title: exp.title, amount: exp.amount, category: exp.category });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    updateExpense(editingId, form);
    setEditingId(null);
  };

  return (
    <div className="w-full max-w-md">
      {expenses.length === 0 ? (
        <p className="text-gray-500 text-center">No expenses yet</p>
      ) : (
        <ul className="space-y-2">
          {expenses.map((exp) => (
            <li key={exp.id} className="bg-white p-3 shadow rounded">
              {editingId === exp.id ? (
                <form onSubmit={handleUpdate} className="flex flex-col space-y-2">
                  <input
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="border p-1 rounded"
                  />
                  <input
                    value={form.amount}
                    type="number"
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    className="border p-1 rounded"
                  />
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="border p-1 rounded"
                  >
                    <option>Food</option>
                    <option>Travel</option>
                    <option>Shopping</option>
                    <option>Other</option>
                  </select>
                  <div className="flex justify-between">
                    <button type="submit" className="bg-green-500 text-white px-2 rounded">
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="bg-gray-500 text-white px-2 rounded"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex justify-between items-center">
                  <span>
                    {exp.title} ({exp.category}) - ₹{exp.amount}
                  </span>
                  <div className="space-x-2">
                    <button
                      onClick={() => startEdit(exp)}
                      className="bg-yellow-500 text-white px-2 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteExpense(exp.id)}
                      className="bg-red-500 text-white px-2 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
