import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["./src/index.ts"],
  outDir: "dist",
  format: ["esm", "cjs"],
  platform: "node",
  target: "es2020",
  fixedExtension: false,
  dts: { sourcemap: false },
  minify: true,
  clean: true,
  treeshake: true
});
