// ============================================================
// TrackerPage — live ride tracking screen.
// ============================================================
// Currently shows a UI-only mockup with zeroed stats.
// TODO (future): wire up GPS via GeolocationService and
//               replace the map placeholder with Leaflet.
// ============================================================

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { playOutline, stopOutline, navigateOutline, locationOutline, timeOutline, speedometerOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tracker',
  templateUrl: './tracker.page.html',
  styleUrls: ['./tracker.page.scss'],
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon],
})
export class TrackerPage {
  isRiding = false;

  /** Live stats — will come from GPS service in future */
  currentSpeed = 0;
  distance = 0.0;
  maxSpeed = 0;
  durationDisplay = '00:00:00';

  // TODO: inject GeolocationService and wire up real GPS data here

  constructor() {
    addIcons({ playOutline, stopOutline, navigateOutline, locationOutline, timeOutline, speedometerOutline });
  }

  onStartRide() {
    this.isRiding = true;
    // TODO: call geolocationService.startWatching() and start a timer
  }

  onStopRide() {
    this.isRiding = false;
    // TODO: call geolocationService.stopWatching() and save ride to history
  }
}
