# iOS Release bundle blocker — NativeFixedModal TSX syntax recovery (20 November 2026)

**Verified baseline:** `31427af7325126017787e513795f8c933c78d651` on GitHub `main`.  
**Reported failure:** `bash ~/install-fitmacros.sh` → `3/5 Building Release` → Xcode exit 65, Metro `SyntaxError` `src/ui/ModalPresentation.tsx:431:49` at a JSX comment's closing `*/}`. Real user Mac build evidence, not a hypothetical source warning.

## Root cause and evidence

The actual parser error was misleading because the JSX comment at lines 428–431 was **well formed in isolation**. Earlier in the same file, the comment introducing the native FixedModal was accidentally truncated to:
`* Neither PanResponder nor guessed ifunction NativeFixedModal(...`
The `*/` that should precede the function was missing, so the function signature and part of its code were interpreted as comment/invalid JSX instead of a top-level declaration. Immediately after the function's correct `</RNHostView></Group></BottomSheet></Host>;` return and closing `}`, an **orphaned second closing fragment** starting with `w>` and repeated `</Group></BottomSheet></Host>;` remained. This was already present at `9a6e6e3d0d79269f2cf6362df1b5819c910a3cdd`, not introduced by the menu-row unification at `31427af`.

The earlier real source checkpoint `0672b6f420734235900a7c008e9f7da84b5a38f7` contains the exact intended leading description and proper declaration:
`* Neither PanResponder nor guessed iPhone corner radii drive this presenter.`
`*/`
`function NativeFixedModal(...)`

## Corrective scope

1. **`src/ui/ModalPresentation.tsx`** restores that exact original comment line, its closing delimiter and the top-level function declaration; removes the standalone malformed duplicate tail only. Preserve all newer SwiftUI BottomSheet, fixed header height, single `EdgeBlur`, `glassHeight={headerHeight}`, X/Check center spacing, optical fade, native dismissal and inner ScrollView. No changes to the valid JSX comment at the Metro error line.
2. **`scripts/verify-ios-only-source.mjs`** now scans `app`, `src` and `modules` for actual TS/TSX parse diagnostics using the repository's existing TypeScript devDependency. The source doctor fails with the real path, line and column before its string-based ownership checks report PASS. This detects malformed comments/JSX and orphaned tokens; it is **not** a substitute for typechecking, bundling or native compilation.
3. **`tests/app/nativeFixedModalParseRegression.test.ts`** uses the TypeScript parser against the actual file; checks the one native function boundary, one native BottomSheet close, no orphaned tail, unchanged glass header; verifies that a deliberately unterminated comment does produce diagnostics.

No changes to grouped menu geometry, tab visibility, Quick Search, safe-area handling, keyboard, calendar, data, navigation, native assets, dependencies or installer scripts.

## Local branch safety

The user's installer reported a local `main` divergence (2 local commits vs 1 remote commit) and created `refs/fitmacros-installer-backups/20261120-223921-7762` before synchronizing. This divergence was **not** the Metro syntax error, and the remote source fix does not rewrite or delete the preserved local backup. Do not manually `git pull`, `git reset --hard` or force-push to address the syntax error. The existing installer sync process should reconcile to the new GitHub `main` while retaining its backup safeguards.

## Validation classification

- **Verified evidence:** user-provided real Release build failure at the original SHA; exact source-level grammar corruption and earlier source checkpoint identified.
- **Source candidate:** repaired single-file TSX grammar and new parser-based future gate; source invariant checks and detached commit comparison as executed in this session.
- **Not executed here:** actual TypeScript parser over the complete repository, `npm run ios:doctor`, `npm run typecheck`, `npm run lint`, `npm run test:app`, Metro Release bundle, Xcode Release archive/build, iPhone installation, visual and accessibility QA. Do not mark these PASS from a GitHub commit.

**Mac verification:** After the new main is published, rerun `bash ~/install-fitmacros.sh` (the installed sync script preserves local backups). Optional preflight in its synced checkout: `npm run ios:doctor`, `npm run typecheck`, `npm run test:app`. If a distinct later failure appears, use the first new error from that build log; do not assume Xcode exit 65 itself identifies the root cause.
