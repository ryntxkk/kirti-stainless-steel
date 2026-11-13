import { stripTypeScriptTypes } from "node:module";
import { readFile, writeFile, mkdir, unlink } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { Schema } from "@sanity/schema";
import { validateSchema } from "@sanity/schema/_internal";
const source = await readFile("src/sanity/schemas.ts", "utf8");
const compiled = stripTypeScriptTypes(source)
  .replaceAll('"sanity"', JSON.stringify(import.meta.resolve("sanity")))
  .replaceAll(
    '"@/lib/social"',
    JSON.stringify(pathToFileURL(resolve("src/lib/social.ts")).href),
  );
const target = resolve("../../work/schema-validation.mjs");
await mkdir(resolve("../../work"), { recursive: true });
await writeFile(target, compiled);
try {
  const { schemaTypes } = await import(pathToFileURL(target).href);
  const schema = Schema.compile({ name: "kirti", types: schemaTypes });
  const results = validateSchema(schemaTypes).getTypes();
  let problems = [];
  function walk(v) {
    if (!v || typeof v !== "object") return;
    if (Array.isArray(v._problems)) problems.push(...v._problems);
    for (const [k, c] of Object.entries(v))
      if (k !== "_problems" && typeof c === "object") walk(c);
  }
  for (const r of results) walk(r);
  console.log(
    "Compiled models: " +
      schema
        .getLocalTypeNames()
        .filter((n) => schemaTypes.some((t) => t.name === n))
        .join(", "),
  );
  console.log("Schema problems: " + JSON.stringify(problems));
  if (problems.some((p) => p.severity === "error")) process.exitCode = 1;
} finally {
  await unlink(target);
}
