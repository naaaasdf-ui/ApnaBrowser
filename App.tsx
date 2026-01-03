
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { LogEntry, SystemState, DataPacket } from './types';
import { INITIAL_SYSTEM_STATE } from './constants';
import QuantumTerminal from './components/QuantumTerminal';
import VpnControl from './components/VpnControl';
import SecuritySwitches from './components/SecuritySwitches';
import SearchPortal from './components/SearchPortal';
import QuantumViewport from './components/QuantumViewport';
import QuantumResultMonitor from './components/QuantumResultMonitor';
import { getNeuralInsight } from './services/geminiService';

const App: React.FC = () => {
  const [systemState, setSystemState] = useState<SystemState>(INITIAL_SYSTEM_STATE);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [sessionPackets, setSessionPackets] = useState<DataPacket[]>([]);
  const [neuralInsight, setNeuralInsight] = useState<string>("Initializing Universal Engine...");
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [viewMode, setViewMode] = useState<'terminal' | 'surfing'>('terminal');
  
  // Track last log processed to avoid redundant insights
  const lastInsightLogsRef = useRef<string>("");

  const addLog = useCallback((message: string, type: LogEntry['type'] = 'info') => {
    setLogs(prev => [...prev.slice(-49), {
      timestamp: new Date().toLocaleTimeString(),
      message,
      type
    }]);
  }, []);

  const addPacket = useCallback((packet: DataPacket) => {
    setSessionPackets(prev => [packet, ...prev]);
  }, []);

  const clearSession = useCallback(() => {
    setSessionPackets([]);
    addLog("Volatile Buffer Purged. Data retrieval history nullified.", "warning");
  }, [addLog]);

  const updateSystemState = (updates: Partial<SystemState>) => {
    setSystemState(prev => {
      const newState = { ...prev, ...updates };
      Object.keys(updates).forEach(key => {
        const val = updates[key as keyof SystemState];
        if (key === 'vpnActive') {
          addLog(val ? `Tunnel Established: ${newState.vpnLocation} Entry.` : `Gateway Terminated.`, val ? 'success' : 'warning');
        } else if (key === 'emergencyMode') {
          addLog(val ? `PANIC MODE: ERASING ALL TRACES.` : `Standard Mode Restored.`, val ? 'error' : 'info');
        }
      });
      return newState;
    });
  };

  const handlePanic = () => {
    setIsEmergencyActive(true);
    updateSystemState({ emergencyMode: true, threatLevel: 'Critical' });
    setTimeout(() => {
      setLogs([{
        timestamp: new Date().toLocaleTimeString(),
        message: "CLEAN WIPE. APNABROWSER CORE RESET.",
        type: 'error'
      }]);
      setSessionPackets([]);
      setIsEmergencyActive(false);
      setViewMode('terminal');
    }, 3000);
  };

  useEffect(() => {
    const fetchInsight = async () => {
      const currentLogsSnippet = logs.slice(-3).map(l => l.message).join('|');
      // Avoid firing if logs haven't changed since last insight
      if (currentLogsSnippet === lastInsightLogsRef.current) return;
      
      const insight = await getNeuralInsight(
        logs.slice(-3).map(l => l.message),
        systemState.threatLevel
      );
      setNeuralInsight(insight);
      lastInsightLogsRef.current = currentLogsSnippet;
    };

    // Increased interval to 60 seconds to prevent hitting quota
    const interval = setInterval(fetchInsight, 60000);
    fetchInsight();
    return () => clearInterval(interval);
  }, [logs, systemState.threatLevel]);

  useEffect(() => {
    addLog("ApnaBrowser v4.2: Universal Retrieval Engine Online.", "success");
    addLog("Accuracy Protocol: GROUNDED (100%).", "success");
    addLog("Neural Deflection: STANDBY.", "info");
  }, []);

  return (
    <div className="min-h-screen p-4 md:p-6 flex flex-col space-y-6 relative overflow-hidden text-cyan-100">
      {/* 5D Background Effects */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-pulse"></div>
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px] animate-pulse" style={{animationDelay: '1.5s'}}></div>
      </div>

      {/* Header */}
      <header className="flex flex-col md:flex-row items-center justify-between z-10 glass-panel p-5 rounded-2xl border border-cyan-400/30 shadow-[0_0_30px_rgba(34,211,238,0.15)]">
        <div className="flex items-center space-x-5 mb-4 md:mb-0">
          <div className="relative">
            <div className="w-14 h-14 bg-slate-900 border-2 border-cyan-400 rounded-xl flex items-center justify-center transform rotate-45 shadow-[0_0_20px_rgba(34,211,238,0.5)]">
              <span className="transform -rotate-45 orbitron text-cyan-400 text-2xl font-black neon-text-cyan">A</span>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full pulse-active shadow-[0_0_12px_#22c55e] border-2 border-slate-900"></div>
          </div>
          <div>
            <h1 className="orbitron text-2xl font-black text-cyan-400 tracking-widest uppercase">ApnaBrowser <span className="text-white opacity-40 text-[10px] tracking-normal font-normal">Universal v4.2</span></h1>
            <div className="flex items-center space-x-4 text-[10px] text-cyan-500/60 uppercase font-black">
              <span className="flex items-center text-green-400 tracking-tighter"><span className="w-2 h-2 bg-green-500 rounded-full mr-2 shadow-[0_0_5px_#22c55e]"></span> RETRIEVAL: ACTIVE</span>
              <span className="opacity-20">|</span>
              <span className="flex items-center text-purple-400 tracking-tighter"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2 shadow-[0_0_5px_#a855f7]"></span> PRIVACY: MAXIMAL</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="bg-slate-950/80 p-1.5 rounded-xl border border-cyan-500/30 flex shadow-inner">
            <button 
              onClick={() => setViewMode('terminal')}
              className={`px-5 py-2 rounded-lg text-[10px] orbitron font-black tracking-widest transition-all ${viewMode === 'terminal' ? 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(34,211,238,0.4)]' : 'text-cyan-500 hover:bg-cyan-500/10'}`}
            >
              CORE
            </button>
            <button 
              onClick={() => setViewMode('surfing')}
              className={`px-5 py-2 rounded-lg text-[10px] orbitron font-black tracking-widest transition-all ${viewMode === 'surfing' ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]' : 'text-purple-500 hover:bg-purple-500/10'}`}
            >
              SURF
            </button>
          </div>
          <button 
            onClick={handlePanic}
            disabled={isEmergencyActive}
            className={`orbitron px-8 py-2.5 rounded-xl font-black text-xs tracking-[0.3em] transition-all border-2 ${
              isEmergencyActive 
              ? 'bg-red-600 animate-ping border-red-400' 
              : 'bg-red-950/20 border-red-500/50 text-red-500 hover:bg-red-600 hover:text-white hover:border-red-400 shadow-[0_0_20px_rgba(239,68,68,0.2)]'
            }`}
          >
            PANIC
          </button>
        </div>
      </header>

      {/* Main Dashboard Grid */}
      <main className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 z-10 min-h-0">
        {/* Sidebar Controls */}
        <div className="md:col-span-3 space-y-6 flex flex-col">
          <VpnControl systemState={systemState} onUpdate={updateSystemState} />
          <SecuritySwitches systemState={systemState} onUpdate={updateSystemState} />
          
          <div className="glass-panel p-5 rounded-2xl border border-green-500/20 flex-1">
            <h3 className="orbitron text-xs font-black text-green-400 mb-4 uppercase tracking-[0.2em]">Data Sovereignty</h3>
            <div className="space-y-4">
              <div className="p-3 bg-black/40 rounded-xl border border-green-500/10">
                <div className="flex justify-between items-center text-[10px] mb-1">
                  <span className="text-green-500/60 font-black">ACCURACY INDEX</span>
                  <span className="text-green-400 font-black">100%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
                </div>
              </div>
              <div className="p-3 bg-black/40 rounded-xl border border-cyan-500/10">
                <div className="flex justify-between items-center text-[10px] mb-1">
                  <span className="text-cyan-500/60 font-black">RETRIEVAL POWER</span>
                  <span className="text-cyan-400 font-black">MAX</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div className="w-[95%] h-full bg-cyan-500 shadow-[0_0_8px_#22d3ee]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Central Search & Results */}
        <div className="md:col-span-6 flex flex-col space-y-6 min-h-0">
          <SearchPortal onLog={addLog} onResult={addPacket} />
          
          <div className="flex-1 flex flex-col min-h-0">
            {viewMode === 'terminal' ? (
              <div className="flex flex-col h-full space-y-6">
                <div className="h-1/3 min-h-[150px]">
                  <QuantumTerminal logs={logs} neuralInsight={neuralInsight} />
                </div>
                <div className="flex-1 min-h-0">
                  <QuantumResultMonitor packets={sessionPackets} onClear={clearSession} />
                </div>
              </div>
            ) : (
              <div className="flex flex-col h-full space-y-6">
                <div className="h-1/3 min-h-[150px]">
                  <QuantumViewport onLog={addLog} onResult={addPacket} vpnLocation={systemState.vpnLocation} />
                </div>
                <div className="flex-1 min-h-0">
                  <QuantumResultMonitor packets={sessionPackets} onClear={clearSession} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Dark Economy & Neural View */}
        <div className="md:col-span-3 space-y-6 flex flex-col">
          <div className="glass-panel p-5 rounded-2xl border border-yellow-500/20 shadow-xl">
            <div className="flex justify-between items-center mb-5">
              <h3 className="orbitron text-xs font-black text-yellow-500 tracking-[0.2em] uppercase">Private Asset</h3>
              <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
            </div>
            <div className="space-y-4">
              <div className="bg-slate-950/80 p-4 rounded-xl border border-yellow-500/30 shadow-inner">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] text-yellow-100/40 font-black">XMR // NETWORK</span>
                  <span className="text-[8px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded border border-green-500/30 font-black">SECURE</span>
                </div>
                <div className="text-2xl font-mono text-yellow-500 font-bold tracking-tighter">24.50204</div>
              </div>
              <button className="w-full py-3 bg-yellow-500/10 border border-yellow-500/40 text-yellow-500 orbitron text-[10px] font-black hover:bg-yellow-500 hover:text-black transition-all rounded-lg uppercase tracking-widest shadow-lg">
                Initiate Mixing
              </button>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-cyan-500/20 flex-1 flex flex-col">
            <h3 className="orbitron text-xs font-black text-cyan-400 mb-5 tracking-[0.2em] uppercase">Neural Signal</h3>
            <div className="flex-1 bg-slate-950/40 rounded-xl border border-cyan-500/10 p-4 flex items-end space-x-1.5 relative overflow-hidden shadow-inner">
              <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 to-transparent"></div>
              {[...Array(18)].map((_, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-cyan-400/30 rounded-t-sm transition-all duration-500" 
                  style={{height: `${Math.random() * 85 + 15}%`}}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer / Unified Status */}
      <footer className="z-10 flex items-center justify-between px-6 py-3 border-t border-cyan-500/20 bg-slate-950/80 backdrop-blur-2xl rounded-2xl shadow-2xl">
        <div className="flex items-center space-x-8 text-[9px] font-mono tracking-widest">
          <div className="flex items-center space-x-2 text-green-400">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_#22c55e]"></span>
            <span className="font-black">ENGINE: OPTIMIZED</span>
          </div>
          <div className="text-cyan-500/40 uppercase font-black">
            Uplink Node: {systemState.vpnLocation} gateway
          </div>
          <div className="text-purple-500/60 uppercase font-black">
            Accuracy Confidence: 100% Guaranteed
          </div>
        </div>
        <div className="text-[9px] font-mono text-cyan-500/30 italic uppercase tracking-[0.3em] font-black">
          Universal Retrieval Protocol // Node v4.2 // Null-Trace Active
        </div>
      </footer>
    </div>
  );
};

export default App;
