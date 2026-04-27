/**
 * Minimal animated-value primitive — the same shape as
 * `useAnimatedValue` in the real ugly-app client, reduced to a plain
 * function so this fixture can run under vitest without React or a DOM.
 *
 * Call `start(target, { duration, easing })` to transition `.current`
 * from its current value to `target` over `duration` ms; each tick
 * notifies all subscribers. Use `vi.useFakeTimers()` to drive the
 * animation deterministically in tests.
 */

export type Easing = (t: number) => number;

export const easingFunctions = {
  linear: (t: number) => t,
  easeInOut: (t: number) =>
    t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
};

export interface AnimatedValue {
  readonly current: number;
  subscribe(fn: (value: number) => void): () => void;
  start(
    target: number,
    opts: {
      duration: number;
      easing?: Easing;
      onUpdate?: (value: number) => void;
      onRest?: () => void;
    },
  ): Promise<void>;
}

const FRAME_MS = 16;

export function createAnimatedValue(initial: number): AnimatedValue {
  let current = initial;
  const subscribers = new Set<(v: number) => void>();
  return {
    get current() {
      return current;
    },
    subscribe(fn) {
      subscribers.add(fn);
      return () => {
        subscribers.delete(fn);
      };
    },
    async start(target, opts) {
      const from = current;
      const startedAt = Date.now();
      return new Promise<void>((resolve) => {
        const tick = (): void => {
          const elapsed = Date.now() - startedAt;
          const t = Math.min(1, elapsed / opts.duration);
          const eased = (opts.easing ?? easingFunctions.linear)(t);
          current = from + (target - from) * eased;
          for (const sub of subscribers) sub(current);
          opts.onUpdate?.(current);
          if (t >= 1) {
            opts.onRest?.();
            resolve();
            return;
          }
          setTimeout(tick, FRAME_MS);
        };
        tick();
      });
    },
  };
}
