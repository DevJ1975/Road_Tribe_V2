// ============================================================
// HistoryPage — ride history with filter chips.
// ============================================================

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { filterOutline } from 'ionicons/icons';

import { HistoryService } from '../../core/services/history.service';
import { RideHistoryItem, RideType } from '../../core/models/ride.model';
import { RideHistoryCardComponent } from '../../shared/components/ride-history-card/ride-history-card.component';

// Filter chip definition — 'all' is a special value meaning no type filter
type FilterValue = 'all' | RideType;

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, RideHistoryCardComponent],
})
export class HistoryPage implements OnInit {
  rides: RideHistoryItem[] = [];
  summaryStats = { totalRides: 0, totalMiles: 0, avgSpeed: 0 };
  activeFilter: FilterValue = 'all';

  // Filter chip options shown above the list
  filters: Array<{ label: string; value: FilterValue }> = [
    { label: 'All Rides', value: 'all' },
    { label: 'Highway', value: 'highway' },
    { label: 'City', value: 'city' },
    { label: 'Mountain', value: 'mountain' },
    { label: 'Scenic', value: 'scenic' },
  ];

  constructor(private historyService: HistoryService) {
    addIcons({ filterOutline });
  }

  ngOnInit() {
    this.loadRides();
    this.historyService.getSummaryStats().subscribe(s => (this.summaryStats = s));
  }

  /** Called when a filter chip is tapped */
  onFilterChange(value: FilterValue) {
    this.activeFilter = value;
    this.loadRides();
  }

  private loadRides() {
    const type = this.activeFilter === 'all' ? undefined : this.activeFilter;
    this.historyService.getRides(type).subscribe(r => (this.rides = r));
  }
}
