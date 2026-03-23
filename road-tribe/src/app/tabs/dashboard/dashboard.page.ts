// ============================================================
// DashboardPage
// ============================================================
// The home screen. Loads stats and recent rides from
// DashboardService and binds them to the template.
//
// Data flow: Service → component TS → HTML template
// ============================================================

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { playCircleOutline } from 'ionicons/icons';

import { DashboardService } from '../../core/services/dashboard.service';
import { DashboardStats, RideSummary } from '../../core/models/dashboard.model';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { RideCardComponent } from '../../shared/components/ride-card/ride-card.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon,
    StatCardComponent,
    RideCardComponent,
  ],
})
export class DashboardPage implements OnInit {
  stats!: DashboardStats;
  recentRides: RideSummary[] = [];

  constructor(private dashboardService: DashboardService) {
    addIcons({ playCircleOutline });
  }

  /** Format a number with comma separators, e.g. 2847 → "2,847" */
  fmt(n: number): string {
    return n.toLocaleString();
  }

  ngOnInit() {
    // Load stats and recent rides when the page initialises
    this.dashboardService.getStats().subscribe(s => (this.stats = s));
    this.dashboardService.getRecentRides().subscribe(r => (this.recentRides = r));
  }
}
