// ============================================================
// Dashboard Mock Data
// ============================================================
// Edit these values to change what appears on the Dashboard.
// When you add a backend, replace this file with an API call
// inside DashboardService (see core/services/dashboard.service.ts).
// ============================================================

import { DashboardStats, RideSummary } from '../models/dashboard.model';

export const DASHBOARD_STATS: DashboardStats = {
  totalDistance: 2847,
  totalRides: 48,
  ridingTime: 67,
  avgSpeed: 42,
};

export const RECENT_RIDES: RideSummary[] = [
  {
    id: 'r1',
    title: 'Pacific Coast Highway',
    date: new Date('2026-03-21'),
    distance: 124,
    duration: '2h 45m',
    avgSpeed: 45,
  },
  {
    id: 'r2',
    title: 'Mountain Loop',
    date: new Date('2026-03-18'),
    distance: 87,
    duration: '1h 58m',
    avgSpeed: 44,
  },
  {
    id: 'r3',
    title: 'Desert Highway Run',
    date: new Date('2026-03-14'),
    distance: 203,
    duration: '4h 12m',
    avgSpeed: 48,
  },
];
