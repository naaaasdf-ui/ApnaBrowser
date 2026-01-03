
import React from 'react';
import { VpnCountry, SystemState } from '../types';
import { VPN_COUNTRIES } from '../constants';

interface VpnControlProps {
  systemState: SystemState;
  onUpdate: (updates: Partial<SystemState>) => void;
}

const VpnControl: React.FC<VpnControlProps> = ({ systemState, onUpdate }) => {
  return (
    <div className="glass-panel p-4 rounded-lg border border-cyan-500/20 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="orbitron text-sm font-bold text-cyan-400 tracking-widest uppercase">Connectivity Matrix</h3>
        <div className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${systemState.vpnActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
          {systemState.vpnActive ? 'Encrypted' : 'Exposed'}
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-[10px] text-cyan-500/70 uppercase block mb-1">Tunnel Gateway</label>
          <select 
            className="w-full bg-slate-900/50 border border-cyan-500/30 rounded px-2 py-1.5 text-xs text-cyan-100 outline-none focus:border-cyan-400"
            value={systemState.vpnLocation}
            onChange={(e) => onUpdate({ vpnLocation: e.target.value })}
            disabled={systemState.vpnActive}
          >
            {VPN_COUNTRIES.map(country => (
              <option key={country} value={country}>{country} Secure Node</option>
            ))}
          </select>
        </div>

        <button 
          onClick={() => onUpdate({ vpnActive: !systemState.vpnActive })}
          className={`w-full py-2 rounded text-xs orbitron font-bold transition-all ${
            systemState.vpnActive 
              ? 'bg-red-900/30 text-red-400 border border-red-500/50 hover:bg-red-900/50' 
              : 'bg-cyan-900/30 text-cyan-400 border border-cyan-500/50 hover:bg-cyan-900/50'
          }`}
        >
          {systemState.vpnActive ? 'TERMINATE UPLINK' : 'INITIATE SECURE VPN'}
        </button>

        <div className="pt-2 border-t border-cyan-500/10 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-cyan-500/70">Tor Onion Relay</span>
            <input 
              type="checkbox" 
              checked={systemState.onionRouting} 
              onChange={(e) => onUpdate({ onionRouting: e.target.checked })}
              className="accent-cyan-400"
            />
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-cyan-500/70">Relay Hops</span>
            <input 
              type="range" 
              min="3" max="7" 
              value={systemState.torNodes}
              onChange={(e) => onUpdate({ torNodes: parseInt(e.target.value) })}
              className="accent-cyan-400 w-24 h-1 bg-slate-800 rounded-lg cursor-pointer"
            />
            <span className="text-cyan-300 font-bold">{systemState.torNodes}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VpnControl;
