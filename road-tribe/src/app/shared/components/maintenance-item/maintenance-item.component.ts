// ============================================================
// MaintenanceItem Component
// ============================================================
// Shows one maintenance task in the Garage schedule.
// Displays a green check when up to date, red warning when due.
// ============================================================

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkCircle, alertCircle } from 'ionicons/icons';
import { MaintenanceItem } from '../../../core/models/garage.model';

@Component({
  selector: 'app-maintenance-item',
  templateUrl: './maintenance-item.component.html',
  styleUrls: ['./maintenance-item.component.scss'],
  imports: [CommonModule, IonIcon],
})
export class MaintenanceItemComponent {
  @Input() item!: MaintenanceItem;

  constructor() {
    addIcons({ checkmarkCircle, alertCircle });
  }
}
