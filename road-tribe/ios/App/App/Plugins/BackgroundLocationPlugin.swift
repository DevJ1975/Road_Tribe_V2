import Foundation
import Capacitor
import CoreLocation

@objc(BackgroundLocationPlugin)
public class BackgroundLocationPlugin: CAPPlugin, CAPBridgedPlugin, CLLocationManagerDelegate {

    public let identifier = "BackgroundLocationPlugin"
    public let jsName = "BackgroundLocation"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "requestPermissions", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "checkPermissions", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "start", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "isWatching", returnType: CAPPluginReturnPromise)
    ]

    private let manager = CLLocationManager()
    private var lastReportedAt: Date?
    private var minReportInterval: TimeInterval = 5
    private var distanceFilter: CLLocationDistance = 10
    private var watching = false

    override public func load() {
        manager.delegate = self
        manager.desiredAccuracy = kCLLocationAccuracyBest
        manager.activityType = .automotiveNavigation
        manager.pausesLocationUpdatesAutomatically = false
        manager.allowsBackgroundLocationUpdates = false
        manager.distanceFilter = distanceFilter
        manager.showsBackgroundLocationIndicator = true
    }

    @objc func requestPermissions(_ call: CAPPluginCall) {
        let always = call.getBool("always", true)
        if always {
            manager.requestAlwaysAuthorization()
        } else {
            manager.requestWhenInUseAuthorization()
        }
        call.resolve(["status": authorizationString(manager.authorizationStatus)])
    }

    @objc func checkPermissions(_ call: CAPPluginCall) {
        call.resolve([
            "status": authorizationString(manager.authorizationStatus),
            "accuracy": accuracyString(manager.accuracyAuthorization)
        ])
    }

    @objc func start(_ call: CAPPluginCall) {
        minReportInterval = call.getDouble("minIntervalSeconds") ?? 5
        distanceFilter = call.getDouble("distanceFilterMeters") ?? 10
        let allowBackground = call.getBool("background", true) ?? true
        let significantOnly = call.getBool("significantChangesOnly", false) ?? false

        manager.distanceFilter = distanceFilter
        manager.allowsBackgroundLocationUpdates = allowBackground

        switch manager.authorizationStatus {
        case .notDetermined:
            call.reject("Location permission not determined. Call requestPermissions first.")
            return
        case .denied, .restricted:
            call.reject("Location permission denied.")
            return
        default:
            break
        }

        if significantOnly {
            manager.startMonitoringSignificantLocationChanges()
        } else {
            manager.startUpdatingLocation()
            manager.startUpdatingHeading()
        }
        watching = true
        call.resolve(["watching": true])
    }

    @objc func stop(_ call: CAPPluginCall) {
        manager.stopUpdatingLocation()
        manager.stopUpdatingHeading()
        manager.stopMonitoringSignificantLocationChanges()
        watching = false
        call.resolve(["watching": false])
    }

    @objc func isWatching(_ call: CAPPluginCall) {
        call.resolve(["watching": watching])
    }

    public func locationManager(_ manager: CLLocationManager,
                                didUpdateLocations locations: [CLLocation]) {
        guard let location = locations.last else { return }
        let now = Date()
        if let last = lastReportedAt, now.timeIntervalSince(last) < minReportInterval {
            return
        }
        lastReportedAt = now

        notifyListeners("location", data: [
            "latitude": location.coordinate.latitude,
            "longitude": location.coordinate.longitude,
            "accuracy": location.horizontalAccuracy,
            "altitude": location.altitude,
            "altitudeAccuracy": location.verticalAccuracy,
            "speed": location.speed >= 0 ? location.speed : NSNull(),
            "speedAccuracy": location.speedAccuracy,
            "course": location.course >= 0 ? location.course : NSNull(),
            "timestamp": Int(location.timestamp.timeIntervalSince1970 * 1000)
        ])
    }

    public func locationManager(_ manager: CLLocationManager,
                                didUpdateHeading newHeading: CLHeading) {
        notifyListeners("heading", data: [
            "magnetic": newHeading.magneticHeading,
            "true": newHeading.trueHeading,
            "accuracy": newHeading.headingAccuracy,
            "timestamp": Int(newHeading.timestamp.timeIntervalSince1970 * 1000)
        ])
    }

    public func locationManager(_ manager: CLLocationManager,
                                didFailWithError error: Error) {
        notifyListeners("error", data: [
            "message": error.localizedDescription
        ])
    }

    public func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        notifyListeners("authorization", data: [
            "status": authorizationString(manager.authorizationStatus),
            "accuracy": accuracyString(manager.accuracyAuthorization)
        ])
    }

    private func authorizationString(_ status: CLAuthorizationStatus) -> String {
        switch status {
        case .notDetermined: return "not-determined"
        case .restricted: return "restricted"
        case .denied: return "denied"
        case .authorizedWhenInUse: return "when-in-use"
        case .authorizedAlways: return "always"
        @unknown default: return "unknown"
        }
    }

    private func accuracyString(_ accuracy: CLAccuracyAuthorization) -> String {
        switch accuracy {
        case .fullAccuracy: return "full"
        case .reducedAccuracy: return "reduced"
        @unknown default: return "unknown"
        }
    }
}
