import { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const TransactionForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ title, amount: Number(amount), type, category, date });
    setTitle('');
    setAmount('');
    setCategory('');
  };

  return (
    <div className="glass-panel p-6 h-full">
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <PlusCircle size={24} className="text-primary" />
        Add Transaction
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-textMuted mb-1">Title</label>
          <input
            type="text"
            className="input-field"
            placeholder="e.g. Salary, Groceries"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-textMuted mb-1">Amount ($)</label>
            <input
              type="number"
              step="0.01"
              className="input-field"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-textMuted mb-1">Date</label>
            <input
              type="date"
              className="input-field"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-textMuted mb-1">Type</label>
            <select
              className="input-field appearance-none"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="expense" className="bg-slate-800 text-white">Expense</option>
              <option value="income" className="bg-slate-800 text-white">Income</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-textMuted mb-1">Category</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. Food, Rent"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
          </div>
        </div>

        <button type="submit" className="btn-primary w-full mt-6">
          Save Transaction
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
