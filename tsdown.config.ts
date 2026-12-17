import { defineConfig } from "tsdown";

export default defineConfig({
   entry: ["src/index.ts"],
   format: ["esm"],
   target: "baseline-widely-available",
   platform: "browser",
   dts: true,
   minify: true,
   clean: true,
});
