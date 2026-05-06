import { Injectable, NgZone, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Capacitor, PluginListenerHandle } from '@capacitor/core';
import {
  ActionPerformed,
  PushNotifications,
  PushNotificationSchema,
  Token
} from '@capacitor/push-notifications';

export type PushPermissionState = 'granted' | 'denied' | 'prompt' | 'prompt-with-rationale';

@Injectable({ providedIn: 'root' })
export class PushNotificationsService implements OnDestroy {
  private readonly tokenSubject = new BehaviorSubject<string | null>(null);
  private readonly notificationSubject = new BehaviorSubject<PushNotificationSchema | null>(null);
  private readonly actionSubject = new BehaviorSubject<ActionPerformed | null>(null);
  private readonly errorSubject = new BehaviorSubject<string | null>(null);

  readonly token$: Observable<string | null> = this.tokenSubject.asObservable();
  readonly notification$: Observable<PushNotificationSchema | null> = this.notificationSubject.asObservable();
  readonly action$: Observable<ActionPerformed | null> = this.actionSubject.asObservable();
  readonly error$: Observable<string | null> = this.errorSubject.asObservable();

  private listeners: PluginListenerHandle[] = [];

  constructor(private readonly zone: NgZone) {}

  isSupported(): boolean {
    return Capacitor.isPluginAvailable('PushNotifications');
  }

  async register(): Promise<PushPermissionState | 'unsupported'> {
    if (!this.isSupported()) return 'unsupported';

    const permission = await PushNotifications.requestPermissions();
    if (permission.receive !== 'granted') {
      this.errorSubject.next('Push permission not granted.');
      return permission.receive as PushPermissionState;
    }

    await this.attachListeners();
    await PushNotifications.register();
    return 'granted';
  }

  async unregister(): Promise<void> {
    if (!this.isSupported()) return;
    try {
      await PushNotifications.unregister();
    } finally {
      await this.detachListeners();
      this.tokenSubject.next(null);
    }
  }

  ngOnDestroy(): void {
    void this.detachListeners();
  }

  private async attachListeners(): Promise<void> {
    if (this.listeners.length) return;
    this.listeners = await Promise.all([
      PushNotifications.addListener('registration', (token: Token) =>
        this.zone.run(() => this.tokenSubject.next(token.value))
      ),
      PushNotifications.addListener('registrationError', (err: { error: string }) =>
        this.zone.run(() => this.errorSubject.next(err.error))
      ),
      PushNotifications.addListener('pushNotificationReceived', (notification: PushNotificationSchema) =>
        this.zone.run(() => this.notificationSubject.next(notification))
      ),
      PushNotifications.addListener('pushNotificationActionPerformed', (action: ActionPerformed) =>
        this.zone.run(() => this.actionSubject.next(action))
      )
    ]);
  }

  private async detachListeners(): Promise<void> {
    const toRemove = this.listeners;
    this.listeners = [];
    await Promise.all(toRemove.map(handle => handle.remove()));
  }
}
