import { $, effect, type Signal } from "./signals";

/**
 * Binds a DOM property to a reactive value.
 *
 * @typeParam E - The element type.
 * @typeParam K - The property key.
 * @param el - The element to update.
 * @param prop - The property to bind.
 * @param value - A function returning the property's value.
 * @returns A function that stops the binding.
 */
export function bind<E extends Element, K extends keyof E>(
   el: E,
   prop: K,
   value: () => E[K],
) {
   return effect(() => {
      el[prop] = value();
   });
}

/**
 * Creates a reactive tab switcher.
 *
 * Each tab is shown when selected and hidden otherwise.
 *
 * @typeParam T - A map of tab names to HTML elements.
 * @param tabs - The elements associated with each tab name.
 * @param selected - The initially selected tab.
 * @returns A signal containing the currently selected tab.
 */
export function switcher<const T extends Record<string, HTMLElement>>(
   tabs: T,
   selected: keyof T,
): Signal<keyof T> {
   const signal = $(selected);

   effect(() => {
      const val = signal.val;
      for (const [name, el] of Object.entries(tabs)) {
         el.hidden = name !== val;
      }
   });

   return signal;
}

/**
 * Queries an element from the document.
 *
 * @typeParam T - The expected element type.
 * @typeParam N - Whether the result is nullable or expected to exist.
 * @param queryString - The CSS selector to query.
 * @returns The matching element, or null if not found.
 *
 * @remarks
 * The "expect" mode only affects TypeScript types.
 * It does not check whether the element exists at runtime.
 */
export function query<
   T extends Element = Element,
   N extends "expect" | "nullable" = "nullable",
>(queryString: string): N extends "expect" ? T : T | null {
   return document.querySelector<T>(queryString) as N extends "expect"
      ? T
      : T | null;
}

/**
 * Queries multiple elements from the document using individual selectors.
 *
 * @typeParam T - The expected element type.
 * @typeParam N - Whether results are nullable or expected to exist.
 * @param queryStrings - The CSS selectors to query.
 * @returns An array containing one result per selector, in the same order.
 *
 * @remarks
 * The "expect" mode only affects TypeScript types.
 * It does not check whether elements exist at runtime.
 */
export function queryAll<
   T extends Element = Element,
   N extends "expect" | "nullable" = "nullable",
>(...queryStrings: string[]): (N extends "expect" ? T : T | null)[] {
   return queryStrings.map((selector) => query<T, N>(selector));
}
