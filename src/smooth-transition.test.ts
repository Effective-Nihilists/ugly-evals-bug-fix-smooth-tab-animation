import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { SmoothTab, ANIMATION_DURATION_MS } from './SmoothTab.js';

function makeEl() {
  return { style: { opacity: '0' } };
}

describe('SmoothTab smooth transition', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows intermediate opacity at the midpoint of the animation', () => {
    const tab = new SmoothTab(false);
    const el = makeEl();
    tab.applyTo(el);

    tab.setSelected(true);

    // At t=0 (first tick runs synchronously in start()), opacity should still be near 0
    expect(parseFloat(el.style.opacity)).toBeGreaterThanOrEqual(0);

    // Advance to the middle of the animation
    vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2);

    const midOpacity = parseFloat(el.style.opacity);
    expect(midOpacity).toBeGreaterThan(0.1);
    expect(midOpacity).toBeLessThan(0.9);
  });

  it('reaches opacity 1 after the animation completes', () => {
    const tab = new SmoothTab(false);
    const el = makeEl();
    tab.applyTo(el);

    tab.setSelected(true);

    vi.advanceTimersByTime(ANIMATION_DURATION_MS + 50);

    expect(parseFloat(el.style.opacity)).toBe(1);
  });
});
