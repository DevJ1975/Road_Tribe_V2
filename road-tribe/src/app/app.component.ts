// ============================================================
// AppComponent — the root of the application.
// ============================================================
// This is intentionally minimal. Its only job is to render
// <ion-app> which wraps the router outlet.
// All real layout and navigation lives inside the tabs shell
// (see src/app/tabs/).
// ============================================================

import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  template: `
    <ion-app>
      <ion-router-outlet></ion-router-outlet>
    </ion-app>
  `,
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {}
