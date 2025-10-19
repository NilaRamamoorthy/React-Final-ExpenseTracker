import React, { createContext, useState, useEffect } from "react";

export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState(() => {
    // ✅ Load from localStorage on first render
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [categories] = useState(["Food", "Travel", "Shopping", "Bills", "Other"]);

  // ✅ Keep saving whenever expenses change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    const newExpense = { ...expense, id: Date.now(), date: new Date().toISOString() };
    setExpenses((prev) => [...prev, newExpense]);
  };

  const editExpense = (id, updatedExpense) => {
    setExpenses((prev) =>
      prev.map((exp) => (exp.id === id ? { ...exp, ...updatedExpense } : exp))
    );
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  const getMonthlySummary = () => {
    const summary = {};
    expenses.forEach((exp) => {
      const month = new Date(exp.date).toLocaleString("default", { month: "long", year: "numeric" });
      summary[month] = (summary[month] || 0) + parseFloat(exp.amount);
    });
    return summary;
  };

  return (
    <ExpenseContext.Provider
      value={{ expenses, categories, addExpense, editExpense, deleteExpense, getMonthlySummary }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};
