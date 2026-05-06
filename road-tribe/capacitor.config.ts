import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.roadtribe.app',
  appName: 'Road Tribe',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  },
  ios: {
    buildDir: 'public',
    contentInset: 'always'
  },
  plugins: {
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert']
    }
  }
};

export default config;
