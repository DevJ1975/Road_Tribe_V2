// ============================================================
// Garage Mock Data
// ============================================================
// Edit the motorcycle details and maintenance items here.
// Replace imageUrl with your own photo path when you have one.
// ============================================================

import { Motorcycle } from '../models/garage.model';

export const MY_MOTORCYCLE: Motorcycle = {
  id: 'bike1',
  year: 2024,
  make: 'Harley-Davidson',
  model: 'Road King',
  color: 'Vivid Black',
  mileage: 8943,
  imageUrl: 'assets/images/bikes/hd-road-king.jpg',
  maintenanceItems: [
    {
      id: 'm1',
      name: 'Oil Change',
      lastDoneDate: new Date('2026-02-15'),
      milesUntilDue: 1057,
      isDue: false,
    },
    {
      id: 'm2',
      name: 'Tire Inspection',
      lastDoneDate: new Date('2026-01-20'),
      milesUntilDue: 2500,
      isDue: false,
    },
    {
      id: 'm3',
      name: 'Brake Fluid',
      lastDoneDate: new Date('2025-09-10'),
      milesUntilDue: -200,  // negative = overdue
      isDue: true,
    },
    {
      id: 'm4',
      name: 'Chain Lubrication',
      lastDoneDate: new Date('2026-03-01'),
      milesUntilDue: 600,
      isDue: false,
    },
    {
      id: 'm5',
      name: 'Air Filter',
      lastDoneDate: new Date('2025-07-15'),
      milesUntilDue: 4200,
      isDue: false,
    },
  ],
};
