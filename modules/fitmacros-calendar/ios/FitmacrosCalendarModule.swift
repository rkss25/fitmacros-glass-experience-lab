import ExpoModulesCore
import SwiftUI
import UIKit

/** One native calendar surface for single and multiple dates.
 * The model stores calendar days, never local-time timestamps. Both modes use
 * exactly the same month header, 42 day cells, and selected-day circle.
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
private func components(for day: String) -> DateComponents? {
  let parts = day.split(separator: "-")
  guard parts.count == 3, let y = Int(parts[0]), let m = Int(parts[1]),
    let d = Int(parts[2]) else { return nil }
  let calendar = stableCalendar()
  let c = DateComponents(year: y, month: m, day: d)
  guard let date = calendar.date(from: c) else { return nil }
  let checked = calendar.dateComponents([.year, .month, .day], from: date)
  return checked == c ? c : nil
}
private func date(for components: DateComponents) -> Date? {
  stableCalendar().date(from: components)
}
private func key(_ components: DateComponents) -> String? {
  guard let year = components.year, let month = components.month,
    let day = components.day else { return nil }
  return String(format: "%04d-%02d-%02d", year, month, day)
}

final class CalendarState: ObservableObject {
  @Published var selected: Set<DateComponents> = []
  @Published var month: Date = stableCalendar().startOfDay(for: Date())
  @Published var multiple = false
  var onChange: (([String]) -> Void)?
  private var initialized = false

  func setInitialDay(_ day: String) {
    guard !initialized, let c = components(for: day), let d = date(for: c) else { return }
    initialized = true
    month = d
  }
  func setDates(_ days: [String]) {
    let next = Set(days.compactMap { components(for: $0) })
    if selected != next { selected = next }
  }
  func select(_ c: DateComponents) {
    if multiple {
      if selected.contains(c) { selected.remove(c) } else { selected.insert(c) }
    } else {
      selected = [c]
    }
    onChange?(selected.compactMap(key).sorted())
  }
  func navigate(_ delta: Int) {
    if let next = stableCalendar().date(byAdding: .month, value: delta, to: month) {
      month = next
    }
  }
  func selectMonth(year: Int, month number: Int) {
    guard (1900...2100).contains(year), (1...12).contains(number),
      let next = stableCalendar().date(from: DateComponents(year: year, month: number, day: 1))
    else { return }
    month = next
  }
}

private struct SharedCalendar: View {
  @ObservedObject var model: CalendarState
  private var calendar: Calendar { stableCalendar() }
  private let columns = Array(repeating: GridItem(.flexible(), spacing: 0), count: 7)
  private let blue = Color(red: 0.04, green: 0.52, blue: 1.0)

  private var monthStart: Date {
    let c = calendar.dateComponents([.year, .month], from: model.month)
    return calendar.date(from: c) ?? model.month
  }
  private var visibleDates: [Date] {
    let offset = (calendar.component(.weekday, from: monthStart) + 5) % 7
    let start = calendar.date(byAdding: .day, value: -offset, to: monthStart) ?? monthStart
    return (0..<42).compactMap { calendar.date(byAdding: .day, value: $0, to: start) }
  }
  private var monthTitle: String {
    let formatter = DateFormatter()
    formatter.locale = .current
    formatter.timeZone = stableTimeZone
    formatter.dateFormat = "LLLL yyyy"
    return formatter.string(from: monthStart)
  }
  private func dayParts(_ date: Date) -> DateComponents {
    calendar.dateComponents([.year, .month, .day], from: date)
  }
  private var yearBinding: Binding<Int> {
    Binding(get: { calendar.component(.year, from: model.month) }, set: { value in
      model.selectMonth(year: value, month: calendar.component(.month, from: model.month))
    })
  }
  private var monthBinding: Binding<Int> {
    Binding(get: { calendar.component(.month, from: model.month) }, set: { value in
      model.selectMonth(year: calendar.component(.year, from: model.month), month: value)
    })
  }

  var body: some View {
    VStack(spacing: 8) {
      HStack {
        Menu {
          Picker("Year", selection: yearBinding) {
            ForEach(1900...2100, id: \.self) { year in
              Text(String(year)).tag(year)
            }
          }
          Picker("Month", selection: monthBinding) {
            ForEach(1...12, id: \.self) { number in
              Text(DateFormatter().monthSymbols[number - 1]).tag(number)
            }
          }
          Button("Current month") { model.month = Date() }
        } label: {
          HStack(spacing: 5) {
            Text(monthTitle).font(.system(size: 19, weight: .semibold))
            Image(systemName: "chevron.right").font(.system(size: 12, weight: .semibold))
              .foregroundStyle(blue)
          }
        }.accessibilityLabel("Choose month and year")
        Spacer(minLength: 8)
        Button { model.navigate(-1) } label: {
          Image(systemName: "chevron.left").frame(width: 42, height: 42)
        }.accessibilityLabel("Previous month")
        Button { model.navigate(1) } label: {
          Image(systemName: "chevron.right").frame(width: 42, height: 42)
        }.accessibilityLabel("Next month")
      }
      .buttonStyle(.plain)
      .padding(.horizontal, 8)
      HStack(spacing: 0) {
        ForEach(["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"], id: \.self) { value in
          Text(value).font(.system(size: 11, weight: .medium))
            .foregroundStyle(.secondary)
            .frame(maxWidth: .infinity, minHeight: 24)
        }
      }
      LazyVGrid(columns: columns, spacing: 2) {
        ForEach(Array(visibleDates.enumerated()), id: \.offset) { _, date in
          let c = dayParts(date)
          let chosen = model.selected.contains(c)
          let outside = calendar.component(.month, from: date) !=
            calendar.component(.month, from: model.month) ||
            calendar.component(.year, from: date) != calendar.component(.year, from: model.month)
          Button { model.select(c) } label: {
            Text("\(calendar.component(.day, from: date))")
              .font(.system(size: 16, weight: chosen ? .semibold : .regular))
              .foregroundStyle(chosen ? Color.white : outside ? Color.secondary : Color.primary)
              .frame(maxWidth: .infinity, minHeight: 42)
              .background {
                if chosen {
                  Circle().fill(blue).frame(width: 38, height: 38)
                }
              }
          }
          .buttonStyle(.plain)
          .accessibilityLabel(date.formatted(date: .complete, time: .omitted))
          .accessibilityAddTraits(chosen ? .isSelected : [])
        }
      }
    }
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
