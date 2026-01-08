import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { CalendarModule } from './components/CalendarModule';
import { MusicModule } from './components/MusicModule';
import { TeamModule } from './components/TeamModule';
import { FilesPlaceholder, FinancePlaceholder } from './components/Placeholders';
import { NavItem } from './types';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [activeItem, setActiveItem] = useState<NavItem>('pulpit');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] flex font-sans text-slate-200">
      
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <Sidebar 
        activeItem={activeItem} 
        setActiveItem={(item) => {
          setActiveItem(item);
          setIsMobileMenuOpen(false);
        }}
        isOpen={isMobileMenuOpen}
      />

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-slate-800 bg-[#0B1120]">
          <span className="font-bold text-lg text-white">BandSpace</span>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Content Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
           {activeItem === 'pulpit' && <Dashboard onNavigate={setActiveItem} />}
           {activeItem === 'kalendarz' && <CalendarModule />}
           {activeItem === 'muzyka' && <MusicModule />}
           {activeItem === 'zespol' && <TeamModule />}
           {activeItem === 'pliki' && <FilesPlaceholder />}
           {activeItem === 'finanse' && <FinancePlaceholder />}
           
           {/* Fallback for safety */}
           {!['pulpit', 'kalendarz', 'muzyka', 'zespol', 'pliki', 'finanse'].includes(activeItem) && (
             <div className="flex items-center justify-center h-full text-slate-500">
               <div className="text-center">
                 <h2 className="text-xl font-semibold mb-2 text-white capitalize">{activeItem}</h2>
                 <p>Moduł w przygotowaniu...</p>
               </div>
             </div>
           )}
        </div>
      </main>
    </div>
  );
};

export default App;