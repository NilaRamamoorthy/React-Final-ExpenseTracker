import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

export default function ExpenseList({ setEditingExpense }) {
  const { expenses, deleteExpense } = useContext(ExpenseContext);

  if (expenses.length === 0) {
    return <p className="text-gray-500 text-center mt-4">No expenses yet.</p>;
  }

  return (
    <div className="mt-6 space-y-4">
      {expenses.map((exp) => (
        <div
          key={exp.id}
          className="flex justify-between bg-white p-4 rounded-lg shadow-md items-center"
        >
          <div>
            <h3 className="font-semibold text-lg">{exp.title}</h3>
            <p className="text-gray-600">{exp.category}</p>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-orange-600 font-bold">${exp.amount.toFixed(2)}</p>
            <button
              onClick={() => setEditingExpense(exp)}
              className="text-blue-500 hover:underline"
            >
              Edit
            </button>
            <button
              onClick={() => deleteExpense(exp.id)}
              className="text-red-500 hover:underline"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
