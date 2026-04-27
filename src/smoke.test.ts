/**
 * Smoke test — confirms the fixture wires up. Demonstrates the
 * API shape but does NOT yet verify the animation is smooth; that
 * test is what the bug-fix task is asking for.
 */
import { describe, expect, it } from 'vitest';
import { SmoothTab } from './SmoothTab.js';

describe('SmoothTab smoke', () => {
  it('binds to an element and reflects initial opacity', () => {
    const el = { style: { opacity: '' } };
    const tab = new SmoothTab(false);
    const dispose = tab.applyTo(el);
    expect(el.style.opacity).toBe('0');
    dispose();
  });

  it('can be constructed as initially selected', () => {
    const el = { style: { opacity: '' } };
    const tab = new SmoothTab(true);
    const dispose = tab.applyTo(el);
    expect(el.style.opacity).toBe('1');
    dispose();
  });
});
