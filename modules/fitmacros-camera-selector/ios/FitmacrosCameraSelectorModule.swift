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
    fill.layer.cornerCurve = .continuous
    fill.layer.masksToBounds = true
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
    if !hasLayout {
      hasLayout = true
      previousSize = bounds.size
      UIView.performWithoutAnimation {
        self.fill.frame = self.targetFrame()
        self.fill.layer.cornerRadius = self.fill.bounds.height / 2
      }
      return
    }
    guard previousSize != bounds.size else { return }
    // Native layout changes preserve visible progress rather than teleporting.
    let visibleFrame = fill.layer.presentation()?.frame ?? fill.frame
    let progress = previousSize.width > 0
      ? max(0, min(1, visibleFrame.minX / (previousSize.width / 2)))
      : CGFloat(selectedIndex)
    animator?.stopAnimation(true)
    animator = nil
    previousSize = bounds.size
    UIView.performWithoutAnimation {
      let half = self.bounds.width / 2
      self.fill.frame = CGRect(x: progress * half, y: 0,
                               width: half, height: self.bounds.height)
      self.fill.layer.cornerRadius = self.fill.bounds.height / 2
    }
    if abs(progress - CGFloat(selectedIndex)) > 0.001 {
      animateToSelected()
    }
  }

  private func animateToSelected() {
    let destination = targetFrame()
    if UIAccessibility.isReduceMotionEnabled {
      UIView.performWithoutAnimation { self.fill.frame = destination }
      return
    }
    let spring = UISpringTimingParameters(
      dampingRatio: 0.92,
      initialVelocity: CGVector(dx: 0, dy: 0)
    )
    let nextAnimator = UIViewPropertyAnimator(
      duration: 0.36,
      timingParameters: spring
    )
    nextAnimator.addAnimations { [weak self] in
      self?.fill.frame = destination
    }
    animator = nextAnimator
    nextAnimator.startAnimation()
  }

  func setSelectedIndex(_ value: Int) {
    let next = value == 1 ? 1 : 0
    guard next != selectedIndex else { return }
    selectedIndex = next
    guard hasLayout, bounds.width > 0 else { return }
    let visibleFrame = fill.layer.presentation()?.frame ?? fill.frame
    animator?.stopAnimation(true)
    animator = nil
    UIView.performWithoutAnimation { self.fill.frame = visibleFrame }
    animateToSelected()
  }

  deinit {
    animator?.stopAnimation(true)
  }
}
