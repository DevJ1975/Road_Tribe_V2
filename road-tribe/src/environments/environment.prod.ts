export const environment = {
  production: true,
  apiBaseUrl: 'https://api.roadtribe.app',
  websocketUrl: 'wss://api.roadtribe.app/realtime',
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
