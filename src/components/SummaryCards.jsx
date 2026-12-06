import { Wallet, TrendingUp, TrendingDown } from "lucide-react";

function SummaryCards({ income = 0, expenses = 0 }) {
  const balance = income - expenses;

  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="summary-grid">
      <div className="summary-card balance-card">
        <div className="card-icon">
          <Wallet size={24} />
        </div>
        <p>Total Balance</p>
        <h2>{formatAmount(balance)}</h2>
        <span>Available balance</span>
      </div>

      <div className="summary-card income-card">
        <div className="card-icon">
          <TrendingUp size={24} />
        </div>
        <p>Total Income</p>
        <h2>{formatAmount(income)}</h2>
        <span>Your total earnings</span>
      </div>

      <div className="summary-card expense-card">
        <div className="card-icon">
          <TrendingDown size={24} />
        </div>
        <p>Total Expenses</p>
        <h2>{formatAmount(expenses)}</h2>
        <span>Your total spending</span>
      </div>
    </div>
  );
}

export default SummaryCards;