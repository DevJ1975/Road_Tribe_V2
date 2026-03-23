// ============================================================
// Tabs Child Routes
// ============================================================
// These routes live *inside* the /tabs parent route.
// Each entry maps a tab name to its page component.
//
// To add a new screen:
//   1. Create the page in src/app/tabs/your-page/
//   2. Add a route entry here
//   3. Add a tab button in tabs.page.html
// ============================================================

import { Routes } from '@angular/router';

export const tabsRoutes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard.page').then((m) => m.DashboardPage),
  },
  {
    path: 'tribe',
    loadComponent: () =>
      import('./tribe/tribe.page').then((m) => m.TribePage),
  },
  {
    path: 'tracker',
    loadComponent: () =>
      import('./tracker/tracker.page').then((m) => m.TrackerPage),
  },
  {
    path: 'history',
    loadComponent: () =>
      import('./history/history.page').then((m) => m.HistoryPage),
  },
  {
    path: 'garage',
    loadComponent: () =>
      import('./garage/garage.page').then((m) => m.GaragePage),
  },
];
