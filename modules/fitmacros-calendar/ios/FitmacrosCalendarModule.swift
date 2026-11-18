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
      Prop("focusRequest") { (view: FitmacrosCalendarView, value: String?) in
        view.setFocusRequest(value)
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
      Prop("accentHex") { (view: FitmacrosCalendarView, value: String) in
        view.setAccentHex(value)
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

/** Native calendar glyphs and selected dates get the SAME accent palette
 * passed from the React Native design tokens, not a separate system-blue
 * default or Swift-local literal. Invalid or absent tokens use native tint.
 */
private func sharedCalendarAccent(_ hex: String) -> Color {
  let raw = hex.trimmingCharacters(in: CharacterSet(charactersIn: "#"))
  guard raw.count == 6, let rgb = UInt64(raw, radix: 16) else {
    return Color.accentColor
  }
  return Color(red: Double((rgb >> 16) & 0xFF) / 255.0,
               green: Double((rgb >> 8) & 0xFF) / 255.0,
               blue: Double(rgb & 0xFF) / 255.0)
}

/** Shared compact native two-column wheel. UIKit supplies ONE continuous
 * selection band; the narrower inner viewport restores the previous wheel's
 * restrained proportions inside the UNCHANGED 292pt calendar-content slot.
 * Real-iPhone visual acceptance remains pending.
 */
private struct CombinedMonthYearWheel: UIViewRepresentable {
  @Binding var year: Int
  @Binding var month: Int
  let firstMonth: String
  let lastMonth: String

  private var years: [Int] {
    let first = max(1900, Int(firstMonth.prefix(4)) ?? 1900)
    let last = min(2100, Int(lastMonth.prefix(4)) ?? 2100)
    return first <= last ? Array(first...last) : [year]
  }
  private func months(for chosenYear: Int) -> [Int] {
    let values = (1...12).filter { value in
      let key = String(format: "%04d-%02d", chosenYear, value)
      return key >= firstMonth && key <= lastMonth
    }
    return values.isEmpty ? [month] : values
  }
  private func monthName(_ value: Int) -> String {
    let symbols = DateFormatter().monthSymbols ?? []
    return symbols.indices.contains(value - 1) ? symbols[value - 1] : String(value)
  }

  func makeCoordinator() -> Coordinator { Coordinator(self) }

  func makeUIView(context: Context) -> UIPickerView {
    let picker = UIPickerView()
    picker.backgroundColor = .clear
    picker.dataSource = context.coordinator
    picker.delegate = context.coordinator
    picker.reloadAllComponents()
    picker.selectRow(years.firstIndex(of: year) ?? 0, inComponent: 1, animated: false)
    picker.selectRow(months(for: year).firstIndex(of: month) ?? 0,
                     inComponent: 0, animated: false)
    return picker
  }

  func updateUIView(_ picker: UIPickerView, context: Context) {
    let previousYear = context.coordinator.parent.year
    let previousFirst = context.coordinator.parent.firstMonth
    let previousLast = context.coordinator.parent.lastMonth
    context.coordinator.parent = self
    // Never rebuild the picker during scroll momentum or normal parent refresh.
    // Reload only the dependent month component when year changes.
    // Rebuilding the year column itself interrupts native scroll momentum.
    if previousFirst != firstMonth || previousLast != lastMonth {
      picker.reloadAllComponents()
    } else if previousYear != year {
      picker.reloadComponent(0)
    }
    let yearRow = years.firstIndex(of: year) ?? 0
    let monthRow = months(for: year).firstIndex(of: month) ?? 0
    if picker.selectedRow(inComponent: 1) != yearRow {
      picker.selectRow(yearRow, inComponent: 1, animated: false)
    }
    if picker.selectedRow(inComponent: 0) != monthRow {
      picker.selectRow(monthRow, inComponent: 0, animated: false)
    }
  }

  final class Coordinator: NSObject, UIPickerViewDataSource, UIPickerViewDelegate {
    var parent: CombinedMonthYearWheel
    init(_ parent: CombinedMonthYearWheel) { self.parent = parent }

    func numberOfComponents(in pickerView: UIPickerView) -> Int { 2 }

    func pickerView(_ pickerView: UIPickerView,
                    numberOfRowsInComponent component: Int) -> Int {
      component == 0 ? parent.months(for: parent.year).count : parent.years.count
    }

    func pickerView(_ pickerView: UIPickerView,
                    widthForComponent component: Int) -> CGFloat { 135 }

    func pickerView(_ pickerView: UIPickerView,
                    rowHeightForComponent component: Int) -> CGFloat { 36 }

    func pickerView(_ pickerView: UIPickerView, attributedTitleForRow row: Int,
                    forComponent component: Int) -> NSAttributedString? {
      let label: String?
      if component == 1 {
        label = parent.years.indices.contains(row) ? String(parent.years[row]) : nil
      } else {
        let values = parent.months(for: parent.year)
        label = values.indices.contains(row) ? parent.monthName(values[row]) : nil
      }
      guard let label else { return nil }
      return NSAttributedString(string: label, attributes: [
        .font: UIFont.preferredFont(forTextStyle: .title3),
        .foregroundColor: UIColor.label
      ])
    }

    func pickerView(_ pickerView: UIPickerView, didSelectRow row: Int,
                    inComponent component: Int) {
      if component == 1 {
        guard parent.years.indices.contains(row) else { return }
        let nextYear = parent.years[row]
        let validMonths = parent.months(for: nextYear)
        let nextMonth = validMonths.contains(parent.month) ?
          parent.month : (validMonths.first ?? parent.month)
        parent.year = nextYear
        parent.month = nextMonth
        pickerView.reloadComponent(0)
        pickerView.selectRow(validMonths.firstIndex(of: nextMonth) ?? 0,
                             inComponent: 0, animated: false)
      } else {
        let validMonths = parent.months(for: parent.year)
        guard validMonths.indices.contains(row) else { return }
        parent.month = validMonths[row]
      }
    }
  }
}

private struct NativeCalendarGrid: View {
  let initialDay: String
  let focusRequest: String
  let selectedDays: Set<String>
  let multiple: Bool
  let minDay: String?
  let maxDay: String?
  let onSelect: (String) -> Void
  let onMonthYearChooserChange: (Bool) -> Void
  @State private var year: Int
  @State private var month: Int
  @State private var choosingMonth = false

  private let accent: Color
  private let weekdays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]
  private let columns = Array(repeating: GridItem(.flexible(), spacing: 0), count: 7)

  init(initialDay: String, focusRequest: String, selectedDays: Set<String>, multiple: Bool,
       minDay: String?, maxDay: String?, accentHex: String,
       onSelect: @escaping (String) -> Void,
       onMonthYearChooserChange: @escaping (Bool) -> Void) {
    self.accent = sharedCalendarAccent(accentHex)
    self.initialDay = initialDay
    self.focusRequest = focusRequest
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
    let symbols = DateFormatter().monthSymbols ?? []
    return symbols.indices.contains(value - 1) ? symbols[value - 1] : String(value)
  }

  private var today: String {
    let components = Calendar.current.dateComponents([.year, .month, .day], from: Date())
    return dayKey(components.year ?? 0, components.month ?? 0, components.day ?? 0)
  }

  private var firstMonth: String { max("1900-01", String(minDay?.prefix(7) ?? "1900-01")) }
  private var lastMonth: String { min("2100-12", String(maxDay?.prefix(7) ?? "2100-12")) }
  private var displayedMonth: String { String(format: "%04d-%02d", year, month) }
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
          withAnimation(.easeInOut(duration: 0.24)) { choosingMonth.toggle() }
          onMonthYearChooserChange(choosingMonth)
        } label: {
          HStack(spacing: 7) {
            Text("\(monthName(month)) \(String(year))")
              .font(.system(size: 18, weight: .semibold))
              .foregroundStyle(choosingMonth ? accent : Color.primary)
            Image(systemName: "chevron.right")
              .foregroundStyle(accent)
              .rotationEffect(.degrees(choosingMonth ? 90 : 0))
              .animation(.easeInOut(duration: 0.26), value: choosingMonth)
          }
        }
        .buttonStyle(.plain)
        .accessibilityLabel("Choose month and year")
        .accessibilityValue(choosingMonth ? "Expanded" : "Collapsed")
        Spacer(minLength: 8)
        if choosingMonth {
          // Center Done over the entire previous/next chevron group.
          // The collapsed state uses two 44-point arrow hit targets.
          Button("Done") {
            withAnimation(.easeInOut(duration: 0.24)) { choosingMonth = false }
            onMonthYearChooserChange(false)
          }
          .font(.system(size: 16, weight: .medium))
          .foregroundStyle(accent)
          .frame(width: 88, height: 44)
        } else {
          Button { stepMonth(-1) } label: {
            Image(systemName: "chevron.left")
              .foregroundStyle(Color.primary)
              .frame(width: 44, height: 44)
          }
          .disabled(!canStepMonth(-1))
          .accessibilityLabel("Previous month")
          Button { stepMonth(1) } label: {
            Image(systemName: "chevron.right")
              .foregroundStyle(Color.primary)
              .frame(width: 44, height: 44)
          }
          .disabled(!canStepMonth(1))
          .accessibilityLabel("Next month")
        }
      }
      .frame(height: 46)

      // Identical outer height for all months AND for the two-column wheel.
      // Outside-month entries keep their slots but never display surplus dates.
      Group {
        if choosingMonth {
          CombinedMonthYearWheel(year: $year, month: $month,
            firstMonth: firstMonth, lastMonth: lastMonth)
            // One smaller wheel centered inside the same fixed calendar slot.
            .frame(width: 270, height: 224)
            .frame(width: 292, height: 292)
            .frame(maxWidth: .infinity)
        } else {
          VStack(spacing: 0) {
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
                let outside = String(identifier.prefix(7)) != displayedMonth
                let isSelected = selectedDays.contains(identifier)
                let isToday = identifier == today
                let unavailable = outside ||
                  identifier < "1900-01-01" || identifier > "2100-12-31" ||
                  (minDay.map { identifier < $0 } ?? false) ||
                  (maxDay.map { identifier > $0 } ?? false)
                Button {
                  onSelect(identifier)
                } label: {
                  Text(outside ? " " : String(Int(identifier.suffix(2)) ?? 1))
                    .font(.system(size: 16, weight: isSelected ? .semibold : .regular))
                    .foregroundStyle(isSelected ? Color.white :
                      isToday ? accent : Color.primary)
                    .frame(width: 40, height: 40)
                    .background {
                      if isSelected && !outside { Circle().fill(accent) }
                    }
                    .frame(maxWidth: .infinity, minHeight: 44)
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .disabled(unavailable)
                .opacity(unavailable && !outside ? 0.35 : 1)
                .accessibilityHidden(outside)
                .accessibilityLabel(isToday ? "Today, " + identifier : identifier)
                .accessibilityAddTraits(isSelected ? [.isSelected] : [])
              }
            }
            .frame(height: 264)
          }
        }
      }
      .frame(height: 292, alignment: .top)
      .clipped()
      Spacer(minLength: 0)
    }
    .padding(.horizontal, 5)
    .onChange(of: year) { _ in clampDisplayedMonth() }
    .onChange(of: month) { _ in clampDisplayedMonth() }
    .onChange(of: initialDay) { newValue in
      if let date = dayComponents(newValue) {
        year = date.year ?? year
        month = date.month ?? month
      }
    }
    // Explicit focus is separate from the selection. The calendar may show
    // October while Today in November is already selected, so a repeated
    // Today press must still navigate the visible month. Do not close modal.
    .onChange(of: focusRequest) { request in
      if let date = dayComponents(String(request.prefix(10))) {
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
  private var focusRequest = ""
  private var multiple = false
  private var accentHex = ""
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
    NativeCalendarGrid(initialDay: initialDay, focusRequest: focusRequest,
      selectedDays: selected, multiple: multiple,
      minDay: minDay, maxDay: maxDay, accentHex: accentHex,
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

  func setFocusRequest(_ value: String?) {
    let next = value ?? ""
    guard focusRequest != next else { return }
    focusRequest = next
    render()
  }

  func setAccentHex(_ value: String) {
    guard accentHex != value else { return }
    accentHex = value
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
