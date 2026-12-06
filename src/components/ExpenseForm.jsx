import { useState } from "react";
import { PlusCircle } from "lucide-react";

function ExpenseForm({ onAdd }) {
  const [type, setType] = useState("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter valid details!");
      return;
    }

    onAdd({
      id: Date.now(),
      type,
      title,
      amount: Number(amount),
      category,
      date,
    });

    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate(new Date().toISOString().split("T")[0]);
  };

  return (
    <div className="expense-form">
      <h3>Add New Transaction</h3>

      <p className="form-subtitle">
        Record your income and expenses
      </p>

      <form onSubmit={handleSubmit}>
        <div className="type-buttons">
          <button
            type="button"
            className={type === "expense" ? "active" : ""}
            onClick={() => setType("expense")}
          >
            Expense
          </button>

          <button
            type="button"
            className={type === "income" ? "active" : ""}
            onClick={() => setType("income")}
          >
            Income
          </button>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>Transaction Title</label>
            <input
              type="text"
              placeholder="e.g. Grocery Shopping"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              placeholder="Enter amount"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Food</option>
              <option>Shopping</option>
              <option>Transport</option>
              <option>Education</option>
              <option>Health</option>
              <option>Salary</option>
              <option>Freelance</option>
              <option>Entertainment</option>
              <option>Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="submit-btn">
          <PlusCircle size={18} />
          Add Transaction
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;