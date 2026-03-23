// ============================================================
// App Root Routes
// ============================================================
// The app has one top-level route: /tabs
// The tabs shell component (TabsPage) acts as a layout wrapper
// and loads child routes defined in tabs/tabs.routes.ts.
//
// The root path '' redirects straight to /tabs/dashboard.
// ============================================================

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'tabs/dashboard',
    pathMatch: 'full',
  },
  {
    // The tabs shell — loads TabsPage and its child routes
    path: 'tabs',
    loadComponent: () =>
      import('./tabs/tabs.page').then((m) => m.TabsPage),
    loadChildren: () =>
      import('./tabs/tabs.routes').then((m) => m.tabsRoutes),
  },
  {
    // Catch-all: redirect any unknown URL back to dashboard
    path: '**',
    redirectTo: 'tabs/dashboard',
  },
];
