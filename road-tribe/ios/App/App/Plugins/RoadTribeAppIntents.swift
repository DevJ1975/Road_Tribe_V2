import Foundation
#if canImport(AppIntents)
import AppIntents
#endif

#if canImport(AppIntents)
@available(iOS 16.0, *)
public struct ShareLocationWithTribeIntent: AppIntent {
    public static var title: LocalizedStringResource = "Share My Location With Tribe"
    public static var description = IntentDescription("Pings your current location to your Road Tribe.")
    public static var openAppWhenRun: Bool = false

    public init() {}

    public func perform() async throws -> some IntentResult & ProvidesDialog {
        NotificationCenter.default.post(name: .roadTribeShareLocationRequested, object: nil)
        return .result(dialog: "Sharing your location with the tribe.")
    }
}

@available(iOS 16.0, *)
public struct StartRideIntent: AppIntent {
    public static var title: LocalizedStringResource = "Start a Ride"
    public static var description = IntentDescription("Starts a Road Tribe ride and begins location tracking.")
    public static var openAppWhenRun: Bool = true

    public init() {}

    public func perform() async throws -> some IntentResult & ProvidesDialog {
        NotificationCenter.default.post(name: .roadTribeStartRideRequested, object: nil)
        return .result(dialog: "Starting your ride.")
    }
}

@available(iOS 16.0, *)
public struct CallTribeSOSIntent: AppIntent {
    public static var title: LocalizedStringResource = "Tribe SOS"
    public static var description = IntentDescription("Sends an SOS to your Road Tribe emergency contacts.")
    public static var openAppWhenRun: Bool = true

    public init() {}

    public func perform() async throws -> some IntentResult & ProvidesDialog {
        NotificationCenter.default.post(name: .roadTribeSOSRequested, object: nil)
        return .result(dialog: "Sending an SOS to your tribe.")
    }
}

@available(iOS 16.0, *)
public struct RoadTribeShortcutsProvider: AppShortcutsProvider {
    public static var appShortcuts: [AppShortcut] {
        AppShortcut(
            intent: ShareLocationWithTribeIntent(),
            phrases: [
                "Share my location with \(.applicationName)",
                "Tell my \(.applicationName) where I am"
            ],
            shortTitle: "Share Location",
            systemImageName: "location.fill"
        )
        AppShortcut(
            intent: StartRideIntent(),
            phrases: [
                "Start a ride in \(.applicationName)",
                "Begin a \(.applicationName) ride"
            ],
            shortTitle: "Start Ride",
            systemImageName: "bicycle"
        )
        AppShortcut(
            intent: CallTribeSOSIntent(),
            phrases: [
                "Send an SOS to my \(.applicationName)",
                "\(.applicationName) emergency"
            ],
            shortTitle: "Tribe SOS",
            systemImageName: "exclamationmark.triangle.fill"
        )
    }
}
#endif

public extension Notification.Name {
    static let roadTribeShareLocationRequested = Notification.Name("RoadTribeShareLocationRequested")
    static let roadTribeStartRideRequested = Notification.Name("RoadTribeStartRideRequested")
    static let roadTribeSOSRequested = Notification.Name("RoadTribeSOSRequested")
}
