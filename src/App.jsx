import React, { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseSummary from "./components/ExpenseSummary";

export default function App() {
  const [editingExpense, setEditingExpense] = useState(null);

  return (
    <div className="min-h-screen bg-orange-50 p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-orange-600 mb-6">
        Expense Tracker
      </h1>
      <div className="w-full max-w-3xl">
        <ExpenseForm
          editingExpense={editingExpense}
          setEditingExpense={setEditingExpense}
        />
        <ExpenseList setEditingExpense={setEditingExpense} />
        <ExpenseSummary />
      </div>
    </div>
  );
}
