// ============================================================
// StatCard Component
// ============================================================
// A reusable card that shows one metric (e.g. "Total Distance").
// Pages pass data in via @Input() properties.
//
// Usage:
//   <app-stat-card
//     label="Total Distance"
//     [value]="2847"
//     unit="miles"
//     icon="location-outline"
//     iconColor="#6366f1">
//   </app-stat-card>
// ============================================================

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  locationOutline, trendingUpOutline, timeOutline,
  speedometerOutline, bicycleOutline, calendarOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-stat-card',
  templateUrl: './stat-card.component.html',
  styleUrls: ['./stat-card.component.scss'],
  imports: [CommonModule, IonIcon],
})
export class StatCardComponent {
  /** Label shown above the value, e.g. "Total Distance" */
  @Input() label = '';

  /** The numeric or string value to display prominently */
  @Input() value: string | number = '';

  /** Unit label shown after the value, e.g. "miles" */
  @Input() unit = '';

  /** Ionicon name, e.g. "location-outline" */
  @Input() icon = '';

  /** CSS color for the icon background circle */
  @Input() iconColor = '#e8450a';

  constructor() {
    addIcons({
      locationOutline, trendingUpOutline, timeOutline,
      speedometerOutline, bicycleOutline, calendarOutline,
    });
  }
}
