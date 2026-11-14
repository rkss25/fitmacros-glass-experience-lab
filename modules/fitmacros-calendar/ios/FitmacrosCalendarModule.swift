import ExpoModulesCore
import UIKit
import SwiftUI

/** Standard Apple DatePicker / MultiDatePicker bridge. The application owns only
 * selected ISO dates and optional allowed bounds, never the calendar's cells,
 * highlights, month controls, animation, material or pressed behavior.
 */
public final class FitmacrosCalendarModule: Module {
  public func definition() -> ModuleDefinition {
    Name("FitmacrosCalendar")
    View(FitmacrosCalendarView.self) {
      Events("onDatesChange")
      Prop("multiple") { (view: FitmacrosCalendarView, value: Bool) in
        view.setMultiple(value)
      }
      Prop("initialDay") { (view: FitmacrosCalendarView, value: String) in
        view.setInitialDay(value)
      }
      Prop("dates") { (view: FitmacrosCalendarView, values: [String]) in
        view.setDates(values)
      }
      Prop("minDay") { (view: FitmacrosCalendarView, value: String?) in
        view.setMinDay(value)
      }
      Prop("maxDay") { (view: FitmacrosCalendarView, value: String?) in
        view.setMaxDay(value)
      }
    }
  }
}

private func validDay(_ key: String) -> DateComponents? {
  let parts = key.split(separator: "-")
  guard parts.count == 3, let year = Int(parts[0]),
    let month = Int(parts[1]), let day = Int(parts[2]) else { return nil }
  let values = DateComponents(year: year, month: month, day: day)
  let calendar = Calendar(identifier: .gregorian)
  guard let date = calendar.date(from: values),
    calendar.dateComponents([.year, .month, .day], from: date) == values
  else { return nil }
  return values
}

private func dayKey(_ year: Int, _ month: Int, _ day: Int) -> String {
  String(format: "%04d-%02d-%02d", year, month, day)
}

private struct SystemCalendar: View {
  let initialDay: String
  let selectedDays: Set<String>
  let multiple: Bool
  let minDay: String?
  let maxDay: String?
  let onChange: ([String]) -> Void

  private var calendar: Calendar { Calendar(identifier: .gregorian) }

  private func dateFor(_ key: String) -> Date? {
    guard var components = validDay(key) else { return nil }
    components.hour = 12
    return calendar.date(from: components)
  }
  private func keyFor(_ date: Date) -> String {
    let components = calendar.dateComponents([.year, .month, .day], from: date)
    return dayKey(components.year ?? 2000, components.month ?? 1, components.day ?? 1)
  }
  private var lowerBound: Date { dateFor(minDay ?? "1900-01-01") ?? Date.distantPast }
  private var upperBound: Date {
    let end = dateFor(maxDay ?? "2100-12-31") ?? Date.distantFuture
    return max(lowerBound, end)
  }
  private var dateSelection: Binding<Date> {
    Binding(get: {
      dateFor(selectedDays.sorted().first ?? initialDay) ?? Date()
    }, set: { next in
      onChange([keyFor(next)])
    })
  }
  private var multipleSelection: Binding<Set<DateComponents>> {
    Binding(get: {
      Set(selectedDays.compactMap(validDay))
    }, set: { values in
      let keys = values.compactMap { value -> String? in
        guard let year = value.year, let month = value.month,
          let day = value.day else { return nil }
        return dayKey(year, month, day)
      }
      onChange(keys.sorted())
    })
  }

  var body: some View {
    Group {
      if multiple {
        MultiDatePicker("Select dates", selection: multipleSelection,
          in: lowerBound..<(calendar.date(byAdding: .day, value: 1, to: upperBound) ?? upperBound.addingTimeInterval(86400)))
          .labelsHidden()
      } else {
        DatePicker("Select date", selection: dateSelection,
          in: lowerBound...upperBound, displayedComponents: [.date])
          .datePickerStyle(.graphical)
          .labelsHidden()
      }
    }
  }
}

public final class FitmacrosCalendarView: ExpoView {
  let onDatesChange = EventDispatcher()
  private var selected = Set<String>()
  private var initialDay = dayKey(Calendar.current.component(.year, from: Date()),
                                  Calendar.current.component(.month, from: Date()),
                                  Calendar.current.component(.day, from: Date()))
  private var initialSet = false
  private var multiple = false
  private var minDay: String? = nil
  private var maxDay: String? = nil
  private var hostingController: UIHostingController<SystemCalendar>!

  public required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    hostingController = UIHostingController(rootView: nativeContent())
    hostingController.view.backgroundColor = .clear
    hostingController.view.translatesAutoresizingMaskIntoConstraints = false
    addSubview(hostingController.view)
    NSLayoutConstraint.activate([
      hostingController.view.leadingAnchor.constraint(equalTo: leadingAnchor),
      hostingController.view.trailingAnchor.constraint(equalTo: trailingAnchor),
      hostingController.view.topAnchor.constraint(equalTo: topAnchor),
      hostingController.view.bottomAnchor.constraint(equalTo: bottomAnchor)
    ])
  }

  private func nativeContent() -> SystemCalendar {
    SystemCalendar(initialDay: initialDay, selectedDays: selected, multiple: multiple,
      minDay: minDay, maxDay: maxDay,
      onChange: { [weak self] days in self?.selectDays(days) })
  }
  private func render() { hostingController?.rootView = nativeContent() }

  func setInitialDay(_ value: String) {
    guard !initialSet, validDay(value) != nil else { return }
    initialSet = true
    initialDay = value
    render()
  }
  func setMinDay(_ value: String?) {
    let next = value.flatMap { validDay($0) != nil ? $0 : nil }
    guard minDay != next else { return }
    minDay = next
    render()
  }
  func setMaxDay(_ value: String?) {
    let next = value.flatMap { validDay($0) != nil ? $0 : nil }
    guard maxDay != next else { return }
    maxDay = next
    render()
  }
  func setMultiple(_ value: Bool) {
    guard multiple != value else { return }
    multiple = value
    if !multiple && selected.count > 1 { selected = Set(selected.sorted().prefix(1)) }
    render()
  }
  func setDates(_ values: [String]) {
    let next = Set(values.filter { isAllowed($0) })
    guard next != selected else { return }
    selected = next
    render()
  }
  private func isAllowed(_ day: String) -> Bool {
    validDay(day) != nil && day >= "1900-01-01" && day <= "2100-12-31" &&
      (minDay.map { day >= $0 } ?? true) && (maxDay.map { day <= $0 } ?? true)
  }
  private func selectDays(_ days: [String]) {
    let next = Set(days.filter(isAllowed))
    guard next != selected else { return }
    selected = multiple ? next : Set(next.sorted().prefix(1))
    render()
    onDatesChange(["dates": selected.sorted()])
  }
}
