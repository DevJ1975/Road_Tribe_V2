import { Injectable, NgZone, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { PluginListenerHandle } from '@capacitor/core';
import {
  ActivitySnapshot,
  AltitudeSnapshot,
  MotionAvailability,
  MotionTracking,
  PedometerSnapshot
} from '../native/motion-tracking';

@Injectable({ providedIn: 'root' })
export class MotionTrackingService implements OnDestroy {
  private readonly pedometerSubject = new BehaviorSubject<PedometerSnapshot | null>(null);
  private readonly altitudeSubject = new BehaviorSubject<AltitudeSnapshot | null>(null);
  private readonly activitySubject = new BehaviorSubject<ActivitySnapshot | null>(null);
  private readonly errorSubject = new BehaviorSubject<string | null>(null);

  readonly pedometer$: Observable<PedometerSnapshot | null> = this.pedometerSubject.asObservable();
  readonly altitude$: Observable<AltitudeSnapshot | null> = this.altitudeSubject.asObservable();
  readonly activity$: Observable<ActivitySnapshot | null> = this.activitySubject.asObservable();
  readonly error$: Observable<string | null> = this.errorSubject.asObservable();

  private listeners: PluginListenerHandle[] = [];
  private started = false;

  constructor(private readonly zone: NgZone) {}

  availability(): Promise<MotionAvailability> {
    return MotionTracking.isAvailable();
  }

  async start(): Promise<boolean> {
    if (this.started) return true;
    await this.attachListeners();
    const result = await MotionTracking.start();
    this.started = result.started;
    return this.started;
  }

  async stop(): Promise<void> {
    try {
      await MotionTracking.stop();
    } finally {
      this.started = false;
      await this.detachListeners();
    }
  }

  querySinceMidnight(): Promise<PedometerSnapshot> {
    return MotionTracking.querySinceMidnight();
  }

  ngOnDestroy(): void {
    void this.detachListeners();
  }

  private async attachListeners(): Promise<void> {
    if (this.listeners.length) return;
    this.listeners = await Promise.all([
      MotionTracking.addListener('pedometer', snapshot =>
        this.zone.run(() => this.pedometerSubject.next(snapshot))
      ),
      MotionTracking.addListener('altitude', snapshot =>
        this.zone.run(() => this.altitudeSubject.next(snapshot))
      ),
      MotionTracking.addListener('activity', snapshot =>
        this.zone.run(() => this.activitySubject.next(snapshot))
      ),
      MotionTracking.addListener('error', err =>
        this.zone.run(() => this.errorSubject.next(`${err.source}: ${err.message}`))
      )
    ]);
  }

  private async detachListeners(): Promise<void> {
    const toRemove = this.listeners;
    this.listeners = [];
    await Promise.all(toRemove.map(handle => handle.remove()));
  }
}
