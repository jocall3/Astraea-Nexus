
import React, { useContext } from 'react';
import { DataContext } from '../../DataContext';

const Web3HubView: React.FC = () => {
  const context = useContext(DataContext);
  if (!context) return null;
  const { cryptoAssets, nftAssets } = context;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black">Decentralized Nexus</h2>
          <p className="text-slate-500">Manage your sovereign assets across multi-chain protocols.</p>
        </div>
        <button className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold transition-all neon-glow">Connect Hardware Wallet</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Crypto Balances */}
          <div className="glass p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <span className="mr-2">💰</span> Liquidity Pools & Balances
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cryptoAssets.map(asset => (
                <div key={asset.id} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-indigo-500/30 transition-all group">
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-xl font-bold text-indigo-400 mb-4">
                      {asset.symbol[0]}
                    </div>
                    <span className={`text-xs font-bold ${asset.change24h >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {asset.change24h > 0 ? '+' : ''}{asset.change24h}%
                    </span>
                  </div>
                  <h4 className="font-bold text-lg">{asset.name}</h4>
                  <p className="text-sm text-slate-500 mb-3">{asset.symbol}</p>
                  <div className="text-2xl font-black text-white">${asset.value.toLocaleString()}</div>
                  <p className="text-[10px] text-slate-600 mt-2 truncate font-mono">{asset.walletAddress}</p>
                </div>
              ))}
            </div>
          </div>

          {/* NFT Gallery */}
          <div className="glass p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <span className="mr-2">🖼️</span> Digital Artifacts (NFTs)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {nftAssets.map(nft => (
                <div key={nft.id} className="group relative rounded-2xl overflow-hidden aspect-square border border-white/5 bg-slate-900">
                  <img src={nft.imageUrl} alt={nft.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-end">
                    <p className="text-xs font-bold text-white truncate">{nft.name}</p>
                    <p className="text-[8px] text-slate-400 truncate">{nft.contractAddress}</p>
                  </div>
                </div>
              ))}
              <button className="aspect-square rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-slate-500 hover:border-indigo-500/50 hover:text-indigo-400 transition-all">
                <span className="text-2xl mb-1">+</span>
                <span className="text-[10px] font-bold uppercase">Mint NFT</span>
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass p-8 rounded-3xl bg-indigo-600/5">
            <h3 className="text-lg font-bold mb-4">Gas Tracker</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                <div className="flex items-center space-x-2">
                  <span className="text-emerald-400">🐢</span>
                  <span className="text-sm font-medium">Slow</span>
                </div>
                <span className="font-bold">12 Gwei</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/10 border border-indigo-500/30">
                <div className="flex items-center space-x-2">
                  <span className="text-indigo-400">⚡</span>
                  <span className="text-sm font-bold">Fast</span>
                </div>
                <span className="font-bold">25 Gwei</span>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-3xl">
            <h3 className="text-lg font-bold mb-4">Governance</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <h4 className="text-sm font-bold mb-1">PIP-42: Treasury Diversification</h4>
                <div className="flex justify-between text-[10px] text-slate-500 mb-2">
                  <span>Voting Ends in 12h</span>
                  <span>72% For</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[72%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Web3HubView;
