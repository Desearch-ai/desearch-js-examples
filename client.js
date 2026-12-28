import Desearch from "desearch-js";

export async function runExample(example) {
  const apiKey = process.env.DESEARCH_API_KEY?.trim();
  if (!apiKey) {
    console.error("Set DESEARCH_API_KEY before running this example.");
    process.exitCode = 1;
    return;
  }

  try {
    const result = await example(new Desearch(apiKey));
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    // SDK errors may contain the full response body. Only show the status.
    const status = error.message?.match(/^HTTP \d{3}\b/)?.[0];
    console.error(status ? `Desearch request failed (${status}).` : "Desearch request failed.");
    process.exitCode = 1;
  }
}
