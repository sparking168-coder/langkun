import React, { useState } from 'react';
import { generateBusinessPlanLogic, generateVehicleDesign, chatWithBusinessAdvisor } from '../services/gemini';
import { BusinessPlanSection } from '../types';

const FounderLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bp' | 'design' | 'chat'>('bp');
  const [loading, setLoading] = useState(false);

  // BP State
  const [bpContent, setBpContent] = useState<BusinessPlanSection[]>([]);
  const [bpFocus, setBpFocus] = useState('');
  const [targetMarket, setTargetMarket] = useState('Urban Commuters');

  // Design State
  const [designPrompt, setDesignPrompt] = useState('Cyberpunk minimalistic, matte black');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  
  // Design Features State
  const [hasBidet, setHasBidet] = useState(false);
  const [hasSolar, setHasSolar] = useState(false);
  const [hasWaterless, setHasWaterless] = useState(false);
  const [filtrationLevel, setFiltrationLevel] = useState('Standard');

  // Chat State
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: "user" | "model"; parts: { text: string }[] }[]>([]);

  const handleGenerateBP = async () => {
    if (!bpFocus) return;
    setLoading(true);
    const content = await generateBusinessPlanLogic(bpFocus, targetMarket);
    setBpContent(prev => [...prev, { title: `${bpFocus} - ${targetMarket}`, content }]);
    setLoading(false);
    setBpFocus('');
  };

  const handleGenerateDesign = async () => {
    if (!designPrompt) return;
    setLoading(true);
    try {
      const features = [];
      if (hasBidet) features.push('Built-in Bidet');
      if (hasSolar) features.push('Solar Charging Roof Panels');
      if (hasWaterless) features.push('Waterless Urinals');
      if (filtrationLevel !== 'Standard') features.push(`${filtrationLevel} Air Filtration System`);

      const img = await generateVehicleDesign(designPrompt, features);
      setGeneratedImage(img);
    } catch (e) {
      alert("Failed to generate image. Please try again.");
    }
    setLoading(false);
  };

  const handleChat = async () => {
    if (!chatInput) return;
    const newHistory = [...chatHistory, { role: "user" as const, parts: [{ text: chatInput }] }];
    setChatHistory(newHistory);
    const userInput = chatInput;
    setChatInput(''); // clear early
    
    // Optimistic UI for chat? Maybe just loading state
    const response = await chatWithBusinessAdvisor(newHistory, userInput);
    
    setChatHistory([...newHistory, { role: "model", parts: [{ text: response || "" }] }]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Founder's Lab</h1>
        <p className="text-slate-500 mt-2">Build the business, design the fleet, and refine the pitch.</p>
      </div>

      <div className="flex space-x-4 mb-6 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('bp')}
          className={`pb-3 px-1 border-b-2 font-medium text-sm ${activeTab === 'bp' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
        >
          Business Plan Generator
        </button>
        <button
          onClick={() => setActiveTab('design')}
          className={`pb-3 px-1 border-b-2 font-medium text-sm ${activeTab === 'design' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
        >
          Vehicle Designer
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`pb-3 px-1 border-b-2 font-medium text-sm ${activeTab === 'chat' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
        >
          AI Advisor
        </button>
      </div>

      {activeTab === 'bp' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow border border-slate-200">
              <h3 className="text-lg font-medium mb-4">Drafting Controls</h3>
              
              <label className="block text-sm font-medium text-slate-700 mb-2">Target Market Strategy</label>
              <select
                value={targetMarket}
                onChange={(e) => setTargetMarket(e.target.value)}
                className="w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border p-2 mb-4"
              >
                <option value="Urban Commuters">Urban Commuters</option>
                <option value="Event Venues & Festivals">Event Venues & Festivals</option>
                <option value="Tourist Areas">Tourist Areas</option>
                <option value="Construction Sites">Construction Sites</option>
                <option value="Late Night Economy">Late Night Economy</option>
                <option value="Luxury Private Events">Luxury Private Events</option>
              </select>

              <label className="block text-sm font-medium text-slate-700 mb-2">Section Focus</label>
              <select
                value={bpFocus}
                onChange={(e) => setBpFocus(e.target.value)}
                className="w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border p-2 mb-4"
              >
                <option value="" disabled>Select a section...</option>
                <option value="Executive Summary">Executive Summary</option>
                <option value="Market Problem & Solution">Market Problem & Solution</option>
                <option value="Vehicle Technology & Hygiene">Vehicle Technology & Hygiene</option>
                <option value="Business Model & Revenue">Business Model & Revenue</option>
                <option value="Go-to-Market Strategy">Go-to-Market Strategy</option>
                <option value="Financial Projections">Financial Projections</option>
              </select>
              <button
                onClick={handleGenerateBP}
                disabled={loading || !bpFocus}
                className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {loading ? 'Generating...' : 'Generate Section'}
              </button>
            </div>
            
            <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
              <h4 className="font-semibold text-indigo-800 text-sm mb-2">Pro Tip</h4>
              <p className="text-indigo-600 text-xs">Generate sections one by one to build a comprehensive document. Use the Chat tab to refine specific numbers.</p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {bpContent.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-lg border-2 border-dashed border-slate-300">
                <span className="text-4xl block mb-2">📄</span>
                <p className="text-slate-500">Select a section to start writing your Business Plan.</p>
              </div>
            ) : (
              bpContent.map((section, idx) => (
                <div key={idx} className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4">{section.title}</h2>
                  <div className="prose prose-indigo max-w-none text-slate-600 whitespace-pre-wrap">
                    {section.content}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'design' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow border border-slate-200">
                <h3 className="text-lg font-medium mb-4">Vehicle Specs</h3>
                
                <label className="block text-sm font-medium text-slate-700 mb-2">Design Aesthetic</label>
                <textarea
                  value={designPrompt}
                  onChange={(e) => setDesignPrompt(e.target.value)}
                  className="w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border p-2 mb-4 h-24"
                  placeholder="Describe the vehicle style..."
                />
                
                <div className="space-y-4 mb-6">
                  <label className="block text-sm font-medium text-slate-700">Special Features</label>
                  
                  <div className="space-y-2">
                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={hasBidet}
                        onChange={(e) => setHasBidet(e.target.checked)}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded"
                      />
                      <span className="text-slate-700">Built-in Bidet</span>
                    </label>

                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={hasSolar}
                        onChange={(e) => setHasSolar(e.target.checked)}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded"
                      />
                      <span className="text-slate-700">Solar Charging Roof</span>
                    </label>

                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={hasWaterless}
                        onChange={(e) => setHasWaterless(e.target.checked)}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded"
                      />
                      <span className="text-slate-700">Waterless Urinals</span>
                    </label>
                  </div>

                  <div className="pt-2">
                     <label className="block text-sm font-medium text-slate-700 mb-2">Air Filtration Intensity</label>
                     <select 
                       value={filtrationLevel}
                       onChange={(e) => setFiltrationLevel(e.target.value)}
                       className="w-full border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border p-2"
                     >
                       <option value="Standard">Standard HEPA</option>
                       <option value="High">High Intensity (Odor Neutralizing)</option>
                       <option value="Hospital Grade">Hospital Grade (UV-C + HEPA 14)</option>
                       <option value="Industrial">Industrial Hazmat</option>
                     </select>
                  </div>
                </div>

                <button
                  onClick={handleGenerateDesign}
                  disabled={loading || !designPrompt}
                  className="w-full bg-pink-600 text-white py-2 px-4 rounded-md hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                   {loading ? (
                     <>
                       <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                       </svg>
                       Rendering...
                     </>
                   ) : 'Generate Concept'}
                </button>
              </div>
           </div>
           
           <div className="bg-slate-900 rounded-lg flex items-center justify-center min-h-[400px] overflow-hidden relative">
              {generatedImage ? (
                <img src={generatedImage} alt="Vehicle Concept" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center text-slate-500">
                  <span className="text-4xl block mb-4">🎨</span>
                  <p>Concept art will appear here.</p>
                </div>
              )}
              {loading && (
                 <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <p className="text-white font-mono animate-pulse">Designing vehicle prototype...</p>
                 </div>
              )}
           </div>
        </div>
      )}

      {activeTab === 'chat' && (
        <div className="max-w-3xl mx-auto h-[600px] flex flex-col bg-white rounded-lg shadow border border-slate-200">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {chatHistory.length === 0 && (
               <p className="text-center text-slate-400 mt-20">Ask me anything about the toilet economy.</p>
            )}
            {chatHistory.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-lg px-4 py-2 ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-br-none' 
                    : 'bg-slate-100 text-slate-800 rounded-bl-none'
                }`}>
                  {msg.parts[0].text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-lg">
             <div className="flex gap-2">
               <input
                 type="text"
                 value={chatInput}
                 onChange={(e) => setChatInput(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleChat()}
                 placeholder="Ask about revenue models, sanitation, etc..."
                 className="flex-1 border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border p-2"
               />
               <button
                 onClick={handleChat}
                 className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
               >
                 Send
               </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FounderLab;
