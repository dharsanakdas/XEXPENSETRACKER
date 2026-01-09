import React, { useEffect, useState } from "react";
import { SnackbarProvider, useSnackbar } from "notistack";
import AddIncomeModal from "./components/AddIncomeModal";
import AddExpenseModal from "./components/AddExpenseModal";
import ExpenseList from "./components/ExpenseList";
import ExpenseSummary from "./components/ExpenseSummary";
import ExpenseTrends from "./components/ExpenseTrends";
import "./App.css";
import { GoGift } from "react-icons/go";
import { PiPizza } from "react-icons/pi";
import { LuLuggage } from "react-icons/lu";
import { TiDeleteOutline } from "react-icons/ti";
import { MdOutlineModeEditOutline } from "react-icons/md";

const categoryIcons = {
  Food: <PiPizza />,
  Entertainment: <GoGift />,
  Travel: <LuLuggage />,
};

function AppContent() {
  const { enqueueSnackbar } = useSnackbar();

  const [balance, setBalance] = useState(5000);
  const [expenses, setExpenses] = useState([]);
  const [incomeOpen, setIncomeOpen] = useState(false);
  const [expenseOpen, setExpenseOpen] = useState(false);
  const [editExpense, setEditExpense] = useState(null);

  useEffect(() => {
    const savedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    const savedBalance = JSON.parse(localStorage.getItem("walletBalance"));
    setExpenses(savedExpenses);
    if (savedBalance !== null) setBalance(savedBalance);
  }, []);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    localStorage.setItem("walletBalance", balance);
  }, [expenses, balance]);

  const addIncome = (amount) => {
    setBalance(balance + amount);
    enqueueSnackbar("Income Added", { variant: "success" });
  };

  const addExpense = (expense) => {
    if (expense.price > balance) {
      enqueueSnackbar("Insufficient Balance", { variant: "error" });
      return;
    }
    setExpenses([...expenses, expense]);
    setBalance(balance - expense.price);
  };

  const deleteExpense = (id) => {
    const exp = expenses.find((e) => e.id === id);
    setExpenses(expenses.filter((e) => e.id !== id));
    setBalance(balance + exp.price);
  };

  const updateExpense = (updatedExpense) => {
    const oldExpense = expenses.find((e) => e.id === updatedExpense.id);

    setBalance(balance + oldExpense.price - updatedExpense.price);

    setExpenses(
      expenses.map((e) => (e.id === updatedExpense.id ? updatedExpense : e))
    );

    enqueueSnackbar("Expense Updated", { variant: "success" });
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric",
    });
  };

  const totalExpenses = expenses.reduce((sum, e) => sum + e.price, 0);

  return (
    <>
      <h1 style={{ textAlign: "left" }}>Expense Tracker</h1>

      <div className="summary-wrapper">
        {/* WALLET CARD */}
        <div className="card wallet-card">
          <h2>
            Wallet Balance:{" "}
            <span className="wallet-amount">₹{balance.toFixed(0)}</span>
          </h2>

          <button
            type="button"
            className="income-btn"
            onClick={() => setIncomeOpen(true)}
          >
            + Add Income
          </button>
        </div>

        {/* EXPENSE CARD */}
        <div className="card expense-card">
          <h2>
            Expenses: <span className="expense-amount">₹{totalExpenses}</span>
          </h2>

          <button
            type="button"
            className="expense-btn"
            onClick={() => setExpenseOpen(true)}
          >
            + Add Expense
          </button>
        </div>

        {/* PIE CHART */}
        <div className="chart-wrapper">
          <ExpenseSummary expenses={expenses} />
        </div>
      </div>

      <div className="bottom-section">
        {/* RECENT TRANSACTIONS */}
        <div className="recent-card">
          <h2>Recent Transactions</h2>

          <div className="transactions-list">
            {expenses.length === 0 ? (
              <p> No Transactions! </p>
            ) : (
              expenses.map((e) => (
                <div key={e.id} className="transaction-row">
                  <div className="left">
                    <div className="icon-circle">
                      {categoryIcons[e.category] || "❔"}
                    </div>
                    <div>
                      <p className="title">{e.title}</p>
                      <p className="date">{formatDate(e.date)}</p>
                    </div>
                  </div>

                  <div className="right">
                    <span className="amount">₹{e.price}</span>

                    <button
                      className="delete-btn"
                      onClick={() => deleteExpense(e.id)}
                    >
                      <TiDeleteOutline size={20} />
                    </button>

                    <button
                      className="edit-btn"
                      onClick={() => {
                        setEditExpense(e);
                        setExpenseOpen(true);
                      }}
                    >
                      <MdOutlineModeEditOutline size={20} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* TOP EXPENSES */}
        <div className="top-expenses-card">
          <h2>Top Expenses</h2>
          <div className="top-expenses">
            <div className="expense-trends-container">
              <ExpenseTrends expenses={expenses} />
            </div>
          </div>
        </div>
      </div>

      <AddIncomeModal
        isOpen={incomeOpen}
        onClose={() => setIncomeOpen(false)}
        onAdd={addIncome}
      />

      <AddExpenseModal
        isOpen={expenseOpen}
        onClose={() => {
          setExpenseOpen(false);
          setEditExpense(null);
        }}
        onAdd={addExpense}
        onEdit={updateExpense}
        expense={editExpense}
      />

      {/* <ExpenseList expenses={expenses} onDelete={deleteExpense} /> */}
    </>
  );
}

export default function App() {
  return (
    <SnackbarProvider maxSnack={3}>
      <AppContent />
    </SnackbarProvider>
  );
}
