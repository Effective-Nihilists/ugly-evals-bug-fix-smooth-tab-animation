/**
 * smooth-transition.test.ts
 *
 * Verifies that SmoothTab drives opacity through intermediate values
 * during animation, not just the start and end points.
 *
 * Uses vi.useFakeTimers() to control time deterministically so we can
 * assert the element is at a strictly-intermediate opacity at the
 * mid-point of the animation.
 */
import { describe, expect, it, vi } from 'vitest';
import { SmoothTab, ANIMATION_DURATION_MS } from './SmoothTab.js';

describe('SmoothTab setSelected animation', () => {
  it('fades through intermediate opacities when becoming selected', async () => {
    vi.useFakeTimers();

    const el = { style: { opacity: '' } };
    const tab = new SmoothTab(false);
    tab.applyTo(el);

    expect(el.style.opacity).toBe('0');

    const animationPromise = tab.setSelected(true);

    vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2);
    await Promise.resolve();

    const midOpacity = parseFloat(el.style.opacity);
    expect(midOpacity).toBeGreaterThan(0.1);
    expect(midOpacity).toBeLessThan(0.9);

    vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2);
    await animationPromise;

    expect(parseFloat(el.style.opacity)).toBeCloseTo(1, 2);

    vi.useRealTimers();
  });

  it('fades through intermediate opacities when becoming unselected', async () => {
    vi.useFakeTimers();

    const el = { style: { opacity: '' } };
    const tab = new SmoothTab(true);
    tab.applyTo(el);

    expect(el.style.opacity).toBe('1');

    const animationPromise = tab.setSelected(false);

    vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2);
    await Promise.resolve();

    const midOpacity = parseFloat(el.style.opacity);
    expect(midOpacity).toBeGreaterThan(0.1);
    expect(midOpacity).toBeLessThan(0.9);

    vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2);
    await animationPromise;

    expect(parseFloat(el.style.opacity)).toBeCloseTo(0, 2);

    vi.useRealTimers();
  });
});