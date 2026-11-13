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
  let onSelect: (String) -> Void
  @State private var year: Int
  @State private var month: Int
  @State private var choosingMonth = false

  private let accent = Color(uiColor: UIColor.systemBlue)
  private let weekdays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]
  private let columns = Array(repeating: GridItem(.flexible(), spacing: 0), count: 7)

  init(initialDay: String, selectedDays: Set<String>, multiple: Bool,
       onSelect: @escaping (String) -> Void) {
    self.initialDay = initialDay
    self.selectedDays = selectedDays
    self.multiple = multiple
    self.onSelect = onSelect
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

  private var cells: [Int?] {
    var calendar = Calendar(identifier: .gregorian)
    calendar.timeZone = TimeZone(secondsFromGMT: 0)!
    calendar.firstWeekday = 2
    guard let first = calendar.date(from: DateComponents(year: year, month: month, day: 1)),
      let days = calendar.range(of: .day, in: .month, for: first)
    else { return [] }
    let offset = (calendar.component(.weekday, from: first) + 5) % 7
    return Array(repeating: nil, count: offset) + days.map { Optional($0) }
  }

  private func stepMonth(_ delta: Int) {
    let next = year * 12 + month - 1 + delta
    guard next > 0 else { return }
    year = next / 12
    month = next % 12 + 1
  }

  var body: some View {
    VStack(spacing: 6) {
      HStack(spacing: 0) {
        Button {
          choosingMonth.toggle()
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
          Button("Done") { choosingMonth = false }
            .font(.system(size: 16, weight: .medium))
            .foregroundStyle(accent)
        } else {
          Button { stepMonth(-1) } label: {
            Image(systemName: "chevron.left").frame(width: 44, height: 44)
          }
          .accessibilityLabel("Previous month")
          Button { stepMonth(1) } label: {
            Image(systemName: "chevron.right").frame(width: 44, height: 44)
          }
          .accessibilityLabel("Next month")
        }
      }
      .frame(height: 46)

      if choosingMonth {
        HStack(spacing: 0) {
          Picker("Month", selection: $month) {
            ForEach(1...12, id: \.self) { value in
              Text(monthName(value)).tag(value)
            }
          }
          Picker("Year", selection: $year) {
            ForEach(1800...2200, id: \.self) { value in
              Text(String(value)).tag(value)
            }
          }
        }
        .pickerStyle(.wheel)
        .frame(height: 250)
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
          ForEach(cells.indices, id: \.self) { index in
            if let day = cells[index] {
              let identifier = dayKey(year, month, day)
              let isSelected = selectedDays.contains(identifier)
              let isToday = identifier == today
              Button {
                onSelect(identifier)
              } label: {
                Text(String(day))
                  .font(.system(size: 16, weight: isSelected ? .semibold : .regular))
                  .foregroundStyle(isSelected ? Color.white :
                    isToday ? accent : Color.primary)
                  .frame(width: 40, height: 40)
                  .background {
                    if isSelected { Circle().fill(accent) }
                  }
                  .frame(maxWidth: .infinity, minHeight: 44)
                  .contentShape(Rectangle())
              }
              .buttonStyle(.plain)
              .accessibilityLabel(identifier)
              .accessibilityAddTraits(isSelected ? [.isSelected] : [])
            } else {
              Color.clear.frame(height: 44)
            }
          }
        }
      }
      Spacer(minLength: 0)
    }
    .padding(.horizontal, 5)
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
  private var selected = Set<String>()
  private var initialDay = dayKey(Calendar.current.component(.year, from: Date()),
                                  Calendar.current.component(.month, from: Date()),
                                  Calendar.current.component(.day, from: Date()))
  private var initialSet = false
  private var multiple = false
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
      onSelect: { [weak self] day in self?.selectDay(day) })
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

  func setMultiple(_ value: Bool) {
    guard multiple != value else { return }
    multiple = value
    if !multiple, selected.count > 1 { selected = Set(selected.sorted().prefix(1)) }
    render()
  }

  func setDates(_ values: [String]) {
    let next = Set(values.filter { dayComponents($0) != nil })
    guard next != selected else { return }
    selected = next
    render()
  }

  private func selectDay(_ day: String) {
    guard dayComponents(day) != nil else { return }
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
