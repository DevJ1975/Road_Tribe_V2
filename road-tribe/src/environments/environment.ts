// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080/api',
  websocketUrl: 'ws://localhost:8080/realtime',
  map: {
    tileUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
    fallbackCenter: { lat: 39.8283, lng: -98.5795 },
    fallbackZoom: 4
  },
  geolocation: {
    minIntervalSeconds: 5,
    distanceFilterMeters: 10,
    backgroundEnabled: true
  },
  push: {
    topics: ['tribe-broadcasts']
  },
  features: {
    sosButton: true,
    veteranSupport: true,
    siriShortcuts: true
  }
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
