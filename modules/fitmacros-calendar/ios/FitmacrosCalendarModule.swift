import ExpoModulesCore
import UIKit

/** A genuine Apple UIKit calendar; single and multiple selection share
 * the same system month/year navigation and date-cell interaction. The
 * public selection API is used rather than a custom-drawn React grid.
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
private func dayComponents(_ day: String) -> DateComponents? {
  let values = day.split(separator: "-")
  guard values.count == 3,
    let year = Int(values[0]), let month = Int(values[1]), let dayOfMonth = Int(values[2])
  else { return nil }
  let calendar = stableCalendar()
  let components = DateComponents(year: year, month: month, day: dayOfMonth)
  guard let value = calendar.date(from: components),
    calendar.dateComponents([.year, .month, .day], from: value) == components
  else { return nil }
  return components
}
private func key(_ c: DateComponents) -> String? {
  guard let y = c.year, let m = c.month, let d = c.day else { return nil }
  return String(format: "%04d-%02d-%02d", y, m, d)
}

public final class FitmacrosCalendarView: ExpoView,
  UICalendarSelectionSingleDateDelegate, UICalendarSelectionMultiDateDelegate {
  let onDatesChange = EventDispatcher()
  private let calendarView = UICalendarView()
  private var singleSelection: UICalendarSelectionSingleDate!
  private var multiSelection: UICalendarSelectionMultiDate!
  private var selected = Set<String>()
  private var initialSet = false
  private var multiple = false

  public required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    calendarView.calendar = stableCalendar()
    calendarView.timeZone = stableTimeZone
    calendarView.locale = .current
    calendarView.tintColor = .systemBlue
    calendarView.backgroundColor = .clear
    calendarView.translatesAutoresizingMaskIntoConstraints = false
    calendarView.wantsDateDecorations = false
    singleSelection = UICalendarSelectionSingleDate(delegate: self)
    multiSelection = UICalendarSelectionMultiDate(delegate: self)
    calendarView.selectionBehavior = singleSelection
    addSubview(calendarView)
    NSLayoutConstraint.activate([
      calendarView.leadingAnchor.constraint(equalTo: leadingAnchor),
      calendarView.trailingAnchor.constraint(equalTo: trailingAnchor),
      calendarView.topAnchor.constraint(equalTo: topAnchor),
      calendarView.bottomAnchor.constraint(equalTo: bottomAnchor)
    ])
  }

  func setInitialDay(_ value: String) {
    guard !initialSet, let components = dayComponents(value) else { return }
    initialSet = true
    calendarView.setVisibleDateComponents(components, animated: false)
  }

  func setMultiple(_ value: Bool) {
    guard multiple != value else { return }
    multiple = value
    calendarView.selectionBehavior = multiple ? multiSelection : singleSelection
    applySelection()
  }

  func setDates(_ values: [String]) {
    let next = Set(values.filter { dayComponents($0) != nil })
    guard next != selected else { return }
    selected = next
    applySelection()
  }

  private func applySelection() {
    let components = selected.sorted().compactMap(dayComponents)
    if multiple {
      multiSelection.setSelectedDates(components, animated: false)
    } else {
      singleSelection.setSelected(components.first, animated: false)
    }
  }

  private func report() { onDatesChange(["dates": selected.sorted()]) }

  public func dateSelection(_ selection: UICalendarSelectionSingleDate,
    didSelectDate components: DateComponents?) {
    selected = Set(components.flatMap(key).map { [$0] } ?? [])
    report()
  }
  public func multiDateSelection(_ selection: UICalendarSelectionMultiDate,
    didSelectDate components: DateComponents) {
    if let day = key(components) { selected.insert(day); report() }
  }
  public func multiDateSelection(_ selection: UICalendarSelectionMultiDate,
    didDeselectDate components: DateComponents) {
    if let day = key(components) { selected.remove(day); report() }
  }
}
