export default function ExpenseItem({ expense, onDeleteExpense }) {
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(expense.date));

  return (
    <li className="expense-item">
      <div className="expense-info">
        <h3>{expense.description}</h3>
        <p>{formattedDate}</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div className="expense-amount">
          ${expense.amount.toFixed(2)}
        </div>
        <button 
          className="delete-btn"
          onClick={() => onDeleteExpense(expense.id)}
          aria-label="Delete expense"
        >
          &times;
        </button>
      </div>
    </li>
  );
}
