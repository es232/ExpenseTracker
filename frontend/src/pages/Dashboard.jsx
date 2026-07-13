import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import SummaryCards from '../components/SummaryCards';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import GoalProgress from '../components/GoalProgress';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ totalBalance: 0, totalIncome: 0, totalExpense: 0 });
  const [loading, setLoading] = useState(true);

  // Configure axios to send token
  const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    headers: {
      Authorization: `Bearer ${user.token}`
    }
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [transRes, summaryRes] = await Promise.all([
        api.get('/transactions'),
        api.get('/transactions/summary')
      ]);
      setTransactions(transRes.data);
      setSummary(summaryRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const handleAddTransaction = async (transaction) => {
    try {
      await api.post('/transactions', transaction);
      fetchData();
    } catch (error) {
      console.error('Error adding transaction:', error);
    }
  };

  const handleDeleteTransaction = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      fetchData();
    } catch (error) {
      console.error('Error deleting transaction:', error);
    }
  };

  if (loading) return <div className="min-h-[80vh] flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FFD700]"></div></div>;

  return (
    <div className="animate-fade-in max-w-7xl mx-auto">
      <header className="mb-8 mt-4">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-[#FCF6BA] to-[#BF953F] mb-2">Dashboard</h1>
        <p className="text-textMuted">Here's your financial overview</p>
      </header>

      <SummaryCards summary={summary} />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[600px] mb-12">
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="h-[280px]">
            <GoalProgress totalBalance={summary.totalBalance} />
          </div>
          <div className="flex-1 min-h-[350px]">
            <TransactionForm onAdd={handleAddTransaction} />
          </div>
        </div>
        <div className="lg:col-span-3 h-[650px]">
          <TransactionList transactions={transactions} onDelete={handleDeleteTransaction} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
