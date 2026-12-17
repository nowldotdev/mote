# Mote

A tiny reactive DOM utility library for JavaScript and TypeScript.

**Under 1 KB minified.** Mote provides signals, effects, and lightweight DOM utilities without the overhead of a full framework.

## Installation

```bash
npm install @nowl/mote
```

## Examples

### Basic signals
```ts
import { $, effect } from "@nowl/mote";

const count = $(0);

effect(() => {
  console.log("Count:", count.val); // logs: Count: 0
});

count.val = 1; // logs: Count: 1
count.val = 2; // logs: Count: 2
```

### `switcher` - Tab utility
```ts
import { queryAll, switcher } from "@nowl/mote";

const [main, settings] = queryAll<HTMLElement, "expect">(
  "#main",
  "#settings"
);

const page = switcher({
  main,
  settings,
}, "main");

page.val = "settings"; // switches to settings
page.val = "main";     // switches back to main
```