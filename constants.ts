
import { VpnCountry } from './types';

export const VPN_COUNTRIES: VpnCountry[] = [
  'Malta', 'UK', 'Italy', 'Romania', 'Spain', 'Sweden', 'Denmark', 'Gibraltar', 'Brazil'
];

export const INITIAL_SYSTEM_STATE = {
  vpnActive: false,
  vpnLocation: 'Malta',
  torNodes: 3,
  onionRouting: true,
  fingerprintRandomized: true,
  canvasNoise: true,
  webRTCProtected: true,
  telemetryBlock: true,
  zeroTraceMode: true,
  decoyTraffic: false,
  emergencyMode: false,
  trafficObfuscation: 'HTTPS-Mimic' as const,
  threatLevel: 'Low' as const,
};
