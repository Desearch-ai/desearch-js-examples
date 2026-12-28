import { runExample } from "./client.js";

await runExample(async (client) => {
  const { results } = await client.search({
    query: "solar eclipse viewing",
    highlights: false,
  });
  return results.map((page) => page.url);
});
