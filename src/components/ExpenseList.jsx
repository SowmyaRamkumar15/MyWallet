import ExpenseItem from './ExpenseItem';

export default function ExpenseList({ expenses, onDeleteExpense }) {
  if (expenses.length === 0) {
    return (
      <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
        No expenses yet. Add one to get started!
      </div>
    );
  }

  return (
    <ul className="expense-list">
      {expenses.map(expense => (
        <ExpenseItem 
          key={expense.id} 
          expense={expense} 
          onDeleteExpense={onDeleteExpense} 
        />
      ))}
    </ul>
  );
}
