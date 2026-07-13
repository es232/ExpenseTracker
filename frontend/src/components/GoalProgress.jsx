import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Target, Edit2, Check } from 'lucide-react';

const GoalProgress = ({ totalBalance }) => {
  const { user, updateGoal } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [goalName, setGoalName] = useState('');
  const [goalAmount, setGoalAmount] = useState('');

  useEffect(() => {
    if (user) {
      setGoalName(user.goalName || 'Savings Goal');
      setGoalAmount(user.goalAmount || 1000);
    }
  }, [user]);

  const handleSave = async () => {
    await updateGoal(goalName, Number(goalAmount));
    setIsEditing(false);
  };

  const percentage = Math.min(Math.max((totalBalance / (Number(user?.goalAmount) || 1)) * 100, 0), 100);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="glass-panel p-6 h-full flex flex-col items-center justify-center relative overflow-hidden group">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#FFD700]/10 rounded-full blur-3xl group-hover:bg-[#FFD700]/20 transition-all duration-500"></div>
      
      <div className="w-full flex justify-between items-center mb-4 relative z-10">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Target className="text-[#FFD700]" />
          {isEditing ? 'Edit Goal' : user?.goalName || 'Savings Goal'}
        </h3>
        {!isEditing ? (
          <button onClick={() => setIsEditing(true)} className="p-2 text-textMuted hover:text-[#FFD700] transition-colors rounded-lg hover:bg-white/5">
            <Edit2 size={16} />
          </button>
        ) : (
          <button onClick={handleSave} className="p-2 text-success hover:bg-success/10 transition-colors rounded-lg">
            <Check size={18} />
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="w-full space-y-4 relative z-10 flex-1 flex flex-col justify-center">
          <div>
            <label className="block text-xs text-textMuted mb-1">Goal Name</label>
            <input 
              type="text" 
              value={goalName} 
              onChange={e => setGoalName(e.target.value)} 
              className="input-field py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-textMuted mb-1">Target Amount ($)</label>
            <input 
              type="number" 
              value={goalAmount} 
              onChange={e => setGoalAmount(e.target.value)} 
              className="input-field py-2 text-sm"
            />
          </div>
        </div>
      ) : (
        <div className="relative flex items-center justify-center flex-1 z-10 w-full mt-4">
          <svg width="160" height="160" className="transform -rotate-90 drop-shadow-2xl">
            {/* Background Circle */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="rgba(255, 255, 255, 0.05)"
              strokeWidth="12"
              fill="transparent"
            />
            {/* Progress Circle */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="url(#goldGradient)"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#BF953F" />
                <stop offset="50%" stopColor="#FCF6BA" />
                <stop offset="100%" stopColor="#B38728" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-[#FFD700] to-[#D4AF37]">
              {percentage.toFixed(0)}%
            </span>
            <span className="text-xs text-textMuted mt-1">${user?.goalAmount}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default GoalProgress;
