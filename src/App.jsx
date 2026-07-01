import { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Analytics from './components/Analytics';

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    if (saved) {
      return JSON.parse(saved);
    }
    return [];
  });

  const [salary, setSalary] = useState(() => {
    const saved = localStorage.getItem('salary');
    return saved ? parseFloat(saved) : 0;
  });

  const [salaryInput, setSalaryInput] = useState('');

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('salary', salary.toString());
  }, [salary]);

  const addExpense = (expense) => {
    setExpenses([expense, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const handleSalarySubmit = (e) => {
    e.preventDefault();
    if (salaryInput) {
      setSalary(parseFloat(salaryInput));
      setSalaryInput('');
    }
  };

  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="container">
      <div className="glass-card">
        <h1>Expense Tracker</h1>
        
        {salary === 0 ? (
          <form onSubmit={handleSalarySubmit} className="salary-form">
            <div className="form-group">
              <label htmlFor="salary">Enter Total Salary / Budget ($)</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input 
                  type="number" 
                  id="salary"
                  value={salaryInput} 
                  onChange={(e) => setSalaryInput(e.target.value)} 
                  placeholder="e.g. 5000"
                  step="0.01"
                  min="1"
                  required
                />
                <button type="submit" style={{ width: 'auto', padding: '0.75rem 1.5rem' }}>Set</button>
              </div>
            </div>
          </form>
        ) : (
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
              <button 
                onClick={() => setSalary(0)} 
                className="edit-salary-btn"
              >
                Edit Salary
              </button>
            </div>
            <Analytics expenses={expenses} salary={salary} totalExpenses={totalExpenses} />
          </div>
        )}

        <div className="divider"></div>
        <h3 style={{ marginBottom: '1rem' }}>Add New Expense</h3>
        <ExpenseForm onAddExpense={addExpense} />
      </div>
      
      <div className="glass-card">
        <h3 style={{ marginBottom: '1rem' }}>Expense History</h3>
        <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} />
      </div>
    </div>
  );
}

export default App;
