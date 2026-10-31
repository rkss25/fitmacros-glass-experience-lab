import ExpoModulesCore
import UIKit

// A standalone *UIKit* bottom bar and UIKit glass button, not a SwiftUI
// overlay, fifth UITab, or a mutation of RNSTabBarController's private frames.
// The Router's four real NativeTabs routes remain the navigation authority.
@MainActor
final class FitmacrosBottomChromeView: ExpoView, UITabBarDelegate {
  let onSelect = EventDispatcher()
  let onLogFood = EventDispatcher()

  private let tabBar = UITabBar()
  private let logButton = UIButton(type: .system)
  private let iconNames = ["FmTabLogs", "FmTabInsights", "FmTabLibrary", "FmTabSimulator"]
  private let titles = ["Logs", "Insights", "Library", "Simulator"]
  private let buttonSize: CGFloat = 64
  private let gap: CGFloat = 10
  private let horizontalInset: CGFloat = 12

  var selectedIndex: Int = 0 { didSet { updateSelection() } }
  var accentHex: String = "#16A34A" { didSet { updateAppearance() } }

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    backgroundColor = .clear
    isOpaque = false

    tabBar.delegate = self
    tabBar.isTranslucent = true
    tabBar.itemPositioning = .fill
    tabBar.accessibilityIdentifier = "ios-four-native-tabs"
    tabBar.items = titles.enumerated().map { index, title in
      let image = UIImage(named: iconNames[index])?.withRenderingMode(.alwaysTemplate)
      return UITabBarItem(title: title, image: image, selectedImage: image)
    }
    addSubview(tabBar)

    logButton.accessibilityIdentifier = "today-log-food"
    logButton.accessibilityLabel = "Log food"
    logButton.accessibilityTraits = .button
    logButton.addTarget(self, action: #selector(didTapLogFood), for: .touchUpInside)
    addSubview(logButton)
    updateAppearance()
    updateSelection()
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    // The native chrome occupies one row and does not resize any tab
    // controller or content view. In particular Simulator remains tappable.
    let bottom = max(safeAreaInsets.bottom, 8)
    let y = bounds.height - bottom - buttonSize
    let barWidth = max(0, bounds.width - 2 * horizontalInset - gap - buttonSize)
    let isUsable = barWidth >= 208 && y >= 0
    tabBar.isHidden = !isUsable
    logButton.isHidden = !isUsable
    guard isUsable else { return }
    tabBar.frame = CGRect(x: horizontalInset, y: y, width: barWidth, height: buttonSize)
    logButton.frame = CGRect(x: bounds.width - horizontalInset - buttonSize, y: y,
                             width: buttonSize, height: buttonSize)
  }

  // Empty area above/between the two controls must not intercept the page.
  override func point(inside point: CGPoint, with event: UIEvent?) -> Bool {
    if isHidden { return false }
    return (!tabBar.isHidden && tabBar.frame.contains(point)) ||
           (!logButton.isHidden && logButton.frame.contains(point))
  }

  func tabBar(_ tabBar: UITabBar, didSelect item: UITabBarItem) {
    guard let index = tabBar.items?.firstIndex(of: item) else { return }
    onSelect(["index": index])
  }

  @objc private func didTapLogFood() { onLogFood([:]) }

  private func updateSelection() {
    guard let items = tabBar.items, items.indices.contains(selectedIndex) else { return }
    if tabBar.selectedItem !== items[selectedIndex] {
      tabBar.selectedItem = items[selectedIndex]
    }
  }

  private func updateAppearance() {
    let color = Self.color(from: accentHex)
    tabBar.tintColor = color
    tabBar.unselectedItemTintColor = UIColor.secondaryLabel
    if #available(iOS 26.0, *) {
      var configuration = UIButton.Configuration.prominentGlass()
      configuration.image = UIImage(systemName: "plus", withConfiguration:
        UIImage.SymbolConfiguration(pointSize: 27, weight: .bold))
      configuration.baseBackgroundColor = color
      configuration.baseForegroundColor = .white
      configuration.cornerStyle = .capsule
      logButton.configuration = configuration
    } else {
      var configuration = UIButton.Configuration.filled()
      configuration.image = UIImage(systemName: "plus")
      configuration.baseBackgroundColor = color
      configuration.baseForegroundColor = .white
      configuration.cornerStyle = .capsule
      logButton.configuration = configuration
    }
    logButton.tintColor = color
  }

  private static func color(from text: String) -> UIColor {
    let value = text.trimmingCharacters(in: CharacterSet(charactersIn: "#"))
    guard value.count == 6, let rgb = UInt64(value, radix: 16) else {
      return UIColor(red: 22 / 255, green: 163 / 255, blue: 74 / 255, alpha: 1)
    }
    return UIColor(red: CGFloat((rgb >> 16) & 0xFF) / 255,
                   green: CGFloat((rgb >> 8) & 0xFF) / 255,
                   blue: CGFloat(rgb & 0xFF) / 255, alpha: 1)
  }
}

public class FitmacrosBottomChromeModule: Module {
  public func definition() -> ModuleDefinition {
    Name("FitmacrosBottomChrome")
    View(FitmacrosBottomChromeView.self) {
      ViewName("BottomChrome")
      Events("onSelect", "onLogFood")
      Prop("selectedIndex") { (view: FitmacrosBottomChromeView, value: Int) in
        view.selectedIndex = value
      }
      Prop("accentHex") { (view: FitmacrosBottomChromeView, value: String) in
        view.accentHex = value
      }
    }
  }
}
