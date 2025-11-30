import React, { useState } from 'react';
import OfficePlan from './components/OfficePlan';
import Controls from './components/Controls';
import { Sparkles } from 'lucide-react';

// Initial curtain configuration
const INITIAL_CURTAINS = [
  // Top Curve
  { id: 1, style: { top: '15%', left: '25%' }, rotation: -25, isOpen: false },
  { id: 2, style: { top: '8%', left: '40%' }, rotation: -10, isOpen: false },
  { id: 3, style: { top: '8%', left: '60%' }, rotation: 10, isOpen: false },
  { id: 4, style: { top: '15%', left: '75%' }, rotation: 25, isOpen: false },

  // Bottom Curve (Main Windows)
  { id: 5, style: { bottom: '18%', left: '25%' }, rotation: 25, isOpen: false },
  { id: 6, style: { bottom: '10%', left: '40%' }, rotation: 10, isOpen: false },
  { id: 7, style: { bottom: '10%', left: '60%' }, rotation: -10, isOpen: false },
  { id: 8, style: { bottom: '18%', left: '75%' }, rotation: -25, isOpen: false },

  // Side Windows
  { id: 9, style: { top: '40%', left: '5%' }, rotation: -90, isOpen: false },
  { id: 10, style: { top: '40%', right: '5%' }, rotation: 90, isOpen: false },
];

function App() {
  const [curtains, setCurtains] = useState(INITIAL_CURTAINS);

  const handleToggle = (id) => {
    setCurtains(curtains.map(c =>
      c.id === id ? { ...c, isOpen: !c.isOpen } : c
    ));
  };

  const handleOpenAll = () => {
    setCurtains(curtains.map(c => ({ ...c, isOpen: true })));
  };

  const handleCloseAll = () => {
    setCurtains(curtains.map(c => ({ ...c, isOpen: false })));
  };

  const openCount = curtains.filter(c => c.isOpen).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center p-8">
      <header className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full shadow-sm mb-4 border border-gray-100">
          <Sparkles size={16} className="text-indigo-500" />
          <span className="text-xs font-semibold text-gray-600 uppercase tracking-widest">Smart Office</span>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2 tracking-tight">
          Curtain Automation
        </h1>
        <p className="text-gray-500">Interactive control system for office environment</p>
      </header>

      <main className="w-full max-w-7xl">
        <OfficePlan
          curtains={curtains}
          onToggle={handleToggle}
        />
      </main>

      <Controls
        onOpenAll={handleOpenAll}
        onCloseAll={handleCloseAll}
        openCount={openCount}
        totalCount={curtains.length}
      />
    </div>
  );
}

export default App;
