# Native iOS Release Gate — Speech cleanup lint correction (27 October 2026)

Parent: `140e817cb6b3b873dcab1b67c2371950b8b016d7`.

The Git-linked Vercel deployments for Phases 3, 4 and the initial Phase 5 delivery reported **ERROR** despite passing TypeScript. Actual build logs identified **one ESLint warning at `src/ui/NativeSpeech.ios.ts:24`**, promoted to a build failure by the repository's `--max-warnings 0` policy. No need to change product code, web/PWA/Android interactions, dependencies or build configuration.

**Cause:** `useEffect` cleanup directly reads and increments `requestGeneration.current`. The react-hooks/exhaustive-deps rule flags this read of a ref in cleanup, which may differ from the value at effect setup.

**Correction:** Reuse one stable `invalidatePending` callback from both effect unmount cleanup and the existing Stop action. It still increments the current generation on each cancellation and prevents a stale asynchronous permission result from starting recognition. The callback is explicitly declared as an effect dependency. The iOS-only speech hook remains the sole owner; permissions, result callbacks, native abort and non-iOS adapter remain intact. The Phase 3 source contract now checks this arrangement.

**Evidence before corrective publication:** Vercel build logs show TypeScript completed, followed by the exact ESLint warning, then exit 1. This is a known mandatory release failure, not merely missing device evidence.

**Next validation:** Check the exact new GitHub head and corresponding **new Git-linked Vercel build**, requiring `READY` after actual TypeScript, ESLint and web export. Continue to classify `npm run test:app`, native build, physical iPhone, glass visuals and user approval as **NOT TESTED** until genuinely run. No GitHub Actions or other billable runner is authorized.
