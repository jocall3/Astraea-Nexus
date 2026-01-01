
import React, { useState, useContext } from 'react';
import { DataProvider, DataContext } from './DataContext';
import { View } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/views/DashboardView';
import PersonalFinanceView from './components/views/PersonalFinanceView';
import CorporateFinanceView from './components/views/CorporateFinanceView';
import Web3HubView from './components/views/Web3HubView';
import MarketplaceView from './components/views/MarketplaceView';
import AIAssistantView from './components/views/AIAssistantView';

const AppContent: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.Dashboard);
  const context = useContext(DataContext);

  if (!context) return null;
  const { isLoading, customBackgroundUrl, activeIllusion } = context;

  const renderView = () => {
    switch (activeView) {
      case View.Dashboard: return <DashboardView />;
      case View.PersonalFinance: return <PersonalFinanceView />;
      case View.CorporateFinance: return <CorporateFinanceView />;
      case View.Web3Hub: return <Web3HubView />;
      case View.Marketplace: return <MarketplaceView />;
      case View.AIAssistant: return <AIAssistantView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className={`flex h-screen w-full relative overflow-hidden transition-all duration-700`}>
      {/* Dynamic Backgrounds */}
      {customBackgroundUrl && (
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center opacity-40 grayscale"
          style={{ backgroundImage: `url(${customBackgroundUrl})` }}
        />
      )}
      {activeIllusion === 'quantum' && (
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-900 opacity-60 animate-pulse" />
      )}
      {activeIllusion === 'neon-pulse' && (
        <div className="absolute inset-0 z-0 bg-[#030712] overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[120px] opacity-20 animate-bounce" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[120px] opacity-20 animate-pulse" />
        </div>
      )}

      {/* Main UI */}
      <div className="flex h-screen w-full relative z-10">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />
        <div className="flex-1 flex flex-col min-w-0">
          <Header activeView={activeView} />
          <main className="flex-1 overflow-y-auto p-4 md:p-8 no-scrollbar">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-full space-y-4">
                <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xl font-medium text-slate-400">Syncing Astraea Nexus...</p>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                {renderView()}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
};

export default App;
