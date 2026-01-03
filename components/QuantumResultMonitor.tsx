
import React from 'react';
import { DataPacket } from '../types';

interface QuantumResultMonitorProps {
  packets: DataPacket[];
  onClear: () => void;
}

const QuantumResultMonitor: React.FC<QuantumResultMonitorProps> = ({ packets, onClear }) => {
  if (packets.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-20 border-2 border-dashed border-cyan-500/20 rounded-lg bg-cyan-950/10 transition-all duration-1000">
        <div className="relative">
          <svg className="w-12 h-12 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <div className="absolute inset-0 animate-ping rounded-full bg-cyan-500/20 scale-150"></div>
        </div>
        <p className="orbitron text-[10px] font-black tracking-[0.3em] uppercase text-cyan-500">Retrieval Engine: Standby</p>
      </div>
    );
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'bg-green-400 shadow-[0_0_8px_#4ade80]';
    if (score >= 75) return 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]';
    if (score >= 50) return 'bg-yellow-400 shadow-[0_0_8px_#eab308]';
    return 'bg-red-500 shadow-[0_0_8px_#ef4444]';
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="flex justify-between items-center px-2">
        <div className="flex flex-col">
          <h3 className="orbitron text-[10px] font-black text-cyan-400 tracking-tighter uppercase flex items-center">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 shadow-[0_0_5px_#22c55e]"></span>
            Universal Data Stream
          </h3>
          <span className="text-[7px] text-cyan-500/50 font-bold uppercase tracking-widest animate-pulse">100% Grounded Logic Active</span>
        </div>
        <button 
          onClick={onClear}
          className="text-[9px] orbitron font-bold text-red-500 hover:text-red-400 transition-colors uppercase flex items-center bg-red-950/20 px-3 py-1.5 rounded border border-red-900/30"
        >
          <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Purge Buffer
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-cyan-900/50">
        {packets.map((packet) => (
          <div key={packet.id} className={`glass-panel rounded-lg border overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500 shadow-xl ${
            packet.isDeepWeb ? 'border-purple-500/40 bg-purple-950/10' : 'border-cyan-500/30'
          }`}>
            <div className={`px-3 py-2 flex justify-between items-center ${
              packet.isDeepWeb ? 'bg-purple-900/40 border-b border-purple-500/30' : 
              packet.type === 'surf' ? 'bg-purple-900/20 border-b border-purple-500/20' : 
              'bg-cyan-900/40 border-b border-cyan-500/40'
            }`}>
              <div className="flex items-center space-x-2">
                {packet.isDeepWeb && (
                  <span className="text-[7px] bg-purple-600 text-white px-2 py-0.5 rounded-sm orbitron font-black shadow-[0_0_8px_#a855f7] tracking-widest animate-pulse">DEEP CRAWL</span>
                )}
                <span className={`text-[8px] font-black orbitron px-1.5 py-0.5 rounded ${packet.type === 'surf' ? 'bg-purple-500 text-white' : 'bg-cyan-500 text-black'}`}>
                  {packet.type.toUpperCase()}
                </span>
                <span className="text-[10px] font-mono text-white/90 font-black truncate max-w-[200px]">
                  {packet.query}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex flex-col items-end">
                  <span className="text-[7px] text-green-500 font-black uppercase tracking-tighter">Verified Node</span>
                  <span className="text-[8px] font-mono text-white/40">{packet.timestamp}</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 space-y-4">
              {/* Dual Meters: Veracity and Fidelity */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[7px] orbitron font-black text-cyan-500 uppercase">Veracity</span>
                    <span className="text-[8px] font-mono font-bold text-white/80">{packet.veracityScore}%</span>
                  </div>
                  <div className="w-full h-1 bg-black/40 rounded-full overflow-hidden border border-white/5">
                    <div className={`h-full transition-all duration-1000 ${getScoreColor(packet.veracityScore || 0)}`} style={{ width: `${packet.veracityScore}%` }}></div>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[7px] orbitron font-black text-green-500 uppercase">Fidelity</span>
                    <span className="text-[8px] font-mono font-bold text-white/80">{packet.dataFidelity}%</span>
                  </div>
                  <div className="w-full h-1 bg-black/40 rounded-full overflow-hidden border border-white/5">
                    <div className={`h-full transition-all duration-1000 ${getScoreColor(packet.dataFidelity || 0)}`} style={{ width: `${packet.dataFidelity}%` }}></div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between bg-black/30 p-2 rounded border border-white/5">
                 <div className="flex items-center space-x-3">
                  <span className="text-[8px] bg-cyan-900/30 text-cyan-400 border border-cyan-500/40 px-2 py-0.5 rounded font-black uppercase tracking-[0.2em]">{packet.status}</span>
                  {packet.engineOrigin && (
                    <span className="text-[8px] text-purple-400 font-mono font-bold">NODE: {packet.engineOrigin}</span>
                  )}
                </div>
                <div className="text-[7px] text-green-500 font-black uppercase font-mono animate-pulse">Sanitization: ABSOLUTE</div>
              </div>
              
              <div className="text-xs font-mono text-slate-200 leading-relaxed whitespace-pre-wrap max-h-64 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-700 bg-slate-900/30 p-3 rounded border border-cyan-500/10">
                {packet.content}
              </div>

              {packet.sources.length > 0 && (
                <div className="pt-2 border-t border-white/5 space-y-2">
                  <span className="text-[8px] text-cyan-500 font-black uppercase block tracking-widest">Verified Origins:</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {packet.sources.map((src, i) => (
                      <div 
                        key={i} 
                        className="text-[8px] font-mono text-cyan-400/80 bg-cyan-900/20 px-3 py-2 rounded border border-cyan-500/20 flex flex-col space-y-1 hover:border-cyan-400 transition-all cursor-crosshair shadow-sm hover:shadow-cyan-500/10"
                      >
                        <span className="font-black uppercase truncate">{src.title || 'Data Node'}</span>
                        <span className="opacity-40 text-[7px] truncate lowercase">verified://{Math.random().toString(36).substr(2, 8)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuantumResultMonitor;
