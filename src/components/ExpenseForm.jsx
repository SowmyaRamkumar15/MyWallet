import { useState } from 'react';

export default function ExpenseForm({ onAddExpense }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount || !date) return;
    
    const newExpense = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      description,
      amount: parseFloat(amount),
      date
    };
    
    onAddExpense(newExpense);
    setDescription('');
    setAmount('');
    setDate('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <input 
          type="text" 
          id="description"
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          placeholder="e.g. Groceries"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="amount">Amount ($)</label>
        <input 
          type="number" 
          id="amount"
          value={amount} 
          onChange={(e) => setAmount(e.target.value)} 
          placeholder="e.g. 50.00"
          step="0.01"
          min="0.01"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="date">Date</label>
        <input 
          type="date" 
          id="date"
          value={date} 
          onChange={(e) => setDate(e.target.value)}
          required 
        />
      </div>
      <button type="submit">Add Expense</button>
    </form>
  );
}
