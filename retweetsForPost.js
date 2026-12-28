import { runExample } from "./client.js";

await runExample(async (client) => {
  const { users } = await client.xPostRetweeters({ id: "2136484613333627248" });
  return users.map((user) => user.username);
});
