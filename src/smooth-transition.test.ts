import { describe, expect, it, vi } from 'vitest';
import { SmoothTab, ANIMATION_DURATION_MS } from './SmoothTab.js';

describe('SmoothTab smooth transition', () => {
  it('fades in through intermediate opacities and reaches 1 at completion', async () => {
    vi.useFakeTimers();

    const el = { style: { opacity: '' } };
    const tab = new SmoothTab(false);
    const dispose = tab.applyTo(el);

    expect(el.style.opacity).toBe('0');

    tab.setSelected(true);

    // Mid-animation opacity should be strictly between 0 and 1
    await vi.advanceTimersByTimeAsync(ANIMATION_DURATION_MS / 2);
    const midOpacity = parseFloat(el.style.opacity);
    expect(midOpacity).toBeGreaterThan(0.1);
    expect(midOpacity).toBeLessThan(0.9);

    // After full duration opacity should reach 1
    await vi.advanceTimersByTimeAsync(ANIMATION_DURATION_MS / 2 + 20);
    expect(el.style.opacity).toBe('1');

    dispose();
    vi.useRealTimers();
  });
});
