import ExpoModulesCore
import SwiftUI
import UIKit

/** Shared bridge to Apple's actual graphical calendar for single and multiple
 * selection. The iOS system owns its month/year wheel navigation, day grid and
 * selection presentation. JS receives canonical UTC date-only strings.
 */
public final class FitmacrosCalendarModule: Module {
  public func definition() -> ModuleDefinition {
    Name("FitmacrosCalendar")
    View(FitmacrosCalendarView.self) {
      Events("onDatesChange")
      Prop("multiple") { (view: FitmacrosCalendarView, value: Bool) in
        view.model.multiple = value
      }
      Prop("initialDay") { (view: FitmacrosCalendarView, value: String) in
        view.model.setInitialDay(value)
      }
      Prop("dates") { (view: FitmacrosCalendarView, values: [String]) in
        view.model.setDates(values)
      }
    }
  }
}
private let stableTimeZone = TimeZone(secondsFromGMT: 0)!
private func stableCalendar() -> Calendar {
  var calendar = Calendar(identifier: .gregorian)
  calendar.timeZone = stableTimeZone
  calendar.firstWeekday = 2
  return calendar
}
private func parts(_ day: String) -> DateComponents? {
  let items = day.split(separator: "-")
  guard items.count == 3, let y = Int(items[0]), let m = Int(items[1]),
    let d = Int(items[2]) else { return nil }
  let calendar = stableCalendar()
  let expected = DateComponents(year: y, month: m, day: d)
  guard let date = calendar.date(from: expected),
    calendar.dateComponents([.year, .month, .day], from: date) == expected
  else { return nil }
  return expected
}
private func dayKey(_ c: DateComponents) -> String? {
  guard let y = c.year, let m = c.month, let d = c.day else { return nil }
  return String(format: "%04d-%02d-%02d", y, m, d)
}
final class CalendarState: ObservableObject {
  @Published var selected: Set<DateComponents> = []
  @Published var referenceDate: Date = Date()
  @Published var multiple = false
  var onChange: (([String]) -> Void)?
  private var initialized = false
  func setInitialDay(_ day: String) {
    guard !initialized, let c = parts(day),
      let date = stableCalendar().date(from: c) else { return }
    initialized = true
    referenceDate = date
  }
  func setDates(_ days: [String]) {
    let next = Set(days.compactMap(parts))
    if selected != next { selected = next }
  }
  func update(_ days: Set<DateComponents>) {
    selected = days
    onChange?(days.compactMap(dayKey).sorted())
  }
}
private struct SharedCalendar: View {
  @ObservedObject var model: CalendarState
  private let blue = Color(red: 0.0, green: 0.48, blue: 1.0)
  private var oneDate: Binding<Date> {
    Binding(
      get: {
        if let c = model.selected.first,
          let d = stableCalendar().date(from: c) { return d }
        return model.referenceDate
      },
      set: { value in
        let c = stableCalendar().dateComponents([.year, .month, .day], from: value)
        model.update([c])
      }
    )
  }
  private var manyDates: Binding<Set<DateComponents>> {
    Binding(get: { model.selected }, set: { model.update($0) })
  }
  var body: some View {
    Group {
      if model.multiple {
        MultiDatePicker("Destination dates", selection: manyDates)
          .labelsHidden()
      } else {
        DatePicker("Date", selection: oneDate, displayedComponents: [.date])
          .datePickerStyle(.graphical)
          .labelsHidden()
      }
    }
    .tint(blue)
    .environment(\.calendar, stableCalendar())
    .environment(\.timeZone, stableTimeZone)
    .frame(maxWidth: .infinity, alignment: .top)
    .padding(.horizontal, 2)
  }
}
public final class FitmacrosCalendarView: ExpoView {
  let onDatesChange = EventDispatcher()
  let model = CalendarState()
  private var controller: UIHostingController<SharedCalendar>?
  public required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    model.onChange = { [weak self] days in
      self?.onDatesChange(["dates": days])
    }
    let host = UIHostingController(rootView: SharedCalendar(model: model))
    host.view.backgroundColor = .clear
    host.view.isOpaque = false
    host.view.autoresizingMask = [.flexibleWidth, .flexibleHeight]
    addSubview(host.view)
    controller = host
  }
  public override func layoutSubviews() {
    super.layoutSubviews()
    controller?.view.frame = bounds
  }
}
