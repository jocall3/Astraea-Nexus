
import React, { useContext, useEffect } from 'react';
import { DataContext } from '../../DataContext';

const MarketplaceView: React.FC = () => {
  const context = useContext(DataContext);
  if (!context) return null;
  const { marketplaceProducts, isMarketplaceLoading, fetchMarketplaceProducts, addProductToTransactions } = context;

  useEffect(() => {
    fetchMarketplaceProducts();
  }, [fetchMarketplaceProducts]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black">Curated Marketplace</h2>
          <p className="text-slate-500">Strategic acquisitions powered by Astraea AI.</p>
        </div>
        <div className="flex space-x-2">
          {['All', 'Home', 'Education', 'Investment', 'Tech'].map(cat => (
            <button key={cat} className="px-4 py-1.5 rounded-full text-xs font-bold border border-white/10 hover:bg-white/5 transition-all">
              {cat}
            </button>
          ))}
        </div>
      </div>

      {isMarketplaceLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="glass p-6 rounded-3xl animate-pulse h-96">
              <div className="w-full h-48 bg-white/5 rounded-2xl mb-4"></div>
              <div className="w-3/4 h-6 bg-white/5 rounded-full mb-2"></div>
              <div className="w-1/2 h-4 bg-white/5 rounded-full"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {marketplaceProducts.map(product => (
            <div key={product.id} className="glass rounded-3xl overflow-hidden group hover:border-indigo-500/50 transition-all duration-300 flex flex-col">
              <div className="h-56 overflow-hidden relative">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold">
                  ${product.price}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">{product.category}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{product.name}</h3>
                <div className="p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/10 mb-6 flex-1">
                  <p className="text-xs text-slate-400 leading-relaxed italic">
                    <span className="text-indigo-400 font-bold">AI Insight:</span> "{product.aiJustification}"
                  </p>
                </div>
                <button 
                  onClick={() => addProductToTransactions(product)}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all active:scale-95"
                >
                  Acquire Asset
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MarketplaceView;
