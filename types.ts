
export interface SystemState {
  vpnActive: boolean;
  vpnLocation: string;
  torNodes: number;
  onionRouting: boolean;
  fingerprintRandomized: boolean;
  canvasNoise: boolean;
  webRTCProtected: boolean;
  telemetryBlock: boolean;
  zeroTraceMode: boolean;
  decoyTraffic: boolean;
  emergencyMode: boolean;
  trafficObfuscation: 'HTTPS-Mimic' | 'Packet-Padding' | 'None';
  threatLevel: 'Low' | 'Medium' | 'High' | 'Critical';
}

export type VpnCountry = 'Malta' | 'UK' | 'Italy' | 'Romania' | 'Spain' | 'Sweden' | 'Denmark' | 'Gibraltar' | 'Brazil';

export interface LogEntry {
  timestamp: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
}

export interface SearchSource {
  uri: string;
  title?: string;
}

export interface DataPacket {
  id: string;
  timestamp: string;
  query: string;
  type: 'search' | 'surf';
  content: string;
  sources: SearchSource[];
  status: string;
  veracityScore?: number;
  dataFidelity?: number;
  sanitizationLevel: 'Standard' | 'Maximum' | 'Absolute';
  isDeepWeb?: boolean;
  engineOrigin?: string;
}

export interface CryptoStatus {
  symbol: string;
  balance: number;
  mixingActive: boolean;
}
