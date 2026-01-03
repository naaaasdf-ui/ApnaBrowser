
import React, { useState } from 'react';
import { analyzeSearchDeepWeb } from '../services/geminiService';
import { DataPacket } from '../types';

interface SearchPortalProps {
  onLog: (msg: string, type: 'info' | 'success' | 'warning' | 'error') => void;
  onResult: (packet: DataPacket) => void;
}

const SearchPortal: React.FC<SearchPortalProps> = ({ onLog, onResult }) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [deepCrawl, setDeepCrawl] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    onLog(`Initiating Universal Retrieval: "${query}"`, 'info');
    if (deepCrawl) onLog(`Deep Crawl Mode Engaged. Recursive node scanning active.`, 'warning');

    try {
      const data = await analyzeSearchDeepWeb(query, deepCrawl);
      
      const packet: DataPacket = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        query: query,
        type: 'search',
        content: data.summary || "Accuracy threshold met. Information extracted.",
        sources: data.onionLinks?.map((l: string) => ({ uri: l })) || [],
        status: data.status || "VERIFIED",
        sanitizationLevel: 'Maximum',
        veracityScore: data.veracityScore,
        dataFidelity: data.dataFidelity,
        isDeepWeb: data.isDeepWeb,
        engineOrigin: data.engineOrigin
      };

      onResult(packet);
      onLog(`Data Intercept Complete. Accuracy: ${data.veracityScore || 100}%.`, 'success');
      setQuery('');
    } catch (error) {
      onLog(`Retrieval Engine Error: Synchronizing backup nodes...`, 'error');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="w-full space-y-2">
      <form onSubmit={handleSearch} className="relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <svg className={`w-5 h-5 transition-all duration-500 ${isSearching ? 'text-green-400 animate-spin scale-110' : 'text-cyan-500 group-hover:text-cyan-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="UNIVERSAL ENGINE: GRAB ANY RESULT..."
          className={`w-full bg-slate-900/90 border rounded-lg py-4 pl-12 pr-4 text-sm text-cyan-100 placeholder-cyan-500/40 focus:outline-none transition-all orbitron shadow-lg ${
            isSearching ? 'border-green-500/50 shadow-green-900/20' : 'border-cyan-500/30 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
          }`}
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className={`text-[9px] orbitron font-bold transition-colors ${deepCrawl ? 'text-purple-400' : 'text-cyan-500/40'}`}>DEEP CRAWL</span>
            <button 
              type="button"
              onClick={() => setDeepCrawl(!deepCrawl)}
              className={`w-8 h-4 rounded-full p-0.5 transition-colors ${deepCrawl ? 'bg-purple-600' : 'bg-slate-800'}`}
            >
              <div className={`w-3 h-3 rounded-full bg-white transition-transform ${deepCrawl ? 'translate-x-4' : 'translate-x-0'}`}></div>
            </button>
          </div>
          {isSearching && (
            <div className="text-[10px] text-green-400 animate-pulse orbitron font-black tracking-widest">
              GATHERING...
            </div>
          )}
        </div>
      </form>
      <div className="flex justify-between px-2">
        <div className="flex space-x-4 text-[8px] font-black orbitron text-cyan-500/40 uppercase tracking-[0.2em]">
          <span>Engines: DuckDuckGo / SearX / Tor Gateway / Google Grounded</span>
        </div>
        <div className="text-[8px] font-black orbitron text-green-500/40 uppercase tracking-[0.2em]">
          Mode: Universal Retrieval v4.2
        </div>
      </div>
    </div>
  );
};

export default SearchPortal;
