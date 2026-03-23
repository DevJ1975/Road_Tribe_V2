// ============================================================
// HistoryService
// ============================================================
// Provides ride history data for the History screen.
// Filtering by type is done here so the page component
// stays focused on display logic only.
// ============================================================

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { RideHistoryItem, RideType } from '../models/ride.model';
import { RIDE_HISTORY } from '../data/history.data';

@Injectable({ providedIn: 'root' })
export class HistoryService {
  /** Returns all rides, or only rides matching the given type */
  getRides(type?: RideType): Observable<RideHistoryItem[]> {
    if (!type) {
      return of(RIDE_HISTORY);
    }
    return of(RIDE_HISTORY.filter(r => r.type === type));
  }

  /** Returns aggregate stats for the summary card row */
  getSummaryStats(): Observable<{ totalRides: number; totalMiles: number; avgSpeed: number }> {
    const rides = RIDE_HISTORY;
    const totalMiles = rides.reduce((acc, r) => acc + r.distance, 0);
    const avgSpeed = Math.round(rides.reduce((acc, r) => acc + r.avgSpeed, 0) / rides.length);
    return of({ totalRides: rides.length, totalMiles, avgSpeed });
  }
}
