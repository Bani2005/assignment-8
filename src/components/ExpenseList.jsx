import { Trash2, ArrowUpRight, ArrowDownRight } from "lucide-react";

function ExpenseList({ transactions = [], onDelete }) {
  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  return (
    <div className="list-card">
      <div className="list-header">
        <div>
          <h2>Recent Transactions</h2>
          <p>Your income and expense history</p>
        </div>
        <span className="transaction-count">
          {transactions.length} Records
        </span>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <p>No transactions yet.</p>
          <span>Add your first transaction to get started!</span>
        </div>
      ) : (
        <div className="transaction-list">
          {[...transactions]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map((item) => (
              <div className="transaction-item" key={item.id}>
                <div className={`transaction-icon ${item.type}`}>
                  {item.type === "income" ? (
                    <ArrowDownRight size={20} />
                  ) : (
                    <ArrowUpRight size={20} />
                  )}
                </div>

                <div className="transaction-info">
                  <h3>{item.title}</h3>
                  <p>{item.category} • {item.date}</p>
                </div>

                <div className="transaction-amount">
                  <strong className={item.type}>
                    {item.type === "income" ? "+" : "-"}
                    {formatAmount(item.amount)}
                  </strong>
                </div>

                <button
                  className="delete-button"
                  onClick={() => onDelete(item.id)}
                  aria-label="Delete transaction"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default ExpenseList;