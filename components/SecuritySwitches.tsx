
import React from 'react';
import { SystemState } from '../types';

interface SecuritySwitchesProps {
  systemState: SystemState;
  onUpdate: (updates: Partial<SystemState>) => void;
}

const SecuritySwitches: React.FC<SecuritySwitchesProps> = ({ systemState, onUpdate }) => {
  const switches = [
    { label: 'Fingerprint Randomization', key: 'fingerprintRandomized', color: 'purple' },
    { label: 'Canvas Noise Injection', key: 'canvasNoise', color: 'purple' },
    { label: 'WebRTC Leak Shield', key: 'webRTCProtected', color: 'purple' },
    { label: 'Telemetry/Pixel Block', key: 'telemetryBlock', color: 'cyan' },
    { label: 'Zero-Trace Persistence', key: 'zeroTraceMode', color: 'red' },
    { label: 'Decoy Traffic Stream', key: 'decoyTraffic', color: 'cyan' },
  ];

  return (
    <div className="glass-panel p-4 rounded-lg border border-purple-500/20 space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="orbitron text-sm font-bold text-purple-400 tracking-widest uppercase">Privacy Hardening</h3>
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
      </div>
      
      <div className="space-y-2.5">
        {switches.map((sw) => (
          <div 
            key={sw.key} 
            className="flex items-center justify-between group cursor-pointer" 
            onClick={() => onUpdate({ [sw.key]: !systemState[sw.key as keyof SystemState] })}
          >
            <div className="flex flex-col">
              <span className={`text-[10px] uppercase font-bold ${
                sw.color === 'purple' ? 'text-purple-200/80' : 
                sw.color === 'cyan' ? 'text-cyan-200/80' : 'text-red-400/80'
              } group-hover:opacity-100 transition-opacity`}>
                {sw.label}
              </span>
            </div>
            <div className={`w-8 h-4 rounded-full p-0.5 transition-colors ${
              systemState[sw.key as keyof SystemState] 
                ? (sw.color === 'red' ? 'bg-red-600' : sw.color === 'cyan' ? 'bg-cyan-600' : 'bg-purple-600') 
                : 'bg-slate-800'
            }`}>
              <div className={`w-3 h-3 rounded-full bg-white transition-transform ${systemState[sw.key as keyof SystemState] ? 'translate-x-4' : 'translate-x-0'}`}></div>
            </div>
          </div>
        ))}
        
        <div className="pt-2 border-t border-white/5">
          <label className="text-[9px] text-purple-500/50 uppercase font-black block mb-2">Advanced Traffic Masking</label>
          <div className="grid grid-cols-2 gap-2">
            {['HTTPS-Mimic', 'Packet-Padding'].map((type) => (
              <button
                key={type}
                onClick={() => onUpdate({ trafficObfuscation: type as any })}
                className={`py-1 text-[9px] rounded border transition-all orbitron font-bold ${
                  systemState.trafficObfuscation === type 
                    ? 'bg-purple-900/40 border-purple-400 text-purple-300' 
                    : 'bg-slate-900/50 border-purple-900/20 text-purple-600 hover:border-purple-500/40'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecuritySwitches;
