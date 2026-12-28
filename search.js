import { runExample } from "./client.js";

await runExample(async (client) => {
  const { results } = await client.search({ query: "How do solar eclipses happen?" });
  return results.map(({ title, url, highlights }) => ({ title, url, highlights }));
});
