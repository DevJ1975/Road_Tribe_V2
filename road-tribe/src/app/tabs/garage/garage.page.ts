// ============================================================
// GaragePage — motorcycle profile and maintenance schedule.
// ============================================================

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { buildOutline, speedometerOutline, calendarOutline } from 'ionicons/icons';

import { GarageService } from '../../core/services/garage.service';
import { Motorcycle } from '../../core/models/garage.model';
import { MaintenanceItemComponent } from '../../shared/components/maintenance-item/maintenance-item.component';

@Component({
  selector: 'app-garage',
  templateUrl: './garage.page.html',
  styleUrls: ['./garage.page.scss'],
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonIcon,
    MaintenanceItemComponent,
  ],
})
export class GaragePage implements OnInit {
  motorcycle!: Motorcycle;

  constructor(private garageService: GarageService) {
    addIcons({ buildOutline, speedometerOutline, calendarOutline });
  }

  ngOnInit() {
    this.garageService.getMotorcycle().subscribe(m => (this.motorcycle = m));
  }

  onEdit() {
    // TODO: open an edit modal or navigate to an edit page
    alert('Edit motorcycle — coming soon!');
  }
}
