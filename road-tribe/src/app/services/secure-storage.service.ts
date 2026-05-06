import { Injectable } from '@angular/core';
import { SecureStorage, SecureStorageAccessibility } from '../native/secure-storage';

export interface SecureStorageOptions {
  synchronizable?: boolean;
  accessibility?: SecureStorageAccessibility;
}

@Injectable({ providedIn: 'root' })
export class SecureStorageService {
  async set(key: string, value: string, options: SecureStorageOptions = {}): Promise<void> {
    await SecureStorage.set({ key, value, ...options });
  }

  async get(key: string): Promise<string | null> {
    const result = await SecureStorage.get({ key });
    return result.value;
  }

  async remove(key: string): Promise<void> {
    await SecureStorage.remove({ key });
  }

  async clear(): Promise<void> {
    await SecureStorage.clear();
  }

  async listKeys(): Promise<string[]> {
    const result = await SecureStorage.keys();
    return result.keys;
  }
}
