> **SUPERSEDED IN PART — 07 DEC 2026:** The user subsequently approved the native Search-role Plus trial with the same four content destinations and prevented selection. The earlier neutral/prominent-only instruction is historical. See [latest decision and open gates](IOS_SEARCH_ROLE_PLUS_SERVING_GLYPH_2026_12_07.md).

# 7 December 2026 — Restore native prominent Plus

User-approved order: **Logs | Insights | Library | Outlook** plus one separate trailing neutral Plus. Base: `9a8b96592a2dc5e75aedae54bf46317c9572f344`. The user explicitly approved the proposed restoration and moved Outlook after Library. Restore the native system prominent presentation, not the older full-page logging route or custom detached overlay.

## Ownership and implementation

The sole application source edit is `app/(main)/_layout.ios.tsx`. The four existing destination blocks, icons, theme accent, native selector and page routes are preserved byte-for-byte; only their order changes. The trailing Log trigger adds the Expo Router `prominent` prop and retains `disabled`, the existing SF Plus icon and `tabPress:()=>logging.open()`. The installed SDK 58.0.28 source was reviewed for both native prominent forwarding and prevented-selection events. iOS 27+ supports the prominent surface; combined native presentation and action behavior require device verification. No fallback overlay, new dependency, router redirect, selection restoration, or manual tab hiding is introduced.

The shared LoggingProvider, native FixedModal, floating dialogs, Outlook SimulatorPanel, Insights, catalog, diary, and legacy links remain unchanged. The navigation validators and affected source-contract tests now enforce four destinations plus the prominent action instead of the merged center slot. Historical decisions to merge Plus, remove Outlook, or use the Search role are superseded only for navigation.

## Validation

Eight focused source assertions executed against the exact candidate layout blob and pinned base: exact order, byte-identical destination blocks, Plus-only prop addition, one prominent trigger, same native navigator, same direct open callback, no competing renderer/Search role/router redirect, and unchanged imports/theme accent. All eight passed. Full repository tests, typecheck, lint, Xcode build and physical iPhone verification are NOT RUN in this connector-only session. No native visual or accessibility acceptance claimed.

Device acceptance: verify native separated neutral Plus with four labels and no overlap; switch between all four destinations; tap Plus from each, check the selector stays in place and existing Log Food fixed modal opens; cancel, repeat, save, and test Add Food; verify Outlook configuration/projection, light/dark, VoiceOver and rapid taps. Existing native highlight-motion issue remains open until confirmed on-device. The prior floating-modal refinement is protected. Workflow A: guarded single non-force publication from the pinned base.
