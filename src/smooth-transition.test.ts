import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ANIMATION_DURATION_MS, SmoothTab } from './SmoothTab.js';

describe('SmoothTab smooth transition', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('animates opacity through intermediate values, not a single jump', async () => {
    const el = { style: { opacity: '' } };
    const tab = new SmoothTab(false);
    tab.applyTo(el);

    tab.setSelected(true);

    vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2);
    const mid = parseFloat(el.style.opacity);
    expect(mid).toBeGreaterThan(0.1);
    expect(mid).toBeLessThan(0.9);

    vi.advanceTimersByTime(ANIMATION_DURATION_MS);
    expect(parseFloat(el.style.opacity)).toBe(1);
  });
});
