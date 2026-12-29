import { createEmbeddings } from "./createEmbeddings.js";
import { retrieveChunks } from "./retrieveChunks.js";
import {buildContext} from "./buildContext.js";
import { generateResponse } from "./generateResponse.js";
import { retrieveBM25 } from "./retrieveBM25.js";

const query = "When and where Sam Altman was born ?";

const [embedding] = await createEmbeddings([query]);

// Retrieve the chunks via dense retrieval using the embedding vector
const retrieveTopKRelevantChunksVector = await retrieveChunks(embedding);

// Retrieve the chunks via sparse retrieval or keyword search (BM25)
const retrieveTopKRelevantChunksBM25 = await retrieveBM25(query);

// Merge and rank the chunks via rrf
const topKRelevantChunks = await rrf(retrieveTopKRelevantChunksVector, retrieveTopKRelevantChunksBM25);

const context = buildContext(topKRelevantChunks);

const response = await generateResponse(query, context);
console.log("RESPONSE: ", response);