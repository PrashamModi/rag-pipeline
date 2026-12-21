import { QdrantClient } from "@qdrant/js-client-rest";
import {randomUUID} from "node:crypto";
import "dotenv/config";

const qdrantClient = new QdrantClient({
  url: process.env.ENDPOINT_CLUSTER,
  apiKey: process.env.API_KEY,
});

const { exists } = await qdrantClient.collectionExists("people");
if (!exists) {
  await qdrantClient.createCollection("people", {
    vectors: { size: 1536, distance: "Cosine" },
  });
}

export async function storeEmbeddings(filePath, chunks, embeddings) {
  const points = chunks.map((chunk, index) => ({
    id: randomUUID(),
    vector: embeddings[index],
    payload: { text: chunk, filePath: filePath, paragraphIndex: index + 1 },
  }));

  await qdrantClient.upsert("people", { points });
}
