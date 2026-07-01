import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Analytics({ expenses, salary, totalExpenses }) {
  const remaining = salary - totalExpenses;
  const isOverBudget = remaining < 0;

  // Prepare data for the pie chart
  // Group expenses with same description or just show them individually
  // Plus add 'Remaining' if there's any left
  const data = expenses.map(e => ({
    name: e.description,
    value: e.amount
  }));

  if (remaining > 0) {
    data.push({
      name: 'Remaining Balance',
      value: remaining
    });
  }

  // Pre-defined color palette for the pie chart
  const COLORS = ['#2dd4bf', '#818cf8', '#f472b6', '#fbbf24', '#34d399', '#a78bfa', '#fb923c', '#60a5fa'];
  
  // The 'Remaining Balance' will always be a specific color, e.g., a muted dark teal or gray
  const getCellColor = (index, name) => {
    if (name === 'Remaining Balance') return '#475569'; // slate-600
    if (isOverBudget) return '#ef4444'; // red if over budget
    return COLORS[index % COLORS.length];
  };

  return (
    <div className="analytics-container">
      <div className="summary-cards">
        <div className="summary-card">
          <h4>Total Salary</h4>
          <p className="amount text-primary">${salary.toFixed(2)}</p>
        </div>
        <div className="summary-card">
          <h4>Total Expenses</h4>
          <p className="amount text-danger">${totalExpenses.toFixed(2)}</p>
        </div>
        <div className={`summary-card ${isOverBudget ? 'over-budget' : ''}`}>
          <h4>Remaining Balance</h4>
          <p className={`amount ${isOverBudget ? 'text-danger' : 'text-success'}`}>
            ${remaining.toFixed(2)}
          </p>
        </div>
      </div>

      {data.length > 0 && salary > 0 && (
        <div className="chart-container" style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                stroke="rgba(0,0,0,0.2)"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getCellColor(index, entry.name)} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => `$${value.toFixed(2)}`}
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                itemStyle={{ color: '#f8fafc' }}
              />
              <Legend wrapperStyle={{ color: '#94a3b8' }}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
