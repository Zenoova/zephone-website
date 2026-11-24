// Webpack loader for the build on a host that cannot run the native SWC of Next (see next.config.ts).
//
// With Cache Components, SWC adds a helper that tracks the `import()` calls of the server code. The native SWC adds it to a CommonJS file
// as a `require`, but the WebAssembly one writes it as an `import` statement, which turns the CommonJS file (the `next/og` of Next, for one)
// into a file that mixes `import` and `exports`: webpack then takes it for an ES module without exports and stops with "Cannot get final
// name for export". This loader runs after SWC and writes that one line the way the native SWC does, on the files that are CommonJS only.
// It does nothing when the line is not there, so it is harmless where the native SWC runs, or once Next fixes its WebAssembly build.

const TRACKING_IMPORT = /^import \{ trackDynamicImport as \$\$trackDynamicImport__ \} from "private-next-rsc-track-dynamic-import";$/m;
const COMMONJS = /\bmodule\.exports\b|\bexports\.\w+\s*=|Object\.defineProperty\(exports,/;

module.exports = function wasmSwcRequireLoader(source, map, meta) {
  if (typeof source === "string" && TRACKING_IMPORT.test(source) && COMMONJS.test(source)) {
    // A function, not a string, so that the `$` of the helper name is not read as a replacement pattern.
    source = source.replace(TRACKING_IMPORT, () => 'const { trackDynamicImport: $$trackDynamicImport__ } = require("private-next-rsc-track-dynamic-import");');
  }
  this.callback(null, source, map, meta);
};
