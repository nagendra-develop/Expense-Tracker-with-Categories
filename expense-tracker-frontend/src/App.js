import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [expenses, setExpenses] = useState([]);
  const [showRegister, setShowRegister] = useState(false);

  const API_URL = process.env.REACT_APP_API_URL;

  const fetchExpenses = async () => {
    if (!token) return;
    const res = await fetch(`${API_URL}/expenses`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setExpenses(data);
  };

  useEffect(() => {
    fetchExpenses();
  }, [token]);

  const addExpense = async (expense) => {
    const res = await fetch(`${API_URL}/expenses`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(expense),
    });
    const data = await res.json();
    setExpenses([data, ...expenses]);
  };

  const updateExpense = async (id, updated) => {
    const res = await fetch(`${API_URL}/expenses/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updated),
    });
    await res.json();
    setExpenses(
      expenses.map((e) => (e.id === id ? { ...e, ...updated } : e))
    );
  };

  const deleteExpense = async (id) => {
    await fetch(`${API_URL}/expenses/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const chartData = ["Food", "Travel", "Shopping", "Other"].map((cat) => ({
    name: cat,
    value: expenses
      .filter((e) => e.category === cat)
      .reduce((a, b) => a + parseFloat(b.amount), 0),
  }));

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  if (!token)
    return showRegister ? (
      <Register setToken={setToken} />
    ) : (
      <Login setToken={setToken} />
    );

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <div className="flex justify-between w-full max-w-md mb-4">
        <h1 className="text-3xl font-bold text-blue-600">💰 Expense Tracker</h1>
        <div>
          <button
            onClick={() => setShowRegister(!showRegister)}
            className="bg-yellow-500 text-white px-2 py-1 rounded mr-2"
          >
            {showRegister ? "Login" : "Register"}
          </button>
          <button
            onClick={() => {
              localStorage.removeItem("token");
              setToken("");
            }}
            className="bg-red-500 text-white px-2 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      <ExpenseForm addExpense={addExpense} />

      <ExpenseList
        expenses={expenses}
        updateExpense={updateExpense}
        deleteExpense={deleteExpense}
      />

      {expenses.length > 0 && (
        <div className="bg-white shadow-lg rounded-lg p-4 w-full max-w-md mt-6">
          <h2 className="text-xl font-bold mb-4 text-center">
            Expenses by Category
          </h2>
          <PieChart width={300} height={300}>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>
      )}
    </div>
  );
}
