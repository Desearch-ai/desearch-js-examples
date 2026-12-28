import { runExample } from "./client.js";

await runExample(async (client) => {
  const { results } = await client.search({
    query: "solar eclipse",
    include_domains: ["nasa.gov"],
  });
  return results.map(({ title, url }) => ({ title, url }));
});
