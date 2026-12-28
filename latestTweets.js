import { runExample } from "./client.js";

await runExample(async (client) => {
  const { tweets } = await client.xUserPosts({ username: "NASA" });
  return tweets.map(({ id, text, url }) => ({ id, text, url }));
});
