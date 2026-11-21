import ExpoModulesCore
import UIKit

/** Only the moving white fill is native. The existing React Native glass
 * capsule and Lucide-labelled buttons remain pixel-for-pixel untouched.
 * There is one UIKit animator, no custom draw loop or JS frame updates.
 */
public final class FitmacrosCameraSelectorModule: Module {
  public func definition() -> ModuleDefinition {
    Name("FitmacrosCameraSelector")
    View(FitmacrosCameraSelectionFillView.self) {
      Prop("selectedIndex") { (view: FitmacrosCameraSelectionFillView, index: Int) in
        view.setSelectedIndex(index)
      }
    }
  }
}

public final class FitmacrosCameraSelectionFillView: ExpoView {
  private let fill = UIView(frame: .zero)
  private var selectedIndex = 0
  private var hasLayout = false
  private var previousSize = CGSize.zero
  private var animator: UIViewPropertyAnimator?

  public required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    backgroundColor = .clear
    isOpaque = false
    isUserInteractionEnabled = false
    clipsToBounds = true
    fill.backgroundColor = .white
    fill.layer.cornerRadius = 27
    fill.isUserInteractionEnabled = false
    addSubview(fill)
  }

  private func targetFrame() -> CGRect {
    let half = bounds.width / 2
    return CGRect(x: selectedIndex == 0 ? 0 : half,
                  y: 0, width: half, height: bounds.height)
  }

  public override func layoutSubviews() {
    super.layoutSubviews()
    guard bounds.width > 0 && bounds.height > 0 else { return }
    // A camera sheet may change width during presentation or rotation.
    // Lay out at the selected position, never spring from a stale width.
    if !hasLayout || previousSize != bounds.size {
      animator?.stopAnimation(true)
      animator = nil
      hasLayout = true
      previousSize = bounds.size
      UIView.performWithoutAnimation { self.fill.frame = self.targetFrame() }
    }
  }

  func setSelectedIndex(_ value: Int) {
    let next = value == 1 ? 1 : 0
    guard next != selectedIndex else { return }
    selectedIndex = next
    guard hasLayout, bounds.width > 0 else { return }

    // Starting from the presentation position makes a rapidly reversed
    // selection continuous instead of jumping to its previous target.
    let visibleFrame = fill.layer.presentation()?.frame
    animator?.stopAnimation(true)
    animator = nil
    if let visibleFrame {
      UIView.performWithoutAnimation { self.fill.frame = visibleFrame }
    }

    let destination = targetFrame()
    if UIAccessibility.isReduceMotionEnabled {
      UIView.performWithoutAnimation { self.fill.frame = destination }
      return
    }

    // Real UIKit spring timing, driven on the main/UI thread.
    // The parent native GlassView still owns the material and radius.
    let spring = UISpringTimingParameters(
      dampingRatio: 0.84,
      initialVelocity: CGVector(dx: 0, dy: 0)
    )
    let nextAnimator = UIViewPropertyAnimator(
      duration: 0.42,
      timingParameters: spring
    )
    nextAnimator.addAnimations { [weak self] in
      self?.fill.frame = destination
    }
    animator = nextAnimator
    nextAnimator.startAnimation()
  }

  deinit {
    animator?.stopAnimation(true)
  }
}
