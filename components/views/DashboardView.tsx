
import React, { useContext } from 'react';
import { DataContext } from '../../DataContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const DashboardView: React.FC = () => {
  const context = useContext(DataContext);
  if (!context) return null;
  const { transactions, dynamicKpis, aiInsights, creditScore } = context;

  const chartData = [
    { name: 'Mon', income: 4000, expense: 2400 },
    { name: 'Tue', income: 3000, expense: 1398 },
    { name: 'Wed', income: 2000, expense: 9800 },
    { name: 'Thu', income: 2780, expense: 3908 },
    { name: 'Fri', income: 1890, expense: 4800 },
    { name: 'Sat', income: 2390, expense: 3800 },
    { name: 'Sun', income: 3490, expense: 4300 },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {dynamicKpis.map(kpi => (
          <div key={kpi.id} className="glass p-6 rounded-3xl group hover:border-indigo-500/50 transition-all duration-300">
            <p className="text-slate-400 text-sm font-medium">{kpi.label}</p>
            <div className="flex items-end justify-between mt-2">
              <h3 className="text-3xl font-bold tracking-tight text-white">{kpi.value}</h3>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${kpi.trend === 'up' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                {kpi.trend === 'up' ? '↑' : '↓'} 12%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass p-8 rounded-3xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold">Flow Analysis</h3>
            <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-sm outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="income" stroke="#6366f1" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insights & Score */}
        <div className="space-y-6">
          <div className="glass p-8 rounded-3xl text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <span className="w-3 h-3 bg-indigo-500 rounded-full animate-ping block"></span>
            </div>
            <h3 className="text-slate-400 text-sm font-medium mb-1">Credit Score</h3>
            <div className="text-6xl font-black text-white my-4">{creditScore?.score}</div>
            <p className="text-emerald-400 font-bold text-sm">Excellent</p>
            <div className="mt-6 flex justify-center space-x-1">
              {[...Array(10)].map((_, i) => (
                <div key={i} className={`h-1.5 w-6 rounded-full ${i < 8 ? 'bg-indigo-500' : 'bg-white/10'}`} />
              ))}
            </div>
          </div>

          <div className="glass p-6 rounded-3xl h-full">
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <span className="mr-2">✨</span> AI Insights
            </h3>
            <div className="space-y-4">
              {aiInsights.map(insight => (
                <div key={insight.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                  <div className="flex items-center space-x-2 mb-1">
                    <div className={`w-2 h-2 rounded-full ${insight.type === 'opportunity' ? 'bg-indigo-500' : 'bg-amber-500'}`} />
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{insight.type}</span>
                  </div>
                  <h4 className="font-semibold text-slate-200 group-hover:text-white transition-colors">{insight.title}</h4>
                  <p className="text-sm text-slate-400 mt-1 line-clamp-2">{insight.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass p-8 rounded-3xl">
        <h3 className="text-xl font-bold mb-6">Quantum Ledger</h3>
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-500 border-b border-white/5">
                <th className="pb-4 font-medium">Description</th>
                <th className="pb-4 font-medium">Category</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {transactions.slice(0, 5).map(tx => (
                <tr key={tx.id} className="group hover:bg-white/5 transition-all">
                  <td className="py-4 font-medium text-slate-200">{tx.description}</td>
                  <td className="py-4">
                    <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold">
                      {tx.category}
                    </span>
                  </td>
                  <td className="py-4 text-slate-400 text-sm">{tx.date}</td>
                  <td className={`py-4 text-right font-bold ${tx.type === 'income' ? 'text-emerald-400' : 'text-slate-200'}`}>
                    {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
