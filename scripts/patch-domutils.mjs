import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

// domutils 4 removed the deprecated domhandler helpers that older CJS consumers
// (css-select, cheerio-select) still read from it. Restore them after install.
const require = createRequire(import.meta.url);
const entry = require.resolve("domutils");
const source = await readFile(entry, "utf8");
const marker = "/* domutils-v4-compat */";

if (!source.includes(marker)) {
  const installed = await import(pathToFileURL(entry).href);
  const helpers = [
    ["isTag", `(node) => node.type === "tag" || node.type === "script" || node.type === "style"`],
    ["isCDATA", `(node) => node.type === "cdata"`],
    ["isText", `(node) => node.type === "text"`],
    ["isComment", `(node) => node.type === "comment"`],
    ["isDocument", `(node) => node.type === "root"`],
    ["hasChildren", `(node) => Object.prototype.hasOwnProperty.call(node, "children")`],
  ].filter(([name]) => typeof installed[name] !== "function");

  if (helpers.length > 0) {
    const compat =
      `\n${marker}\n` +
      helpers
        .map(([name, fn]) => `export const ${name} = ${fn};\n`)
        .join("");
    await writeFile(entry, source + compat);
  }
}
