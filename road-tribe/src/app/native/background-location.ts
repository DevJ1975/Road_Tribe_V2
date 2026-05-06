import { registerPlugin, PluginListenerHandle } from '@capacitor/core';

export type BackgroundLocationAuthorization =
  | 'not-determined'
  | 'restricted'
  | 'denied'
  | 'when-in-use'
  | 'always'
  | 'unknown';

export type BackgroundLocationAccuracy = 'full' | 'reduced' | 'unknown';

export interface BackgroundLocationPermissionResult {
  status: BackgroundLocationAuthorization;
  accuracy?: BackgroundLocationAccuracy;
}

export interface BackgroundLocationStartOptions {
  background?: boolean;
  significantChangesOnly?: boolean;
  minIntervalSeconds?: number;
  distanceFilterMeters?: number;
}

export interface BackgroundLocationFix {
  latitude: number;
  longitude: number;
  accuracy: number;
  altitude: number;
  altitudeAccuracy: number;
  speed: number | null;
  speedAccuracy: number;
  course: number | null;
  timestamp: number;
}

export interface BackgroundLocationHeading {
  magnetic: number;
  true: number;
  accuracy: number;
  timestamp: number;
}

export interface BackgroundLocationError {
  message: string;
}

export interface BackgroundLocationPlugin {
  requestPermissions(options?: { always?: boolean }): Promise<BackgroundLocationPermissionResult>;
  checkPermissions(): Promise<BackgroundLocationPermissionResult>;
  start(options?: BackgroundLocationStartOptions): Promise<{ watching: boolean }>;
  stop(): Promise<{ watching: boolean }>;
  isWatching(): Promise<{ watching: boolean }>;
  addListener(eventName: 'location', listener: (fix: BackgroundLocationFix) => void): Promise<PluginListenerHandle>;
  addListener(eventName: 'heading', listener: (heading: BackgroundLocationHeading) => void): Promise<PluginListenerHandle>;
  addListener(eventName: 'authorization', listener: (perm: BackgroundLocationPermissionResult) => void): Promise<PluginListenerHandle>;
  addListener(eventName: 'error', listener: (err: BackgroundLocationError) => void): Promise<PluginListenerHandle>;
}

export const BackgroundLocation = registerPlugin<BackgroundLocationPlugin>('BackgroundLocation');
