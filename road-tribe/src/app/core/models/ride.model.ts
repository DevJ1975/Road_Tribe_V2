// ============================================================
// Ride History Model
// Describes a completed ride as shown on the History screen.
// ============================================================

/** Possible route types — used for the filter chips on History */
export type RideType = 'highway' | 'city' | 'mountain' | 'scenic';

/** Full ride record shown in the History list */
export interface RideHistoryItem {
  id: string;
  title: string;
  type: RideType;
  date: Date;
  distance: number;   // miles
  avgSpeed: number;   // mph
  maxSpeed: number;   // mph
  duration: string;   // e.g. "1h 58m"
}
