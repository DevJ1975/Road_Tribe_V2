import Foundation
import Capacitor
import CoreMotion
import CoreLocation

@objc(MotionTrackingPlugin)
public class MotionTrackingPlugin: CAPPlugin, CAPBridgedPlugin {

    public let identifier = "MotionTrackingPlugin"
    public let jsName = "MotionTracking"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "isAvailable", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "start", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "querySinceMidnight", returnType: CAPPluginReturnPromise)
    ]

    private let pedometer = CMPedometer()
    private let altimeter = CMAltimeter()
    private let activityManager = CMMotionActivityManager()
    private var pedometerStarted = false
    private var altimeterStarted = false
    private var activityStarted = false

    @objc func isAvailable(_ call: CAPPluginCall) {
        call.resolve([
            "pedometer": CMPedometer.isStepCountingAvailable(),
            "distance": CMPedometer.isDistanceAvailable(),
            "floors": CMPedometer.isFloorCountingAvailable(),
            "cadence": CMPedometer.isCadenceAvailable(),
            "pace": CMPedometer.isPaceAvailable(),
            "relativeAltitude": CMAltimeter.isRelativeAltitudeAvailable(),
            "activity": CMMotionActivityManager.isActivityAvailable(),
            "authorization": authorizationString(CMPedometer.authorizationStatus())
        ])
    }

    @objc func start(_ call: CAPPluginCall) {
        startPedometer()
        startAltimeter()
        startActivity()
        call.resolve(["started": true])
    }

    @objc func stop(_ call: CAPPluginCall) {
        if pedometerStarted {
            pedometer.stopUpdates()
            pedometerStarted = false
        }
        if altimeterStarted {
            altimeter.stopRelativeAltitudeUpdates()
            altimeterStarted = false
        }
        if activityStarted {
            activityManager.stopActivityUpdates()
            activityStarted = false
        }
        call.resolve(["started": false])
    }

    @objc func querySinceMidnight(_ call: CAPPluginCall) {
        let start = Calendar.current.startOfDay(for: Date())
        pedometer.queryPedometerData(from: start, to: Date()) { [weak self] data, error in
            guard let self = self else { return }
            if let error = error {
                call.reject("Pedometer query failed: \(error.localizedDescription)")
                return
            }
            guard let data = data else {
                call.resolve([:])
                return
            }
            call.resolve(self.pedometerPayload(data))
        }
    }

    private func startPedometer() {
        guard CMPedometer.isStepCountingAvailable(), !pedometerStarted else { return }
        pedometerStarted = true
        pedometer.startUpdates(from: Date()) { [weak self] data, error in
            guard let self = self else { return }
            if let error = error {
                self.notifyListeners("error", data: ["source": "pedometer", "message": error.localizedDescription])
                return
            }
            guard let data = data else { return }
            self.notifyListeners("pedometer", data: self.pedometerPayload(data))
        }
    }

    private func startAltimeter() {
        guard CMAltimeter.isRelativeAltitudeAvailable(), !altimeterStarted else { return }
        altimeterStarted = true
        altimeter.startRelativeAltitudeUpdates(to: .main) { [weak self] data, error in
            guard let self = self else { return }
            if let error = error {
                self.notifyListeners("error", data: ["source": "altimeter", "message": error.localizedDescription])
                return
            }
            guard let data = data else { return }
            self.notifyListeners("altitude", data: [
                "relativeAltitude": data.relativeAltitude.doubleValue,
                "pressureKilopascals": data.pressure.doubleValue,
                "timestamp": Int(Date().timeIntervalSince1970 * 1000)
            ])
        }
    }

    private func startActivity() {
        guard CMMotionActivityManager.isActivityAvailable(), !activityStarted else { return }
        activityStarted = true
        activityManager.startActivityUpdates(to: .main) { [weak self] activity in
            guard let self = self, let activity = activity else { return }
            self.notifyListeners("activity", data: [
                "stationary": activity.stationary,
                "walking": activity.walking,
                "running": activity.running,
                "automotive": activity.automotive,
                "cycling": activity.cycling,
                "unknown": activity.unknown,
                "confidence": self.confidenceString(activity.confidence),
                "timestamp": Int(activity.startDate.timeIntervalSince1970 * 1000)
            ])
        }
    }

    private func pedometerPayload(_ data: CMPedometerData) -> [String: Any] {
        var payload: [String: Any] = [
            "steps": data.numberOfSteps.intValue,
            "startTimestamp": Int(data.startDate.timeIntervalSince1970 * 1000),
            "endTimestamp": Int(data.endDate.timeIntervalSince1970 * 1000)
        ]
        if let distance = data.distance { payload["distanceMeters"] = distance.doubleValue }
        if let cadence = data.currentCadence { payload["cadenceStepsPerSecond"] = cadence.doubleValue }
        if let pace = data.currentPace { payload["paceSecondsPerMeter"] = pace.doubleValue }
        if let floors = data.floorsAscended { payload["floorsAscended"] = floors.intValue }
        if let floors = data.floorsDescended { payload["floorsDescended"] = floors.intValue }
        return payload
    }

    private func authorizationString(_ status: CMAuthorizationStatus) -> String {
        switch status {
        case .notDetermined: return "not-determined"
        case .restricted: return "restricted"
        case .denied: return "denied"
        case .authorized: return "authorized"
        @unknown default: return "unknown"
        }
    }

    private func confidenceString(_ confidence: CMMotionActivityConfidence) -> String {
        switch confidence {
        case .low: return "low"
        case .medium: return "medium"
        case .high: return "high"
        @unknown default: return "unknown"
        }
    }
}
