import { runExample } from "./client.js";

await runExample(async (client) => {
  const { id, text, url } = await client.xPostById({ id: "2136484613333627248" });
  return { id, text, url };
});
