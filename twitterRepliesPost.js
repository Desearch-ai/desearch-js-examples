import { runExample } from "./client.js";

await runExample(async (client) => {
  const replies = await client.xPostReplies({ post_id: "2136484613333627248", count: 5 });
  return replies.map(({ id, text, url }) => ({ id, text, url }));
});
