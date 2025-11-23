import React, { useState } from 'react';
import NavBar from './components/NavBar';
import ConsumerView from './components/ConsumerView';
import FounderLab from './components/FounderLab';
import { AppMode } from './types';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.LANDING);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <NavBar currentMode={mode} setMode={setMode} />

      <main>
        {mode === AppMode.LANDING && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-8 tracking-tight">
              RestRoam <span className="text-teal-600">Autonomous</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto mb-12">
              The world's first on-demand, self-driving restroom network.
              Experience the future of urban relief.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button
                onClick={() => setMode(AppMode.CONSUMER)}
                className="px-8 py-4 bg-teal-600 text-white text-lg font-bold rounded-lg shadow-lg hover:bg-teal-700 hover:-translate-y-1 transition-all"
              >
                Try the App (Demo)
              </button>
              <button
                onClick={() => setMode(AppMode.FOUNDER)}
                className="px-8 py-4 bg-white text-indigo-600 border-2 border-indigo-100 text-lg font-bold rounded-lg shadow-sm hover:border-indigo-200 hover:text-indigo-700 transition-all"
              >
                Founder's Dashboard
              </button>
            </div>

            <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="p-6 bg-white rounded-xl shadow-sm">
                  <div className="text-4xl mb-4">📱</div>
                  <h3 className="text-xl font-bold mb-2">Easy Hailing</h3>
                  <p className="text-slate-500">Tap a button, get relief. Precise geolocation meets autonomous routing.</p>
               </div>
               <div className="p-6 bg-white rounded-xl shadow-sm">
                  <div className="text-4xl mb-4">✨</div>
                  <h3 className="text-xl font-bold mb-2">Hospital Grade</h3>
                  <p className="text-slate-500">Self-cleaning technology with UV-C sterilization after every use.</p>
               </div>
               <div className="p-6 bg-white rounded-xl shadow-sm">
                  <div className="text-4xl mb-4">🚐</div>
                  <h3 className="text-xl font-bold mb-2">Compact Mobility</h3>
                  <p className="text-slate-500">Small footprint vehicles designed for dense urban environments.</p>
               </div>
            </div>
          </div>
        )}

        {mode === AppMode.CONSUMER && <ConsumerView />}
        
        {mode === AppMode.FOUNDER && <FounderLab />}
      </main>
    </div>
  );
};

export default App;
