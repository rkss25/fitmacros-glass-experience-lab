# Current System Blue Accent Policy — 1 November 2026

Status: SOURCE IMPLEMENTED; device, cross-platform rendered and user acceptance remain pending. This document supersedes older accent-green and neutral-date directions only; it does not rescind other approved layout/interaction designs.

## Canonical palette
- Accent is Apple-style system blue: light `#007AFF`, dark `#0A84FF`. Always consume `colors.accent` from `src/ui/tokens.ts` for app-wide accent text and action labels, along with the corresponding `accentPressed` state. Do not scatter hard-coded blue hex values through UI screens.
- The native iOS system-selected tab glyph and label take `NativeTabs.tintColor={colors.accent}`, leaving native system Liquid Glass optics, selector and movement untouched. Exactly five slots remain Logs, Insights, Plus, Library, More. The Plus invokes logging via the existing focus-gated route; it has **no** permanent blue button surface, fill or changed destination. Unselected tabs use system neutral styling.
- Web, installed PWA and Android use the existing single five-item capsule and neutral silver glass sliding selection surface. Only the **selected destination icon and label** turn blue. The center Plus is neutral.
- Logs date selection uses the existing moving indicator geometry and native `GlassSurface variant="solidAccent"` with blue system tint, with white selected date text. On platforms without native Liquid Glass, the same role has a solid blue fallback. Today highlighting outside selection follows the accent token. Date swipe/spring/selection logic is unchanged.
- Shared FixedModal floating Check stays a 44pt `GlassControl variant="solidAccent"`, white glyph on blue-tinted Liquid Glass (or solid blue fallback). X, Erase and Share stay neutral, untouched in dimensions and callbacks.
- The app accent **does not** override calories, protein, carbohydrates, fat, water, meal-category, destructive, chart series, or other semantic content palettes. Neutral glass selections for period controls and other navigation remain neutral unless separately approved. No app behavior, persistence, nutrition, charts or camera changes are authorized by this color update.

## QA gates
- Source contracts: verify theme light/dark accent, native selected-tab system tint, inactive/Plus neutrality, web/PWA/Android active icon and label, blue-tinted date with white text, unchanged date gesture animation, blue Check with 44pt geometry, and semantic nutrient/meal preservation.
- Execute typecheck, lint, source tests, web export, then browser tests when available. The existing Vercel production deployment is monitored independently.
- Device QA remains separate: iOS 27 on physical iPhone, system-tab highlight and spring/Plus flow, date tint/legibility and transition, modal Check behavior in light/dark and Reduce Transparency; web/PWA/Android responsive parity, accessibility contrast and no touched-scope console/accessibility warnings.
- Neither source assertions nor Vercel READY imply native/device/user signoff.
