import ExpoModulesCore
import UIKit
import SwiftUI

/** Shared native date bridge. SwiftUI owns the day cells because Apple's
 * UICalendarView does not offer public selected/today cell-style hooks.
 * The month and year chooser remains genuine native wheel Pickers.
 * One implementation serves single-day Go to Date and multi-day copy.
 */
public final class FitmacrosCalendarModule: Module {
  public func definition() -> ModuleDefinition {
    Name("FitmacrosCalendar")
    View(FitmacrosCalendarView.self) {
      Events("onDatesChange", "onMonthYearChooserChange")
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

private func dayComponents(_ day: String) -> DateComponents? {
  let parts = day.split(separator: "-")
  guard parts.count == 3,
    let year = Int(parts[0]), let month = Int(parts[1]), let dayNumber = Int(parts[2])
  else { return nil }
  var calendar = Calendar(identifier: .gregorian)
  calendar.timeZone = TimeZone(secondsFromGMT: 0)!
  let components = DateComponents(year: year, month: month, day: dayNumber)
  guard let date = calendar.date(from: components),
    calendar.dateComponents([.year, .month, .day], from: date) == components
  else { return nil }
  return components
}

private func dayKey(_ year: Int, _ month: Int, _ day: Int) -> String {
  String(format: "%04d-%02d-%02d", year, month, day)
}

private struct NativeCalendarGrid: View {
  let initialDay: String
  let selectedDays: Set<String>
  let multiple: Bool
  let minDay: String?
  let maxDay: String?
  let onSelect: (String) -> Void
  let onMonthYearChooserChange: (Bool) -> Void
  @State private var year: Int
  @State private var month: Int
  @State private var choosingMonth = false

  private let accent = Color(uiColor: UIColor.systemBlue)
  private let weekdays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]
  private let columns = Array(repeating: GridItem(.flexible(), spacing: 0), count: 7)

  init(initialDay: String, selectedDays: Set<String>, multiple: Bool,
       minDay: String?, maxDay: String?, onSelect: @escaping (String) -> Void,
       onMonthYearChooserChange: @escaping (Bool) -> Void) {
    self.initialDay = initialDay
    self.selectedDays = selectedDays
    self.multiple = multiple
    self.minDay = minDay
    self.maxDay = maxDay
    self.onSelect = onSelect
    self.onMonthYearChooserChange = onMonthYearChooserChange
    let start = dayComponents(initialDay)
    _year = State(initialValue: start?.year ?? Calendar.current.component(.year, from: Date()))
    _month = State(initialValue: start?.month ?? Calendar.current.component(.month, from: Date()))
  }

  private func monthName(_ value: Int) -> String {
    let symbols = DateFormatter().monthSymbols
    return symbols.indices.contains(value - 1) ? symbols[value - 1] : String(value)
  }

  private var today: String {
    let components = Calendar.current.dateComponents([.year, .month, .day], from: Date())
    return dayKey(components.year ?? 0, components.month ?? 0, components.day ?? 0)
  }

  private var firstMonth: String { max("1900-01", String(minDay?.prefix(7) ?? "1900-01")) }
  private var lastMonth: String { min("2100-12", String(maxDay?.prefix(7) ?? "2100-12")) }
  private var displayedMonth: String { String(format: "%04d-%02d", year, month) }
  private var allowedYears: [Int] {
    let lower = max(1900, Int(firstMonth.prefix(4)) ?? 1900)
    let upper = min(2100, Int(lastMonth.prefix(4)) ?? 2100)
    return lower <= upper ? Array(lower...upper) : [year]
  }
  private var allowedMonths: [Int] {
    let result = (1...12).filter { value in
      let key = String(format: "%04d-%02d", year, value)
      return key >= firstMonth && key <= lastMonth
    }
    return result.isEmpty ? [month] : result
  }
  private func canStepMonth(_ delta: Int) -> Bool {
    let next = year * 12 + month - 1 + delta
    let key = String(format: "%04d-%02d", next / 12, next % 12 + 1)
    return key >= firstMonth && key <= lastMonth
  }
  private func clampDisplayedMonth() {
    let destination = displayedMonth < firstMonth ? firstMonth :
      displayedMonth > lastMonth ? lastMonth : displayedMonth
    if destination != displayedMonth {
      year = Int(destination.prefix(4)) ?? year
      month = Int(destination.suffix(2)) ?? month
    }
  }

  // The same 42 concrete ISO dates appear in both the native and fallback
  // calendars. Adjacent-month cells are muted, not missing blank holes.
  private var cells: [String] {
    var calendar = Calendar(identifier: .gregorian)
    calendar.timeZone = TimeZone(secondsFromGMT: 0)!
    calendar.firstWeekday = 2
    guard let first = calendar.date(from: DateComponents(year: year, month: month, day: 1))
    else { return [] }
    let offset = (calendar.component(.weekday, from: first) + 5) % 7
    guard let start = calendar.date(byAdding: .day, value: -offset, to: first)
    else { return [] }
    return (0..<42).compactMap { index in
      guard let date = calendar.date(byAdding: .day, value: index, to: start)
      else { return nil }
      let components = calendar.dateComponents([.year, .month, .day], from: date)
      return dayKey(components.year ?? year, components.month ?? month, components.day ?? 1)
    }
  }

  private func stepMonth(_ delta: Int) {
    let next = year * 12 + month - 1 + delta
    guard canStepMonth(delta) else { return }
    year = next / 12
    month = next % 12 + 1
  }

  var body: some View {
    VStack(spacing: 6) {
      HStack(spacing: 0) {
        Button {
          choosingMonth.toggle()
          onMonthYearChooserChange(choosingMonth)
        } label: {
          HStack(spacing: 7) {
            Text("\(monthName(month)) \(year)")
              .font(.system(size: 18, weight: .semibold))
              .foregroundStyle(Color.primary)
            Image(systemName: choosingMonth ? "chevron.up" : "chevron.down")
              .foregroundStyle(accent)
          }
        }
        .buttonStyle(.plain)
        .accessibilityLabel("Choose month and year")
        Spacer(minLength: 8)
        if choosingMonth {
          Button("Done") {
            choosingMonth = false
            onMonthYearChooserChange(false)
          }
            .font(.system(size: 16, weight: .medium))
            .foregroundStyle(accent)
        } else {
          Button { stepMonth(-1) } label: {
            Image(systemName: "chevron.left").foregroundStyle(accent).frame(width: 44, height: 44)
          }
          .disabled(!canStepMonth(-1))
          .accessibilityLabel("Previous month")
          Button { stepMonth(1) } label: {
            Image(systemName: "chevron.right").foregroundStyle(accent).frame(width: 44, height: 44)
          }
          .disabled(!canStepMonth(1))
          .accessibilityLabel("Next month")
        }
      }
      .frame(height: 46)

      if choosingMonth {
        // Stable equal-width native wheels with the same labels/height as fallback.
        HStack(spacing: 16) {
          VStack(spacing: 4) {
            Text("Month")
              .font(.system(size: 13, weight: .medium))
              .foregroundStyle(Color.secondary)
            Picker("Month", selection: $month) {
              ForEach(allowedMonths, id: \.self) { value in
                Text(monthName(value)).tag(value)
              }
            }
            .labelsHidden()
            .pickerStyle(.wheel)
            .frame(maxWidth: .infinity)
            .frame(height: 220)
            .clipped()
          }
          .frame(maxWidth: .infinity)
          VStack(spacing: 4) {
            Text("Year")
              .font(.system(size: 13, weight: .medium))
              .foregroundStyle(Color.secondary)
            Picker("Year", selection: $year) {
              ForEach(allowedYears, id: \.self) { value in
                Text(String(value)).tag(value)
              }
            }
            .labelsHidden()
            .pickerStyle(.wheel)
            .frame(maxWidth: .infinity)
            .frame(height: 220)
            .clipped()
          }
          .frame(maxWidth: .infinity)
        }
        .frame(height: 260)
        .clipped()
      } else {
        HStack(spacing: 0) {
          ForEach(weekdays, id: \.self) { weekday in
            Text(weekday)
              .font(.system(size: 11, weight: .medium))
              .foregroundStyle(Color.secondary)
              .frame(maxWidth: .infinity)
          }
        }
        .frame(height: 28)

        LazyVGrid(columns: columns, spacing: 0) {
          ForEach(cells, id: \.self) { identifier in
            let day = Int(identifier.suffix(2)) ?? 1
            let outside = String(identifier.prefix(7)) != displayedMonth
            let isSelected = selectedDays.contains(identifier)
            let isToday = identifier == today
            let unavailable = identifier < "1900-01-01" || identifier > "2100-12-31" ||
              (minDay.map { identifier < $0 } ?? false) ||
              (maxDay.map { identifier > $0 } ?? false)
            Button {
              if outside, let date = dayComponents(identifier) {
                year = date.year ?? year
                month = date.month ?? month
              }
              onSelect(identifier)
            } label: {
              Text(String(day))
                .font(.system(size: 16, weight: isSelected ? .semibold : .regular))
                .foregroundStyle(isSelected ? Color.white :
                  isToday ? accent : outside ? Color.secondary : Color.primary)
                .frame(width: 40, height: 40)
                .background {
                  if isSelected { Circle().fill(accent) }
                }
                .frame(maxWidth: .infinity, minHeight: 44)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .disabled(unavailable)
            .opacity(unavailable ? 0.35 : 1)
            .accessibilityLabel(isToday ? "Today, " + identifier : identifier)
            .accessibilityAddTraits(isSelected ? [.isSelected] : [])
          }
        }
      }
      Spacer(minLength: 0)
    }
    .padding(.horizontal, 5)
    .onChange(of: year) { _, _ in clampDisplayedMonth() }
    .onChange(of: month) { _, _ in clampDisplayedMonth() }
    .onChange(of: initialDay) { _, newValue in
      if let date = dayComponents(newValue) {
        year = date.year ?? year
        month = date.month ?? month
      }
    }
  }
}

public final class FitmacrosCalendarView: ExpoView {
  let onDatesChange = EventDispatcher()
  let onMonthYearChooserChange = EventDispatcher()
  private var selected = Set<String>()
  private var initialDay = dayKey(Calendar.current.component(.year, from: Date()),
                                  Calendar.current.component(.month, from: Date()),
                                  Calendar.current.component(.day, from: Date()))
  private var initialSet = false
  private var multiple = false
  private var minDay: String? = nil
  private var maxDay: String? = nil
  private var hostingController: UIHostingController<NativeCalendarGrid>!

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

  private func nativeContent() -> NativeCalendarGrid {
    NativeCalendarGrid(initialDay: initialDay, selectedDays: selected, multiple: multiple,
      minDay: minDay, maxDay: maxDay,
      onSelect: { [weak self] day in self?.selectDay(day) },
      onMonthYearChooserChange: { [weak self] open in
        self?.onMonthYearChooserChange(["open": open])
      })
  }

  private func render() {
    hostingController?.rootView = nativeContent()
  }

  func setInitialDay(_ value: String) {
    guard !initialSet, dayComponents(value) != nil else { return }
    initialSet = true
    initialDay = value
    render()
  }

  func setMinDay(_ value: String?) {
    let next = value.flatMap { dayComponents($0) != nil ? $0 : nil }
    guard minDay != next else { return }
    minDay = next
    render()
  }

  func setMaxDay(_ value: String?) {
    let next = value.flatMap { dayComponents($0) != nil ? $0 : nil }
    guard maxDay != next else { return }
    maxDay = next
    render()
  }

  func setMultiple(_ value: Bool) {
    guard multiple != value else { return }
    multiple = value
    if !multiple, selected.count > 1 { selected = Set(selected.sorted().prefix(1)) }
    render()
  }

  func setDates(_ values: [String]) {
    let next = Set(values.filter { value in
      dayComponents(value) != nil &&
        value >= "1900-01-01" && value <= "2100-12-31" &&
        (minDay.map { value >= $0 } ?? true) &&
        (maxDay.map { value <= $0 } ?? true)
    })
    guard next != selected else { return }
    selected = next
    render()
  }

  private func selectDay(_ day: String) {
    guard dayComponents(day) != nil,
      day >= "1900-01-01", day <= "2100-12-31",
      (minDay.map { day >= $0 } ?? true),
      (maxDay.map { day <= $0 } ?? true) else { return }
    if multiple {
      if selected.contains(day) { selected.remove(day) }
      else { selected.insert(day) }
    } else {
      selected = [day]
    }
    render()
    onDatesChange(["dates": selected.sorted()])
  }
}
