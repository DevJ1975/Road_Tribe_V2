import { Injectable, NgZone, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { PluginListenerHandle } from '@capacitor/core';
import {
  BackgroundLocation,
  BackgroundLocationFix,
  BackgroundLocationHeading,
  BackgroundLocationPermissionResult,
  BackgroundLocationStartOptions
} from '../native/background-location';

@Injectable({ providedIn: 'root' })
export class BackgroundLocationService implements OnDestroy {
  private readonly fixSubject = new BehaviorSubject<BackgroundLocationFix | null>(null);
  private readonly headingSubject = new BehaviorSubject<BackgroundLocationHeading | null>(null);
  private readonly permissionSubject = new BehaviorSubject<BackgroundLocationPermissionResult | null>(null);
  private readonly errorSubject = new BehaviorSubject<string | null>(null);

  readonly fix$: Observable<BackgroundLocationFix | null> = this.fixSubject.asObservable();
  readonly heading$: Observable<BackgroundLocationHeading | null> = this.headingSubject.asObservable();
  readonly permission$: Observable<BackgroundLocationPermissionResult | null> = this.permissionSubject.asObservable();
  readonly error$: Observable<string | null> = this.errorSubject.asObservable();

  private listeners: PluginListenerHandle[] = [];
  private starting = false;

  constructor(private readonly zone: NgZone) {}

  async ensurePermission(always = true): Promise<BackgroundLocationPermissionResult> {
    const status = await BackgroundLocation.requestPermissions({ always });
    this.permissionSubject.next(status);
    return status;
  }

  async start(options?: BackgroundLocationStartOptions): Promise<boolean> {
    if (this.starting) return true;
    this.starting = true;
    try {
      const permission = await this.ensurePermission(options?.background ?? true);
      if (permission.status === 'denied' || permission.status === 'restricted') {
        this.errorSubject.next('Location permission denied.');
        return false;
      }
      await this.attachListeners();
      const result = await BackgroundLocation.start({
        background: true,
        significantChangesOnly: false,
        minIntervalSeconds: 5,
        distanceFilterMeters: 10,
        ...options
      });
      this.errorSubject.next(null);
      return result.watching;
    } catch (err) {
      this.errorSubject.next(err instanceof Error ? err.message : String(err));
      return false;
    } finally {
      this.starting = false;
    }
  }

  async stop(): Promise<void> {
    try {
      await BackgroundLocation.stop();
    } finally {
      await this.detachListeners();
    }
  }

  ngOnDestroy(): void {
    void this.detachListeners();
  }

  private async attachListeners(): Promise<void> {
    if (this.listeners.length) return;
    this.listeners = await Promise.all([
      BackgroundLocation.addListener('location', fix =>
        this.zone.run(() => this.fixSubject.next(fix))
      ),
      BackgroundLocation.addListener('heading', heading =>
        this.zone.run(() => this.headingSubject.next(heading))
      ),
      BackgroundLocation.addListener('authorization', perm =>
        this.zone.run(() => this.permissionSubject.next(perm))
      ),
      BackgroundLocation.addListener('error', err =>
        this.zone.run(() => this.errorSubject.next(err.message))
      )
    ]);
  }

  private async detachListeners(): Promise<void> {
    const toRemove = this.listeners;
    this.listeners = [];
    await Promise.all(toRemove.map(handle => handle.remove()));
  }
}
