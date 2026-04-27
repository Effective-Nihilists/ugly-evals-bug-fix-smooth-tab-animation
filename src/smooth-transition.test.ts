import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ANIMATION_DURATION_MS, SmoothTab } from './SmoothTab.js';

describe('SmoothTab smooth transition', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('fades in through intermediate opacities rather than snapping', () => {
    const el = { style: { opacity: '' } };
    const tab = new SmoothTab(false);
    tab.applyTo(el);

    expect(el.style.opacity).toBe('0');

    tab.setSelected(true);

    // Mid-animation: opacity must be strictly between 0 and 1
    vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2);
    const midOpacity = parseFloat(el.style.opacity);
    expect(midOpacity).toBeGreaterThan(0.1);
    expect(midOpacity).toBeLessThan(0.9);

    // After animation completes: opacity must reach 1
    vi.advanceTimersByTime(ANIMATION_DURATION_MS + 32);
    expect(parseFloat(el.style.opacity)).toBe(1);
  });
});
