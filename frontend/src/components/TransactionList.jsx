import { Trash2, ArrowUpRight, ArrowDownRight, Calendar } from 'lucide-react';

const TransactionList = ({ transactions, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="glass-panel p-8 text-center h-full flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
          <Calendar size={28} className="text-slate-400" />
        </div>
        <h3 className="text-lg font-medium text-textMain mb-1">No transactions yet</h3>
        <p className="text-textMuted text-sm">Add your first transaction to see it here.</p>
      </div>
    );
  }

  return (
    <div className="glass-panel overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-white/5">
        <h3 className="text-xl font-bold text-white">Recent Transactions</h3>
      </div>
      
      <div className="overflow-y-auto flex-1 p-2 custom-scrollbar">
        <div className="space-y-2 p-4">
          {transactions.map((t) => {
            const isIncome = t.type === 'income';
            return (
              <div key={t._id} className="bg-slate-800/40 hover:bg-slate-800/80 border border-white/5 rounded-xl p-4 flex items-center justify-between group transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isIncome ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                    {isIncome ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                  </div>
                  <div>
                    <h4 className="text-textMain font-medium">{t.title}</h4>
                    <div className="flex items-center gap-2 text-xs text-textMuted mt-1">
                      <span className="bg-slate-700/50 px-2 py-0.5 rounded-md">{t.category}</span>
                      <span>•</span>
                      <span>{new Date(t.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <span className={`font-semibold ${isIncome ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {isIncome ? '+' : '-'}${t.amount.toFixed(2)}
                  </span>
                  <button 
                    onClick={() => onDelete(t._id)}
                    className="p-2 text-textMuted hover:text-danger hover:bg-danger/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TransactionList;
