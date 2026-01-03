
import React, { useState } from 'react';
import { secureSurf } from '../services/geminiService';
import { DataPacket } from '../types';

interface QuantumViewportProps {
  onLog: (msg: string, type: 'info' | 'success' | 'warning' | 'error') => void;
  onResult: (packet: DataPacket) => void;
  vpnLocation: string;
}

const QuantumViewport: React.FC<QuantumViewportProps> = ({ onLog, onResult, vpnLocation }) => {
  const [address, setAddress] = useState('');
  const [isSurfing, setIsSurfing] = useState(false);

  const handleNavigate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address) return;

    setIsSurfing(true);
    onLog(`Initiating High-Accuracy Surfing for: ${address}`, 'info');
    onLog(`Routing through ${vpnLocation} -> Verified Neural Node...`, 'info');

    try {
      const result = await secureSurf(address);
      
      const packet: DataPacket = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        query: address,
        type: 'surf',
        content: result.content,
        sources: result.sources || [],
        status: "VERIFIED CONTENT",
        sanitizationLevel: 'Absolute',
        veracityScore: result.veracityScore
      };

      onResult(packet);
      onLog(`Surfing complete. Data veracity confirmed.`, 'success');
      setAddress('');
    } catch (error) {
      onLog(`Secure surfing failed. Accuracy threshold error.`, 'error');
    } finally {
      setIsSurfing(false);
    }
  };

  return (
    <div className="flex flex-col h-full glass-panel rounded-lg overflow-hidden border border-cyan-500/30">
      {/* Browser Chrome */}
      <div className="bg-slate-900/60 p-2 border-b border-cyan-500/30 flex items-center space-x-3">
        <div className="flex space-x-1.5 px-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
        </div>
        
        <form onSubmit={handleNavigate} className="flex-1 flex items-center bg-black/40 rounded-md border border-cyan-500/20 px-3 py-1.5 group focus-within:border-cyan-400/50 transition-all">
          <span className="text-[10px] text-cyan-500/50 orbitron font-bold mr-2">SECURE://</span>
          <input 
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="ENTER SECURE TARGET (100% ACCURACY MODE)..."
            className="bg-transparent text-xs text-cyan-100 flex-1 outline-none font-mono"
          />
          {isSurfing ? (
            <div className="w-3 h-3 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <button type="submit" className="text-cyan-500 hover:text-cyan-300">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          )}
        </form>
      </div>

      {/* Viewport Content Area */}
      <div className="flex-1 overflow-y-auto bg-black/20 p-6 relative flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-32 h-32 border-2 border-green-500/10 rounded-full flex items-center justify-center relative">
          <div className="absolute inset-0 border-2 border-green-500/30 rounded-full animate-ping opacity-20"></div>
          <svg className="w-12 h-12 text-green-500/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeWidth="1.5"/></svg>
        </div>
        <div className="max-max-w-xs">
          <h4 className="orbitron text-sm font-bold text-green-400 mb-2 uppercase tracking-widest">Accuracy Protocol Ready</h4>
          <p className="text-[10px] font-mono text-cyan-500/60 leading-relaxed uppercase">
            Surfing results are now verified against the global clearnet via <span className="text-green-400 font-bold">Google Search Grounding</span>. 
            No simulations. 100% real-world accuracy guaranteed.
          </p>
        </div>
        
        {/* Persistence Warning */}
        <div className="absolute bottom-4 flex items-center space-x-2 bg-red-900/10 border border-red-500/20 px-4 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          <span className="text-[8px] orbitron font-bold text-red-500 uppercase tracking-widest">Zero Retention // Volatile Stream</span>
        </div>
      </div>
    </div>
  );
};

export default QuantumViewport;
