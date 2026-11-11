# Glass Lab - current durable decisions

**Latest decision 11 Nov 2026:** [native-first shared premium experience](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md). Keep the [implementation preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md) authoritative for existing source, not as a justification to enforce superseded visual contracts.

1. **One product:** same functional structure, app identity, layout hierarchy, roles, colors, typography, ordinary screen/data transitions and polished everyday tap feedback across iOS/web/PWA/Android.
2. **Native iOS:** real Apple-backed UI and system-owned Liquid Glass where appropriate. Default system menu/list/sheet/picker/button feedback and transitions before custom implementations.
3. **Fallback:** equally polished and branded, not a crude prototype. **No imitation Liquid Glass**/bloom/halo/refraction or native glass-specific physics. Preserve good shared non-glass animation and interactions.
4. **Separate component roles:** floating/contextual menu is not a settings/library page list; even when both contain actions their presentation is distinct.
5. **No premature UI lock-in:** remove fallback visual-contract tests that encode experimental mechanics. No new permanent style/regex tests on every exploratory iteration; retain actual domain/business/persistence/security/functional verification and engineering builds.
6. **Preserve legitimate features:** five native tabs Logs/Insights/+/Outlook/Library; native calendar/Toggle menus, Copy/Move/Copy Day semantics and safe-area/task behavior, current fitmacros blue #007AFF/#0A84FF, neutrals and nutrient colors. **No fixed 90%/95% height requirement** for task modals.
7. **Evidence:** source, executed tests, Vercel, native build, physical device, Android/PWA and user visual acceptance all separate. A build is not UI approval.
8. **Release:** Workflow A is default GitHub direct one guarded main update; Workflow B only by explicit user selection; never change production or launch hosted CI.

**Superseded historical directions:** November 6/7 *fallback* whole-capsule 1.13x bloom, 190ms command dwell and universal grouped menu-row geometry were once accepted but explicitly no longer required on November 11. Do not restore or preserve those implementations merely because a test currently expects them. Historical contents are recoverable in Git. Keep protected functional decisions and consult the current user before treating a proposed visual change as approved.
