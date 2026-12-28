import { runExample } from "./client.js";

await runExample(async (client) => {
  const posts = await client.xPostsByUser({ user: "NASA", count: 5 });
  return posts.map(({ id, text, url }) => ({ id, text, url }));
});
