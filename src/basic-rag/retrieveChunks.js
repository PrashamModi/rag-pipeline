import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

const qdrantClient = new QdrantClient({
  url: process.env.ENDPOINT_CLUSTER,
  apiKey: process.env.API_KEY,
});

export async function retrieveChunks(embedding) {
  const results = await qdrantClient.query("people", {
    query: embedding,
    with_payload: true,
    limit: 3,
    score_threshold: 0.5,
  });
  return results.points;
}
