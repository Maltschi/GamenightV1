import React, { createContext, useContext, useMemo, useState } from 'react';
import type { DeviceMode, Profile } from '../types';

type AppState = {
  deviceMode: DeviceMode;
  setDeviceMode: (mode: DeviceMode) => void;
  profiles: Profile[];
  updateProfile: (id: string, name: string) => void;
  connected: boolean;
  setConnected: (value: boolean) => void;
  roundsPlayed: number;
  addRound: () => void;
};
const initialProfiles: Profile[] = [
  { id: 'player1', name: 'Spieler 1', emoji: '🦊', color: '#4B9DDA' },
  { id: 'player2', name: 'Spieler 2', emoji: '🐻', color: '#A28AE8' }
];
const Context = createContext<AppState | null>(null);
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('single');
  const [profiles, setProfiles] = useState(initialProfiles);
  const [connected, setConnected] = useState(false);
  const [roundsPlayed, setRoundsPlayed] = useState(0);
  const value = useMemo(() => ({
    deviceMode, setDeviceMode,
    profiles,
    updateProfile: (id: string, name: string) => setProfiles(old => old.map(p => p.id === id ? { ...p, name } : p)),
    connected, setConnected,
    roundsPlayed, addRound: () => setRoundsPlayed(n => n + 1)
  }), [deviceMode, profiles, connected, roundsPlayed]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useApp() {
  const value = useContext(Context);
  if (!value) throw new Error('useApp must be used inside AppProvider');
  return value;
}
