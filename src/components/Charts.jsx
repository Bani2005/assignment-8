import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

const COLORS = [
  "#3678C8",
  "#142D4E",
  "#7EA6D8",
  "#94A3B8",
  "#B7CBE3",
  "#64748B",
  "#A5B4C8",
];

function Charts({ transactions = [] }) {
  const expenses = transactions.filter(
    (item) => item.type === "expense"
  );

  const incomes = transactions.filter(
    (item) => item.type === "income"
  );

  // Pie Chart Data
  const categoryData = Object.values(
    expenses.reduce((acc, item) => {
      acc[item.category] = acc[item.category] || {
        name: item.category,
        value: 0,
      };

      acc[item.category].value += item.amount;
      return acc;
    }, {})
  );

  // Bar Chart Data
  const barData = [
    {
      name: "Income",
      amount: incomes.reduce((sum, item) => sum + item.amount, 0),
    },
    {
      name: "Expense",
      amount: expenses.reduce((sum, item) => sum + item.amount, 0),
    },
  ];

  // Line Chart Data
  const dailyData = Object.values(
    expenses.reduce((acc, item) => {
      acc[item.date] = acc[item.date] || {
        date: item.date,
        amount: 0,
      };

      acc[item.date].amount += item.amount;
      return acc;
    }, {})
  ).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="charts-grid">

      {/* Pie Chart */}
      <div className="chart-card">
        <h2>Expenses by Category</h2>
        <p>Category-wise spending breakdown</p>

        {categoryData.length === 0 ? (
          <div className="chart-empty">No expense data available</div>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                outerRadius={90}
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${value}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Bar Chart */}
      <div className="chart-card">
        <h2>Income vs Expense</h2>
        <p>Compare your total income and expenses</p>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => `₹${value}`} />
            <Bar
              dataKey="amount"
              fill="#3678C8"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Line Chart */}
      <div className="chart-card">
        <h2>Daily Expense Trend</h2>
        <p>Track your spending day by day</p>

        {dailyData.length === 0 ? (
          <div className="chart-empty">No daily expense data available</div>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => `₹${value}`} />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#3678C8"
                strokeWidth={3}
                dot={{ r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

    </div>
  );
}

export default Charts;