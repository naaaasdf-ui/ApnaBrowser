
import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';

interface QuantumTerminalProps {
  logs: LogEntry[];
  neuralInsight: string;
}

const QuantumTerminal: React.FC<QuantumTerminalProps> = ({ logs, neuralInsight }) => {
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="flex flex-col h-full glass-panel rounded-lg overflow-hidden border border-cyan-500/30">
      <div className="bg-cyan-900/40 px-4 py-2 border-b border-cyan-500/30 flex justify-between items-center">
        <span className="text-xs font-bold orbitron tracking-wider uppercase">Neural Terminal Output</span>
        <div className="flex space-x-1">
          <div className="w-2 h-2 rounded-full bg-red-500"></div>
          <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
        </div>
      </div>
      
      <div className="p-4 flex-1 overflow-y-auto font-mono text-xs leading-relaxed space-y-1" ref={terminalRef}>
        <div className="mb-4 p-2 bg-purple-900/20 border-l-2 border-purple-500 text-purple-200">
          <span className="text-purple-400 uppercase font-bold">[NEURAL INSIGHT]</span>: {neuralInsight}
        </div>
        
        {logs.map((log, i) => (
          <div key={i} className={`flex space-x-2 ${
            log.type === 'error' ? 'text-red-400' : 
            log.type === 'warning' ? 'text-yellow-400' : 
            log.type === 'success' ? 'text-green-400' : 'text-cyan-200'
          }`}>
            <span className="opacity-50">[{log.timestamp}]</span>
            <span className="font-bold">[{log.type.toUpperCase()}]</span>
            <span>{log.message}</span>
          </div>
        ))}
        <div className="inline-block w-2 h-4 bg-cyan-400 animate-pulse ml-1"></div>
      </div>
    </div>
  );
};

export default QuantumTerminal;
