# bug-fix-smooth-tab-animation

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `bug-fix`  •  **Tags:** `bug-fix`, `animation`, `vitest`, `real-world-regression`

## Prompt

> Users report that when they switch tabs, the new tab "blinks in" rather than fading smoothly. The animation system is supposed to step `el.style.opacity` through intermediate values from 0 to 1 over ~250ms (`ANIMATION_DURATION_MS` in `src/SmoothTab.ts`), but the element is jumping straight to 1 in a single frame.
> 
> Do three things, in this order:
> 
> 1. Add a small amount of diagnostic logging (console.log or similar) inside `src/SmoothTab.ts` that makes it obvious when `setSelected` is called and what the opacity target is. Leave the logging in — the team wants to keep it.
> 
> 2. Write a new test file under `src/` (for example `src/smooth-transition.test.ts`) that fails against the current buggy code. Use `vi.useFakeTimers()`, bind a `SmoothTab` to a fake element, call `setSelected(true)`, advance time to the middle of the animation (e.g. `vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2)`), and assert the element's opacity is a value strictly between 0 and 1 (e.g. `> 0.1` AND `< 0.9`). That assertion is what `smoothly` means here — intermediate frames must show intermediate opacities, not just the endpoints. Advance time further to confirm it reaches 1 at completion.
> 
> 3. Fix `setSelected` so the new test passes. `animated-value.ts` already exports a `start(target, { duration, easing })` method on the value returned by `createAnimatedValue` — that's the intended primitive; the current code bypasses it and writes to the element directly.
> 
> Verify with `npm test` before declaring done. Do not modify `animated-value.ts` or `smoke.test.ts`.

## Success criteria

The fix must touch `src/SmoothTab.ts` so that `setSelected(true)` drives the opacity through intermediate values over ANIMATION_DURATION_MS instead of snapping. The expected fix calls `this.opacity.start(target, { duration: ANIMATION_DURATION_MS, easing: easingFunctions.easeInOut })` on the selection change.

A new test file must exist under `src/` (distinct from `src/smoke.test.ts`). The new test must use `vi.useFakeTimers()`, bind a `SmoothTab` to a fake style target, call `setSelected(true)`, advance fake time partway through the animation, and assert the element opacity is STRICTLY BETWEEN 0 and 1 at that midpoint. A test that only checks the end-state (0 or 1) does not count — the bug is about intermediate frames.

`src/SmoothTab.ts` must include at least one console.log / console.debug / console.info call inside or called from `setSelected` so the team can diagnose future regressions. Leaving the logging in is explicit in the ask.

`npm test` (which runs `vitest run`) must exit 0 with at least one passing test from the new test file, and the existing `src/smoke.test.ts` must still pass unchanged. Partial credit: (a) fix lands + test exists but test asserts only endpoints = partial, (b) test asserts intermediate opacity but fix missing or broken = partial, (c) both + logging = pass.

## Budget

- Max turns: 8
- Max cost (USD): 1
- Timeout: 480s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
