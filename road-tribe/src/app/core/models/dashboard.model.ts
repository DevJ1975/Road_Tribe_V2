// ============================================================
// Dashboard Models
// These interfaces describe the shape of data shown on the
// Dashboard screen.  When you connect a real backend later,
// your API responses should match (or be mapped to) these shapes.
// ============================================================

/** The four summary numbers shown in the stat grid */
export interface DashboardStats {
  totalDistance: number;   // miles
  totalRides: number;
  ridingTime: number;      // hours
  avgSpeed: number;        // mph
}

/** A single ride entry shown in the "Recent Rides" list */
export interface RideSummary {
  id: string;
  title: string;
  date: Date;
  distance: number;   // miles
  duration: string;   // e.g. "2h 45m"
  avgSpeed: number;   // mph
}
