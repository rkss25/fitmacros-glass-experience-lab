# Settings, Appearance and Notifications — 2026-10-24

Implementation scope: Glass Experience Lab only. User review and acceptance remain pending.

- More (gear icon) is a FixedModal. Every destination is a full-screen route with the shared Back arrow returning to the More FixedModal. X on More returns to the originating primary screen.
- Profile is real: editable Name, Date of Birth, BMR Calculation Sex, Current Weight, Height, Activity. Existing demo Profile validation and updateProfile remain authoritative; saving recalculates active targets.
- Goals is real: Goal, Target Weight, Weekly Pace, Activity and four editable daily targets; a separate recommended-target action uses the existing estimator. Save is one local demo-state update, preserves earlier effective-date history and never rewrites Food Logs.
- Appearance is real and saved independently in AsyncStorage: Light, Dark, System. The selected preference updates the app-wide palette, main screens, modal materials, shared controls and status bar, retaining established light presentation and semantic nutrient colors.
- Notifications is a FixedModal with 3 illustrative session-only items, X, Eraser and an All Caught Up empty state; clear is not stored or applied to accounts.
- Pages, Resources and About may remain honest full-screen placeholders; legacy Demo Tools stays functional under More.
- Header action pill uses the approved shallow bottom-navigation whole-pill growth and action shine. Do not change the working bottom-navigation motion.
- Copy/Move date and meal selections use exactly the shared flat neutral selection fill; selected meal check is accent. Label Title Case for headings and controls. Insights Selected has a dedicated date and value row with actual goal and contextual units.

Engineering evidence at source checkpoint: TypeScript PASS; ESLint PASS; app tests 76/76 PASS; USDA & agent mirror checks PASS; Expo web export PASS; focused mobile-browser interaction flow PASS for More, Dark, Back, Profile Save, Goals Save, Notification Eraser.
Native iOS/Android and cross-device pixel acceptance remain deferred. Do not label those as passed. Do not modify fitmacros-prod, Firebase or billing.
