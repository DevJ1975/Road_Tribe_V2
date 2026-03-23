// ============================================================
// GarageService
// ============================================================
// Provides motorcycle and maintenance data for the Garage screen.
// ============================================================

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Motorcycle } from '../models/garage.model';
import { MY_MOTORCYCLE } from '../data/garage.data';

@Injectable({ providedIn: 'root' })
export class GarageService {
  getMotorcycle(): Observable<Motorcycle> {
    return of(MY_MOTORCYCLE);
  }
}
