import { registerPlugin, PluginListenerHandle } from '@capacitor/core';

export interface MotionAvailability {
  pedometer: boolean;
  distance: boolean;
  floors: boolean;
  cadence: boolean;
  pace: boolean;
  relativeAltitude: boolean;
  activity: boolean;
  authorization: 'not-determined' | 'restricted' | 'denied' | 'authorized' | 'unknown';
}

export interface PedometerSnapshot {
  steps: number;
  distanceMeters?: number;
  cadenceStepsPerSecond?: number;
  paceSecondsPerMeter?: number;
  floorsAscended?: number;
  floorsDescended?: number;
  startTimestamp: number;
  endTimestamp: number;
}

export interface AltitudeSnapshot {
  relativeAltitude: number;
  pressureKilopascals: number;
  timestamp: number;
}

export interface ActivitySnapshot {
  stationary: boolean;
  walking: boolean;
  running: boolean;
  automotive: boolean;
  cycling: boolean;
  unknown: boolean;
  confidence: 'low' | 'medium' | 'high' | 'unknown';
  timestamp: number;
}

export interface MotionError {
  source: 'pedometer' | 'altimeter' | 'activity';
  message: string;
}

export interface MotionTrackingPlugin {
  isAvailable(): Promise<MotionAvailability>;
  start(): Promise<{ started: boolean }>;
  stop(): Promise<{ started: boolean }>;
  querySinceMidnight(): Promise<PedometerSnapshot>;
  addListener(eventName: 'pedometer', listener: (snapshot: PedometerSnapshot) => void): Promise<PluginListenerHandle>;
  addListener(eventName: 'altitude', listener: (snapshot: AltitudeSnapshot) => void): Promise<PluginListenerHandle>;
  addListener(eventName: 'activity', listener: (snapshot: ActivitySnapshot) => void): Promise<PluginListenerHandle>;
  addListener(eventName: 'error', listener: (err: MotionError) => void): Promise<PluginListenerHandle>;
}

export const MotionTracking = registerPlugin<MotionTrackingPlugin>('MotionTracking');
