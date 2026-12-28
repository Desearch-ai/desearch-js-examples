import { runExample } from "./client.js";

await runExample(async (client) => {
  const posts = await client.xSearch({ query: "astronomy", sort: "Latest", count: 5 });
  return posts.map((post) => post.url).filter(Boolean);
});
