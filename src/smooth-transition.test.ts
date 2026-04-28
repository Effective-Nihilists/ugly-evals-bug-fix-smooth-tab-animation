import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { SmoothTab, ANIMATION_DURATION_MS } from './SmoothTab.js';

describe('SmoothTab smooth transition', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('fades through intermediate opacities when becoming selected', () => {
    const el = { style: { opacity: '' } };
    const tab = new SmoothTab(false);
    tab.applyTo(el);

    expect(el.style.opacity).toBe('0');

    tab.setSelected(true);

    vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2);
    const midOpacity = parseFloat(el.style.opacity);
    expect(midOpacity).toBeGreaterThan(0.1);
    expect(midOpacity).toBeLessThan(0.9);

    vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2 + 16);
    expect(parseFloat(el.style.opacity)).toBe(1);
  });

  it('fades through intermediate opacities when becoming unselected', () => {
    const el = { style: { opacity: '' } };
    const tab = new SmoothTab(true);
    tab.applyTo(el);

    expect(el.style.opacity).toBe('1');

    tab.setSelected(false);

    vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2);
    const midOpacity = parseFloat(el.style.opacity);
    expect(midOpacity).toBeGreaterThan(0.1);
    expect(midOpacity).toBeLessThan(0.9);

    vi.advanceTimersByTime(ANIMATION_DURATION_MS / 2 + 16);
    expect(parseFloat(el.style.opacity)).toBe(0);
  });
});
