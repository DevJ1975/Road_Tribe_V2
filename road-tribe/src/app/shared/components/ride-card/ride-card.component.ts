// ============================================================
// RideCard Component
// ============================================================
// A compact card showing a recent ride on the Dashboard.
// Receives a RideSummary object via @Input().
// ============================================================

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { calendarOutline } from 'ionicons/icons';
import { RideSummary } from '../../../core/models/dashboard.model';

@Component({
  selector: 'app-ride-card',
  templateUrl: './ride-card.component.html',
  styleUrls: ['./ride-card.component.scss'],
  imports: [CommonModule, IonIcon],
})
export class RideCardComponent {
  @Input() ride!: RideSummary;

  constructor() {
    addIcons({ calendarOutline });
  }
}
