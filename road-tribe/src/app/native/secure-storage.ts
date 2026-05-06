import { registerPlugin } from '@capacitor/core';

export type SecureStorageAccessibility =
  | 'whenUnlocked'
  | 'whenUnlockedThisDeviceOnly'
  | 'afterFirstUnlock'
  | 'afterFirstUnlockThisDeviceOnly'
  | 'whenPasscodeSetThisDeviceOnly';

export interface SecureStorageSetOptions {
  key: string;
  value: string;
  synchronizable?: boolean;
  accessibility?: SecureStorageAccessibility;
}

export interface SecureStoragePlugin {
  set(options: SecureStorageSetOptions): Promise<void>;
  get(options: { key: string }): Promise<{ value: string | null }>;
  remove(options: { key: string }): Promise<void>;
  clear(): Promise<void>;
  keys(): Promise<{ keys: string[] }>;
}

export const SecureStorage = registerPlugin<SecureStoragePlugin>('SecureStorage');
