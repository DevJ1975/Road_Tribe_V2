// ============================================================
// RideHistoryCard Component
// ============================================================
// A larger ride card used on the History screen.
// Displays all ride details plus a type badge.
// ============================================================

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { calendarOutline, locationOutline, timeOutline, speedometerOutline, chevronForwardOutline } from 'ionicons/icons';
import { RideHistoryItem } from '../../../core/models/ride.model';

@Component({
  selector: 'app-ride-history-card',
  templateUrl: './ride-history-card.component.html',
  styleUrls: ['./ride-history-card.component.scss'],
  imports: [CommonModule, IonIcon],
})
export class RideHistoryCardComponent {
  @Input() ride!: RideHistoryItem;

  constructor() {
    addIcons({ calendarOutline, locationOutline, timeOutline, speedometerOutline, chevronForwardOutline });
  }
}
