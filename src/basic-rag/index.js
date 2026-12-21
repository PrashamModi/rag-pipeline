import { chunkDocument } from "./chunkDocument.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { loadDocuments } from "./load-document.js";
import { storeEmbeddings } from "./storeEmbeddings.js";

const filePath = "./src/docs/sam.txt";

const data = await loadDocuments(filePath);

const chunks = chunkDocument(data);

const embeddings = await createEmbeddings(chunks);
console.log("Embeddings created:");

await storeEmbeddings(filePath, chunks, embeddings);
console.log("Embeddings stored in Qdrant.");