// ============================================================
// Ride History Mock Data
// ============================================================
// Add or edit rides here to update the History screen.
// Each ride must have a valid RideType:
//   'highway' | 'city' | 'mountain' | 'scenic'
// ============================================================

import { RideHistoryItem } from '../models/ride.model';

export const RIDE_HISTORY: RideHistoryItem[] = [
  {
    id: 'h1',
    title: 'Pacific Coast Highway',
    type: 'highway',
    date: new Date('2026-03-21'),
    distance: 124,
    avgSpeed: 45,
    maxSpeed: 68,
    duration: '2h 45m',
  },
  {
    id: 'h2',
    title: 'Mountain Loop',
    type: 'mountain',
    date: new Date('2026-03-18'),
    distance: 87,
    avgSpeed: 44,
    maxSpeed: 62,
    duration: '1h 58m',
  },
  {
    id: 'h3',
    title: 'City Night Cruise',
    type: 'city',
    date: new Date('2026-03-15'),
    distance: 34,
    avgSpeed: 28,
    maxSpeed: 45,
    duration: '1h 13m',
  },
  {
    id: 'h4',
    title: 'Desert Highway Run',
    type: 'highway',
    date: new Date('2026-03-14'),
    distance: 203,
    avgSpeed: 48,
    maxSpeed: 75,
    duration: '4h 12m',
  },
  {
    id: 'h5',
    title: 'Blue Ridge Scenic',
    type: 'scenic',
    date: new Date('2026-03-10'),
    distance: 91,
    avgSpeed: 38,
    maxSpeed: 55,
    duration: '2h 24m',
  },
  {
    id: 'h6',
    title: 'Alpine Pass',
    type: 'mountain',
    date: new Date('2026-03-07'),
    distance: 66,
    avgSpeed: 33,
    maxSpeed: 52,
    duration: '2h 0m',
  },
  {
    id: 'h7',
    title: 'Downtown Morning Loop',
    type: 'city',
    date: new Date('2026-03-04'),
    distance: 22,
    avgSpeed: 24,
    maxSpeed: 38,
    duration: '0h 55m',
  },
  {
    id: 'h8',
    title: 'Valley Scenic Route',
    type: 'scenic',
    date: new Date('2026-02-28'),
    distance: 110,
    avgSpeed: 42,
    maxSpeed: 60,
    duration: '2h 37m',
  },
];
