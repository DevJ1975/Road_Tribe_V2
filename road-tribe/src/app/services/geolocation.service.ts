import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Geolocation, PermissionStatus } from '@capacitor/geolocation';

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  altitude: number | null;
  heading: number | null;
  speed: number | null;
  timestamp: number;
}

export type GeolocationErrorCode =
  | 'permission-denied'
  | 'position-unavailable'
  | 'timeout'
  | 'unsupported'
  | 'unknown';

export interface GeolocationError {
  code: GeolocationErrorCode;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class GeolocationService {
  private locationSubject = new BehaviorSubject<LocationData | null>(null);
  private errorSubject = new BehaviorSubject<GeolocationError | null>(null);
  private permissionSubject = new BehaviorSubject<PermissionStatus | null>(null);
  private watchId: string | null = null;

  public location$: Observable<LocationData | null> = this.locationSubject.asObservable();
  public error$: Observable<GeolocationError | null> = this.errorSubject.asObservable();
  public permission$: Observable<PermissionStatus | null> = this.permissionSubject.asObservable();

  async ensurePermission(): Promise<PermissionStatus> {
    let status = await Geolocation.checkPermissions();
    if (status.location !== 'granted') {
      status = await Geolocation.requestPermissions({ permissions: ['location'] });
    }
    this.permissionSubject.next(status);
    return status;
  }

  async startWatching(): Promise<void> {
    if (this.watchId !== null) {
      return;
    }

    const status = await this.ensurePermission();
    if (status.location !== 'granted') {
      this.emitError('permission-denied', 'Location permission was not granted.');
      return;
    }

    try {
      this.watchId = await Geolocation.watchPosition(
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
        (position, error) => {
          if (error) {
            this.emitError('unknown', error.message ?? 'Unknown geolocation error.');
            return;
          }
          if (position) {
            this.errorSubject.next(null);
            this.locationSubject.next({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              accuracy: position.coords.accuracy ?? 0,
              altitude: position.coords.altitude,
              heading: position.coords.heading,
              speed: position.coords.speed,
              timestamp: position.timestamp
            });
          }
        }
      );
    } catch (err) {
      this.watchId = null;
      this.emitError('unknown', this.describeError(err));
    }
  }

  async stopWatching(): Promise<void> {
    if (this.watchId === null) {
      return;
    }
    const id = this.watchId;
    this.watchId = null;
    try {
      await Geolocation.clearWatch({ id });
    } catch (err) {
      this.emitError('unknown', this.describeError(err));
    }
  }

  async getCurrentPosition(): Promise<LocationData | null> {
    const status = await this.ensurePermission();
    if (status.location !== 'granted') {
      this.emitError('permission-denied', 'Location permission was not granted.');
      return null;
    }

    try {
      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      });

      this.errorSubject.next(null);
      return {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy ?? 0,
        altitude: position.coords.altitude,
        heading: position.coords.heading,
        speed: position.coords.speed,
        timestamp: position.timestamp
      };
    } catch (err) {
      this.emitError('unknown', this.describeError(err));
      return null;
    }
  }

  get isWatching(): boolean {
    return this.watchId !== null;
  }

  private emitError(code: GeolocationErrorCode, message: string): void {
    this.errorSubject.next({ code, message });
  }

  private describeError(err: unknown): string {
    if (err instanceof Error) {
      return err.message;
    }
    if (typeof err === 'string') {
      return err;
    }
    return 'Unknown geolocation error.';
  }
}
