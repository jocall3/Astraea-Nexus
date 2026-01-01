
import React, { useContext } from 'react';
import { DataContext } from '../../DataContext';

const CorporateFinanceView: React.FC = () => {
  const context = useContext(DataContext);
  if (!context) return null;
  const { corporateCards, invoices, paymentOrders } = context;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black">Visionary Tech Corp Operations</h2>
        <div className="flex space-x-3">
          <button className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-xl text-sm font-bold transition-all">New Payment Order</button>
          <button className="bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl text-sm font-bold transition-all">Export Reports</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Cards */}
        <div className="glass p-8 rounded-3xl">
          <h3 className="text-xl font-bold mb-6 flex items-center">
            <span className="mr-2">💳</span> Commercial Cards
          </h3>
          <div className="space-y-4">
            {corporateCards.map(card => (
              <div key={card.id} className="p-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4">
                  <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${card.frozen ? 'bg-red-500' : 'bg-emerald-500'}`}>
                    {card.frozen ? 'Frozen' : 'Active'}
                  </div>
                </div>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Standard Corporate</p>
                <h4 className="text-xl font-bold mt-2">•••• •••• •••• {card.last4}</h4>
                <div className="mt-6 flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-slate-500">Cardholder</p>
                    <p className="text-sm font-bold">{card.holder}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500">Utilization</p>
                    <p className="text-sm font-bold">${card.spent.toLocaleString()} / ${card.limit.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Invoices */}
        <div className="glass p-8 rounded-3xl">
          <h3 className="text-xl font-bold mb-6 flex items-center">
            <span className="mr-2">📄</span> Pending Invoices
          </h3>
          <div className="space-y-3">
            {invoices.map(inv => (
              <div key={inv.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div>
                  <h4 className="font-bold text-slate-200">{inv.vendor}</h4>
                  <p className="text-xs text-slate-500">Due: {inv.dueDate}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-white">${inv.amount.toLocaleString()}</p>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-bold uppercase">{inv.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass p-8 rounded-3xl">
        <h3 className="text-xl font-bold mb-6">Treasury Pipeline</h3>
        <div className="space-y-4">
          {paymentOrders.map(order => (
            <div key={order.id} className="flex flex-wrap items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                  💸
                </div>
                <div>
                  <h4 className="font-bold">{order.recipient}</h4>
                  <p className="text-xs text-slate-500">ID: {order.id} • Created {order.createdAt}</p>
                </div>
              </div>
              <div className="flex items-center space-x-8 mt-4 sm:mt-0">
                <div className="text-right">
                  <p className="font-bold">${order.amount.toLocaleString()}</p>
                  <p className="text-xs text-slate-500">{order.currency}</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold">
                  {order.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CorporateFinanceView;
