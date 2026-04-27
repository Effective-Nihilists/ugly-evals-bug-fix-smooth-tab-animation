/**
 * smooth-transition.test.ts
 *
 * Verifies that setSelected drives opacity through intermediate values
 * rather than snapping directly to the target. Uses vi.useFakeTimers()
 * to control the animation clock deterministically.
 */
import { describe, expect, it, beforeEach, afterEach, vi } from 'vitest';
import { SmoothTab, ANIMATION_DURATION_MS } from './SmoothTab.js';

describe('SmoothTab setSelected animation', () => {
  let tab: SmoothTab;
  let el: { style: { opacity: string } };

  beforeEach(() => {
    vi.useFakeTimers();
    el = { style: { opacity: '' } };
    tab = new SmoothTab(false);
    tab.applyTo(el);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('fades in through intermediate opacities when becoming selected', () => {
    // Start unselected (opacity = 0)
    expect(Number(el.style.opacity)).toBe(0);

    // Trigger selection — this should start an animation toward opacity 1
    tab.setSelected(true);

    // Advance to the MIDDLE of the animation
    vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2);

    // The opacity must be strictly between 0 and 1 — not snapped to either end
    const mid = Number(el.style.opacity);
    expect(mid).toBeGreaterThan(0.1);
    expect(mid).toBeLessThan(0.9);

    // Advance well past completion — 16 frames at 16ms each = 256ms total.
    // Advancing by ANIMATION_DURATION_MS (250ms) lands just before the
    // final tick in some rounding paths; 300ms guarantees it fires.
    vi.advanceTimersByTime(ANIMATION_DURATION_MS + 50);
    expect(Number(el.style.opacity)).toBeCloseTo(1, 3);
  });

  it('fades out through intermediate opacities when becoming unselected', () => {
    // Start selected (opacity = 0) and animate to 1, then verify completion
    tab.setSelected(true);
    vi.advanceTimersByTime(ANIMATION_DURATION_MS + 50);
    expect(Number(el.style.opacity)).toBeCloseTo(1, 3);

    // Trigger deselection — this should start an animation toward opacity 0
    tab.setSelected(false);

    // Advance to the middle of the animation
    vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2);

    const mid = Number(el.style.opacity);
    expect(mid).toBeGreaterThan(0.1);
    expect(mid).toBeLessThan(0.9);

    // Advance past completion (see comment above)
    vi.advanceTimersByTime(ANIMATION_DURATION_MS + 50);
    expect(Number(el.style.opacity)).toBeCloseTo(0, 3);
  });
});