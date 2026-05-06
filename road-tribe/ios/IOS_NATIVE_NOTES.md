# Road Tribe — iOS native notes

This branch added three first-party Capacitor plugins, App Intents, push
notifications and Info.plist hygiene. The items below could not be done by
file edits alone — they need Xcode (new targets, capabilities, entitlements).

## Done in this branch

- `Info.plist` usage descriptions (`NSLocation*`, `NSMotion`, `NSCamera`,
  `NSPhotoLibrary`, `NSFaceID`, `NSSiri`, `NSContacts`).
- `UIBackgroundModes` enabled for `location`, `remote-notification`, `fetch`.
- Bundle id changed from `io.ionic.starter` to `com.roadtribe.app`.
- `AppDelegate` wired for push token registration and `UNUserNotificationCenterDelegate`.
- Native plugins under `ios/App/App/Plugins/`:
  - `BackgroundLocationPlugin` — `CLLocationManager` with background updates,
    significant-change mode, heading, accuracy reporting.
  - `SecureStoragePlugin` — Keychain-backed string store with configurable
    accessibility.
  - `MotionTrackingPlugin` — `CMPedometer`, `CMAltimeter`, `CMMotionActivityManager`.
  - `RoadTribeAppIntents` — Siri shortcuts: share location, start ride, SOS.
- `@capacitor/push-notifications` added to `package.json` and SPM `Package.swift`.
- Angular services + TS bridges wired in `src/app/native/` and `src/app/services/`.

## Required follow-up steps in Xcode

After pulling this branch:

1. `npm install` then `npx cap sync ios`.
2. Open `ios/App/App.xcworkspace` (not the .xcodeproj) in Xcode.
3. Signing & Capabilities → add:
   - **Push Notifications**
   - **Background Modes** → tick *Location updates*, *Background fetch*,
     *Remote notifications*. (The `UIBackgroundModes` plist keys are present
     already; the capability also generates the matching entitlement.)
   - **Keychain Sharing** if you want SecureStorage values to flow between
     app + extensions.
4. Create an APNs key in App Store Connect and configure it on your push
   provider (FCM, OneSignal, Supabase Edge Functions, etc.).

## Not implemented (need new Xcode targets)

These are intentionally left out because they require creating new build
targets, which can't be safely done by editing `.pbxproj` from outside Xcode.

### CarPlay
- Add a new *CarPlay* entitlement (`com.apple.developer.carplay-maps` or
  `carplay-driving-task` per Apple approval).
- Add a `CPTemplateApplicationSceneDelegate` subclass.
- Update `Info.plist` `UIApplicationSceneManifest` with a CarPlay scene.
- The map view inside CarPlay must be `MKMapView`, not Leaflet — Leaflet
  cannot render in CarPlay.

Suggested file layout when adding it:

```
ios/App/App/CarPlay/
  RoadTribeSceneDelegate.swift
  CarPlayMapTemplate.swift
  CarPlayTribeListController.swift
```

### Live Activities / Dynamic Island
- File → New → Target → *Widget Extension*, tick *Include Live Activity*.
- New target embeds an `ActivityAttributes` struct that the main app posts
  updates to via `Activity<RideAttributes>.request(...)`.
- A small Capacitor plugin (`LiveActivityPlugin`) bridges `start/update/end`
  to JS so Angular can drive it.

### Push to a real backend
- Decide push provider. Two reasonable paths:
  - **Supabase + APNs key** — Edge Function fan-out to device tokens.
  - **Firebase Cloud Messaging** — add `@capacitor-community/fcm`, swap
    `PushNotificationsService` token registration to publish FCM tokens.

### Watch app (optional but high-leverage for a road app)
- New WatchOS target. Speed/heart-rate/SOS complications.

## Testing checklist before merging this branch

- [ ] `npm install` clean.
- [ ] `npx cap sync ios` succeeds (it will rewrite `Package.swift` — confirm it
      keeps `CapacitorPushNotifications`).
- [ ] Xcode build green for Debug + Release on a real device.
- [ ] Cold launch on device prompts for location, motion, notifications.
- [ ] Background location: lock screen → location indicator stays blue.
- [ ] Force-quit → significant change reopens app on big movement.
- [ ] Siri: "Share my location with Road Tribe" triggers the intent.
- [ ] Push registration logs an APNs token in `PushNotificationsService.token$`.
