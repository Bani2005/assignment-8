import { useEffect, useState } from "react";
import { Download, CalendarDays } from "lucide-react";

import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Charts from "./components/Charts";

import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("expenseTransactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("All");

  // Save data in LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "expenseTransactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Add transaction
  const addTransaction = (transaction) => {
    setTransactions((prev) => [...prev, transaction]);
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // Monthly Summary
  const currentMonth = new Date().toISOString().slice(0, 7);

  const monthlyTransactions = transactions.filter(
    (item) => item.date.startsWith(currentMonth)
  );

  const monthlyIncome = monthlyTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const monthlyExpense = monthlyTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  // Category Filter
  const filteredTransactions =
    filter === "All"
      ? transactions
      : transactions.filter((item) => item.category === filter);

  // Export CSV
  const exportCSV = () => {
    if (transactions.length === 0) {
      alert("No transactions available to export!");
      return;
    }

    const headers = [
      "Title",
      "Type",
      "Amount",
      "Category",
      "Date",
    ];

    const rows = transactions.map((item) => [
      item.title,
      item.type,
      item.amount,
      item.category,
      item.date,
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "expense-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="app-container">

      <Header />

      <main className="dashboard">

        <div className="welcome-section">
          <div>
            <h2>Financial Overview</h2>
            <p>Track your money. Manage your future.</p>
          </div>

          <button
            className="export-button"
            onClick={exportCSV}
          >
            <Download size={18} />
            Export CSV
          </button>
        </div>

        {/* Summary Cards */}
        <SummaryCards
          income={transactions
            .filter((item) => item.type === "income")
            .reduce((sum, item) => sum + item.amount, 0)}
          expenses={transactions
            .filter((item) => item.type === "expense")
            .reduce((sum, item) => sum + item.amount, 0)}
        />

        {/* Monthly Summary */}
        <section className="monthly-summary">
          <div className="section-heading">
            <CalendarDays size={22} />
            <h2>Monthly Summary</h2>
          </div>

          <p className="month-name">
            {new Date().toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          </p>

          <div className="monthly-grid">
            <div>
              <span>Monthly Income</span>
              <h3>
                ₹{monthlyIncome.toLocaleString("en-IN")}
              </h3>
            </div>

            <div>
              <span>Monthly Expenses</span>
              <h3>
                ₹{monthlyExpense.toLocaleString("en-IN")}
              </h3>
            </div>

            <div>
              <span>Monthly Savings</span>
              <h3>
                ₹{(monthlyIncome - monthlyExpense).toLocaleString("en-IN")}
              </h3>
            </div>
          </div>
        </section>

        {/* Charts */}
        <section className="section-block">
          <div className="section-heading">
            <h2>Analytics & Reports</h2>
          </div>

          <Charts transactions={transactions} />
        </section>

        {/* Expense Form */}
        <section className="section-block">
          <ExpenseForm onAdd={addTransaction} />
        </section>

        {/* Transaction History */}
        <section className="section-block">
          <div className="filter-header">
            <div>
              <h2>Transaction History</h2>
              <p>Manage all your transactions</p>
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Categories</option>
              <option value="Food">Food</option>
              <option value="Shopping">Shopping</option>
              <option value="Transport">Transport</option>
              <option value="Education">Education</option>
              <option value="Health">Health</option>
              <option value="Salary">Salary</option>
              <option value="Freelance">Freelance</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <ExpenseList
            transactions={filteredTransactions}
            onDelete={deleteTransaction}
          />
        </section>

      </main>

      <footer className="app-footer">
        <p>© 2026 ExpenseTracker | Manage Your Money Smartly</p>
      </footer>

    </div>
  );
}

export default App;