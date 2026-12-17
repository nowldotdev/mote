export type Effect = () => void;
export interface Signal<T> {
   (): T;
   (value: T): T;
}

const effectStack: Effect[] = [];


/**
 * Creates a reactive signal.
 *
 * @typeParam T - The value's type.
 * @param val - The initial value.
 * @returns A callable getter and setter.
 */
function signal<T>(val: T): Signal<T> {
   const subs = new Set<Effect>();

   return (...nv: [] | [T]): T => {
      if (nv.length) {
         const prev = val;
         val = nv[0];
         if (!Object.is(val, prev)) {
            subs.forEach((e) => {
               e();
            });
         }
      } else {
         const active = effectStack.at(-1);
         if (active) subs.add(active);
      }

      return val;
   };
}

export const $ = signal;

/**
 * Runs a callback immediately and whenever its tracked signals change.
 *
 * @param cb - The callback to execute.
 * @returns A function that stops future executions.
 */
export function effect(cb: Effect) {
   let cancel = false;

   const run: Effect = () => {
      if (cancel) return;

      effectStack.push(run);
      try {
         cb();
      } finally {
         effectStack.pop();
      }
   };

   run();

   return () => {
      cancel = true;
   };
}

/**
 * Reads a signal without tracking it as a dependency.
 *
 * @typeParam T - The signal's value type.
 * @param signal - The signal to read.
 * @returns The signal's current value.
 */
export function untrack<T>(signal: Signal<T>): T {
   effectStack.push(() => {});
   try {
      return signal();
   } finally {
      effectStack.pop();
   }
}
