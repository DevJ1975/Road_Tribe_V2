// ============================================================
// DashboardService
// ============================================================
// Returns mock data for the Dashboard screen.
// When you add a backend, replace the return values here with
// HTTP calls (e.g. this.http.get<DashboardStats>('/api/stats')).
// The component code does NOT need to change — only this file.
// ============================================================

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardStats, RideSummary } from '../models/dashboard.model';
import { DASHBOARD_STATS, RECENT_RIDES } from '../data/dashboard.data';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  /** Returns the four summary stats shown in the grid */
  getStats(): Observable<DashboardStats> {
    return of(DASHBOARD_STATS);
  }

  /** Returns the most recent rides for the "Recent Rides" section */
  getRecentRides(limit = 3): Observable<RideSummary[]> {
    return of(RECENT_RIDES.slice(0, limit));
  }
}
