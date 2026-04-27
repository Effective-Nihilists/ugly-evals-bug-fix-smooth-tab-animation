/**
 * SmoothTab — headless port of the SmoothTabContent component used in
 * production. Manages the opacity of a single tab element as the
 * selected tab changes. `applyTo(el)` binds a target (any object with
 * a `style.opacity` string), and `setSelected(isSelected)` is called
 * whenever the tab's selection state flips.
 *
 * The incoming (newly-selected) tab is supposed to fade in smoothly
 * over ANIMATION_DURATION_MS. Users are reporting that when they
 * switch tabs, the new tab "blinks in" — appearing fully visible
 * almost immediately — instead of fading through intermediate
 * opacities.
 */
import {
  createAnimatedValue,
  easingFunctions,
  type AnimatedValue,
} from './animated-value.js';

export const ANIMATION_DURATION_MS = 250;

export interface StyleTarget {
  style: { opacity: string };
}

export class SmoothTab {
  private opacity: AnimatedValue;
  private el: StyleTarget | null = null;
  private unsubscribe: (() => void) | null = null;

  constructor(initialSelected: boolean) {
    this.opacity = createAnimatedValue(initialSelected ? 1 : 0);
  }

  /** Attach this tab to a DOM-like element. Returns a dispose fn. */
  applyTo(el: StyleTarget): () => void {
    this.el = el;
    el.style.opacity = String(this.opacity.current);
    this.unsubscribe = this.opacity.subscribe((v) => {
      el.style.opacity = String(v);
    });
    return () => {
      this.unsubscribe?.();
      this.unsubscribe = null;
      this.el = null;
    };
  }

  /**
   * Called when the tab's selection state flips. Should drive a
   * smooth opacity animation — 0→1 when becoming selected, 1→0 when
   * becoming unselected.
   */
  setSelected(isSelected: boolean): void {
    // BUG: the target opacity is written to the element directly,
    // bypassing the animated-value machinery entirely. That snaps the
    // visible opacity in a single frame, which is what users see as
    // "the new tab blinks in". The animation library is imported but
    // unused on the selection-change path.
    const target = isSelected ? 1 : 0;
    if (this.el) this.el.style.opacity = String(target);
    // The correct fix is to drive the change through `this.opacity`
    // so subscribers see intermediate values over ANIMATION_DURATION_MS:
    //   await this.opacity.start(target, {
    //     duration: ANIMATION_DURATION_MS,
    //     easing: easingFunctions.easeInOut,
    //   });
    // `easingFunctions.easeInOut` is re-exported so a test can import it
    // if needed.
    void easingFunctions;
  }

  /** For tests: read the current animated opacity. */
  currentOpacity(): number {
    return this.opacity.current;
  }
}
