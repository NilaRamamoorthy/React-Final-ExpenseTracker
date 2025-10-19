import React, { useState, useContext, useEffect } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

export default function ExpenseForm({ editingExpense, setEditingExpense }) {
  const { addExpense, editExpense, categories } = useContext(ExpenseContext);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Other");

  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(editingExpense.amount);
      setCategory(editingExpense.category);
    }
  }, [editingExpense]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount) return alert("Please fill all fields!");

    if (editingExpense) {
      editExpense(editingExpense.id, { title, amount: parseFloat(amount), category });
      setEditingExpense(null);
    } else {
      addExpense({ title, amount: parseFloat(amount), category });
    }

    setTitle("");
    setAmount("");
    setCategory("Other");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row gap-3 items-center bg-white p-4 rounded-lg shadow-md"
    >
      <input
        type="text"
        placeholder="Expense Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border rounded p-2 w-full md:w-1/3"
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="border rounded p-2 w-full md:w-1/4"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border rounded p-2 w-full md:w-1/4"
      >
        {categories.map((cat) => (
          <option key={cat}>{cat}</option>
        ))}
      </select>
      <button
        type="submit"
        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md font-semibold"
      >
        {editingExpense ? "Update" : "Add"}
      </button>
    </form>
  );
}
