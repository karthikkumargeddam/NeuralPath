"use client";

import { useState } from 'react';
import Link from 'next/link';
import { cuttingEdgeContent } from '../cuttingEdgeContent';

export default function PhDTheoryPage() {
  const [activeLab, setActiveLab] = useState('week_1');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col p-4 lg:p-8 font-sans relative">
      <div className="w-full max-w-[1200px] mx-auto flex-1 flex flex-col">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-white/10 flex-wrap gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/" className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors shrink-0">
              <span className="text-xl">←</span>
              <span className="font-semibold">Back to Platform</span>
            </Link>
            <Link href="/sandbox" className="bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white py-2 px-4 rounded-lg transition-all flex items-center gap-2 text-sm border border-white/10 shrink-0">
              <span>📚</span>
              <span>General B.Tech/M.Tech Sandbox</span>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">PhD Theory Viewer</span>
            <span className="animate-pulse">✨</span>
          </div>
        </header>

        {/* Content Area */}
        <div className="glass-panel p-6 lg:p-10 border border-white/10 flex flex-col gap-8 bg-white/[0.01] flex-1 rounded-2xl shadow-2xl relative overflow-hidden">
          
          {/* Subtle Background Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-fuchsia-600/10 blur-[100px] rounded-full pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/5 pb-6 relative z-10">
            <div>
              <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-purple-400">
                  Exclusive SOTA Research
                </span>
              </h3>
              <p className="text-sm text-gray-400 mt-2">Deep dive into the theoretical foundations of cutting-edge AI architectures.</p>
            </div>
            
            <div className="w-full md:w-auto">
              <select 
                value={activeLab}
                onChange={(e) => setActiveLab(e.target.value)}
                className="w-full md:w-80 bg-black/50 border border-white/20 rounded-xl px-4 py-3 text-sm font-semibold text-white focus:outline-none focus:border-fuchsia-500 cursor-pointer transition-colors shadow-lg shadow-fuchsia-900/20"
              >
                {Object.keys(cuttingEdgeContent).map(key => (
                  <option key={key} value={key}>{cuttingEdgeContent[key].title}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Theory Rendering Block */}
          <div className="flex-1 bg-[#0c111c]/80 border border-white/5 rounded-xl p-6 lg:p-10 shadow-inner relative z-10 overflow-y-auto custom-scrollbar">
             <div className="max-w-4xl mx-auto">
               {cuttingEdgeContent[activeLab]?.guide ? (
                 cuttingEdgeContent[activeLab].guide
               ) : (
                 <div className="text-gray-500 text-center italic mt-20">Select a week to view its theoretical guide.</div>
               )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
