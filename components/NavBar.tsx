import React from 'react';
import { AppMode } from '../types';

interface NavBarProps {
  currentMode: AppMode;
  setMode: (mode: AppMode) => void;
}

const NavBar: React.FC<NavBarProps> = ({ currentMode, setMode }) => {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setMode(AppMode.LANDING)}>
            <div className="flex-shrink-0 flex items-center gap-2">
              <span className="text-2xl">🚽</span>
              <span className="font-bold text-xl tracking-tight text-teal-600">RestRoam</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setMode(AppMode.CONSUMER)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                currentMode === AppMode.CONSUMER
                  ? 'bg-teal-100 text-teal-700'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Consumer App
            </button>
            <button
              onClick={() => setMode(AppMode.FOUNDER)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                currentMode === AppMode.FOUNDER
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Founder Lab
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
