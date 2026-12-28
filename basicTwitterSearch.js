import { runExample } from "./client.js";

await runExample(async (client) => {
  const posts = await client.xSearch({
    query: "space exploration",
    sort: "Top",
    lang: "en",
    count: 5,
  });
  return posts.map(({ id, text, url }) => ({ id, text, url }));
});
