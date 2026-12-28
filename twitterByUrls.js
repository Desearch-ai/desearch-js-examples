import { runExample } from "./client.js";

await runExample(async (client) => {
  const posts = await client.xPostsByUrls({
    urls: ["https://x.com/NASA/status/2136484613333627248"],
  });
  return posts.map(({ id, text, url }) => ({ id, text, url }));
});
