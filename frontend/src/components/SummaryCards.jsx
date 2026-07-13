import { ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

const SummaryCards = ({ summary }) => {
  const cards = [
    {
      title: 'Total Balance',
      amount: summary.totalBalance,
      icon: DollarSign,
      color: 'from-[#FFD700] to-[#B38728]',
      iconBg: 'bg-[#FFD700]/20 text-[#FFD700]',
    },
    {
      title: 'Total Income',
      amount: summary.totalIncome,
      icon: ArrowUpRight,
      color: 'from-[#FCF6BA] to-[#D4AF37]',
      iconBg: 'bg-[#FCF6BA]/20 text-[#FCF6BA]',
    },
    {
      title: 'Total Expense',
      amount: summary.totalExpense,
      icon: ArrowDownRight,
      color: 'from-rose-400 to-rose-600',
      iconBg: 'bg-rose-500/20 text-rose-400',
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div key={idx} className="glass-panel p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
            {/* Subtle gradient background */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.color} rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity`}></div>
            
            <div className="flex justify-between items-start relative z-10">
              <div>
                <p className="text-textMuted text-sm font-medium mb-1">{card.title}</p>
                <h3 className="text-3xl font-bold text-textMain tracking-tight">
                  ${card.amount !== undefined ? card.amount.toFixed(2) : '0.00'}
                </h3>
              </div>
              <div className={`p-3 rounded-xl ${card.iconBg} backdrop-blur-md`}>
                <Icon size={24} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  );
};

export default SummaryCards;
