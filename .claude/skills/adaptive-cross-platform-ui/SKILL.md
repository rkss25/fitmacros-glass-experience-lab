---
name: adaptive-cross-platform-ui
description: "Use for any destination on desktop, mobile browser, PWA, iOS or Android."
---
# adaptive-cross-platform-ui

## Trigger
Use for any destination on desktop, mobile browser, PWA, iOS or Android.

## Prerequisites
Read flow contract and screen dimensions/input modes, then list task/data/action parity.

## Procedure
1. Map desktop columns/navigation, compact mobile thumb reach, installed PWA safe area, native keyboard/back stacks.
2. Share data and action ownership; permit appropriate placement/gestures by platform, not identical pixels.
3. Verify desktop+mobile Playwright routes and screenshots; inspect native when runtime exists.
4. Record differences and ensure there is no hidden action, horizontal overflow or clipped sheet.

## Output
Platform layout map and tested viewport/device matrix.

## Acceptance
Every destination/action reachable by touch, keyboard, pointer and native conventions.

## Recovery
Fix smallest incorrect layout/gesture and rerun both viewport smoke tests.

## Anti-pattern
Do not solve responsiveness only with CSS scale or force one navigation pattern everywhere.

## Example
Food log actions remain available as desktop toolbar or thumb-reachable mobile affordance.
