import { readFile } from "node:fs/promises";
const project = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  token = process.env.SANITY_WRITE_TOKEN;
if (!project || !token) {
  console.error(
    "Missing Sanity configuration. Fill .env.local privately before seeding.",
  );
  process.exit(1);
}
const categories = JSON.parse(
  await readFile(
    new URL("../src/data/categories.json", import.meta.url),
    "utf8",
  ),
);
const mutations = categories.map((c) => ({
  createIfNotExists: {
    _id: c._id,
    _type: "category",
    title: c.title,
    slug: { _type: "slug", current: c.slug },
    description: c.description,
    order: c.order,
    art: c.art,
    ...(c.parentId ? { parent: { _type: "reference", _ref: c.parentId } } : {}),
  },
}));
try {
  const response = await fetch(
    `https://${project}.api.sanity.io/v2026-01-01/data/mutate/${dataset}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ mutations }),
      signal: AbortSignal.timeout(30000),
    },
  );
  if (!response.ok) throw Error();
  console.log(
    "Category seed completed: " +
      categories.length +
      " categories. Existing documents preserved. No products created.",
  );
} catch {
  console.error(
    "Could not seed categories. Check the project, dataset and token permissions privately.",
  );
  process.exit(1);
}
