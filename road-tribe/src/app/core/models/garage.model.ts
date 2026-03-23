// ============================================================
// Garage Models
// Describes the motorcycle profile and maintenance schedule.
// ============================================================

/** One maintenance task in the schedule */
export interface MaintenanceItem {
  id: string;
  name: string;           // e.g. "Oil Change"
  lastDoneDate: Date;
  milesUntilDue: number;  // positive = miles remaining; 0 or negative = overdue
  isDue: boolean;
}

/** The motorcycle saved in the Garage */
export interface Motorcycle {
  id: string;
  year: number;
  make: string;
  model: string;
  color: string;          // e.g. "Vivid Black"
  mileage: number;        // current odometer reading in miles
  imageUrl: string;       // path to bike photo used in the banner
  maintenanceItems: MaintenanceItem[];
}
