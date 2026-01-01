
import React, { useContext } from 'react';
import { DataContext } from '../../DataContext';

const PersonalFinanceView: React.FC = () => {
  const context = useContext(DataContext);
  if (!context) return null;
  const { assets, financialGoals, budgets } = context;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass p-6 rounded-3xl bg-indigo-600/10 border-indigo-500/30">
          <p className="text-slate-400 text-sm font-medium">Total Balance</p>
          <h3 className="text-3xl font-black mt-2">$245,670.00</h3>
          <p className="text-xs text-emerald-400 mt-2">+3.2% this month</p>
        </div>
        <div className="glass p-6 rounded-3xl">
          <p className="text-slate-400 text-sm font-medium">Total Debt</p>
          <h3 className="text-3xl font-black mt-2">$12,400.00</h3>
          <p className="text-xs text-slate-500 mt-2">Utilization: 8%</p>
        </div>
        <div className="glass p-6 rounded-3xl">
          <p className="text-slate-400 text-sm font-medium">Monthly Savings</p>
          <h3 className="text-3xl font-black mt-2">$2,400.00</h3>
          <p className="text-xs text-indigo-400 mt-2">Target: $3,000.00</p>
        </div>
        <div className="glass p-6 rounded-3xl">
          <p className="text-slate-400 text-sm font-medium">Investments</p>
          <h3 className="text-3xl font-black mt-2">$185,000.00</h3>
          <p className="text-xs text-emerald-400 mt-2">Up 12.4% YTD</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-3xl">
          <h3 className="text-xl font-bold mb-6">Asset Allocation</h3>
          <div className="space-y-6">
            {assets.map(asset => (
              <div key={asset.id}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">{asset.name}</span>
                  <span className="text-slate-400">${asset.value.toLocaleString()}</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500" style={{ width: '45%' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-8 rounded-3xl">
          <h3 className="text-xl font-bold mb-6">Mission Control (Goals)</h3>
          <div className="space-y-6">
            {financialGoals.map(goal => (
              <div key={goal.id} className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold">{goal.name}</h4>
                    <p className="text-xs text-slate-500">Deadline: {goal.deadline}</p>
                  </div>
                  <span className="text-indigo-400 font-bold">
                    {Math.round((goal.currentAmount / goal.targetAmount) * 100)}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500" 
                    style={{ width: `${(goal.currentAmount / goal.targetAmount) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
            <button className="w-full py-3 rounded-xl border border-dashed border-white/20 text-slate-500 hover:text-white hover:border-white/40 transition-all font-medium">
              + Add New Mission
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalFinanceView;
