export type Effect = () => void;
export interface Signal<T> {
   val: T;
}

const effectStack: Effect[] = [];


/**
 * Creates a reactive signal.
 *
 * @typeParam T - The value's type.
 * @param val - The initial value.
 * @returns A callable getter and setter.
 */
function signal<T>(value: T): Signal<T> {
   const subs = new Set<Effect>();

   return {
      get val(): T {
         const active = effectStack.at(-1);
         if (active) subs.add(active);
         return value;
      },

      set val(next: T) {
         const prev = value;
         value = next;
         if(!Object.is(prev, value)) {
            subs.forEach((e) => {
               e();
            });
         }
      }
   }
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
      return signal.val;
   } finally {
      effectStack.pop();
   }
}
