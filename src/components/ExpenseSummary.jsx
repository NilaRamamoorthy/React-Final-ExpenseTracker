import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

export default function ExpenseSummary() {
  const { getMonthlySummary } = useContext(ExpenseContext);
  const summary = getMonthlySummary();

  return (
    <div className="mt-8 bg-orange-100 p-4 rounded-lg">
      <h2 className="font-bold text-lg text-orange-700 mb-2">Monthly Summary</h2>
      {Object.keys(summary).length === 0 ? (
        <p className="text-gray-600">No data yet.</p>
      ) : (
        Object.entries(summary).map(([month, total]) => (
          <p key={month} className="text-gray-800">
            {month}: <span className="font-semibold">${total.toFixed(2)}</span>
          </p>
        ))
      )}
    </div>
  );
}
