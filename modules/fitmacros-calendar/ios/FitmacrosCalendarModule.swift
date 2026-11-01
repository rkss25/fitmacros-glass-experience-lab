import ExpoModulesCore
import SwiftUI
import UIKit

/** Narrow native bridge for Apple's MultiDatePicker (not exposed by Expo UI).
 * The calendar retains native month/year navigation and native multi-selection.
 * Dates cross the JS boundary as ISO calendar days, never as local timestamps.
 */
public final class FitmacrosCalendarModule: Module {
  public func definition() -> ModuleDefinition {
    Name("FitmacrosCalendar")
    View(FitmacrosMultiDatePickerView.self) {
      Events("onDatesChange")
      Prop("dates") { (view: FitmacrosMultiDatePickerView, dates: [String]) in
        view.setDates(dates)
      }
    }
  }
}

private final class CalendarSelectionModel: ObservableObject {
  @Published var selection: Set<DateComponents> = []
  var onUserChange: (([String]) -> Void)?

  static func strings(_ components: Set<DateComponents>) -> [String] {
    components.compactMap { value in
      guard let year = value.year, let month = value.month, let day = value.day,
        (1...12).contains(month), (1...31).contains(day) else { return nil }
      return String(format: "%04d-%02d-%02d", year, month, day)
    }.sorted()
  }

  func setFromReact(_ values: [String]) {
    if Set(values) == Set(Self.strings(selection)) { return }
    var next = Set<DateComponents>()
    var calendar = Calendar(identifier: .gregorian)
    calendar.timeZone = TimeZone(secondsFromGMT: 0)!
    for text in values {
      let parts = text.split(separator: "-")
      guard parts.count == 3, let year = Int(parts[0]),
        let month = Int(parts[1]), let day = Int(parts[2]) else { continue }
      let value = DateComponents(year: year, month: month, day: day)
      guard let date = calendar.date(from: value),
        calendar.component(.year, from: date) == year,
        calendar.component(.month, from: date) == month,
        calendar.component(.day, from: date) == day else { continue }
      next.insert(value)
    }
    selection = next
  }

  func changedByUser(_ value: Set<DateComponents>) {
    selection = value
    onUserChange?(Self.strings(value))
  }
}

private struct NativeMultiDateCalendar: View {
  @ObservedObject var model: CalendarSelectionModel

  var body: some View {
    MultiDatePicker("Destination dates", selection: Binding(
      get: { model.selection },
      set: { model.changedByUser($0) }
    ))
    .labelsHidden()
    .environment(\.calendar, Calendar(identifier: .gregorian))
    .environment(\.timeZone, TimeZone(secondsFromGMT: 0)!)
    .tint(.blue)
    .padding(.horizontal, 4)
  }
}

public final class FitmacrosMultiDatePickerView: ExpoView {
  let onDatesChange = EventDispatcher()
  private let model = CalendarSelectionModel()
  private var controller: UIHostingController<NativeMultiDateCalendar>?

  public required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    model.onUserChange = { [weak self] dates in
      self?.onDatesChange(["dates": dates])
    }
    let host = UIHostingController(rootView: NativeMultiDateCalendar(model: model))
    host.view.backgroundColor = .clear
    host.view.isOpaque = false
    host.view.autoresizingMask = [.flexibleWidth, .flexibleHeight]
    addSubview(host.view)
    controller = host
  }

  func setDates(_ dates: [String]) {
    model.setFromReact(dates)
  }

  public override func layoutSubviews() {
    super.layoutSubviews()
    controller?.view.frame = bounds
  }
}
