// ============================================================
// TabsPage — the shell that holds all five tab screens.
// ============================================================
// This component is basically just a container.
// The real tab navigation is defined in:
//   - tabs.page.html  (the bottom tab bar)
//   - tabs.routes.ts  (which page loads for each tab)
// ============================================================

import { Component } from '@angular/core';
import {
  IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  homeOutline, home,
  peopleOutline, people,
  locationOutline, location,
  timeOutline, time,
  bicycleOutline, bicycle,
} from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel],
})
export class TabsPage {
  constructor() {
    addIcons({
      homeOutline, home,
      peopleOutline, people,
      locationOutline, location,
      timeOutline, time,
      bicycleOutline, bicycle,
    });
  }
}
