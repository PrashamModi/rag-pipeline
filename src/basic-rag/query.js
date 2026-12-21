import { createEmbeddings } from "./createEmbeddings.js";
import { retrieveChunks } from "./retrieveChunks.js";
import {buildContext} from "./buildContext.js";
import { generateResponse } from "./generateResponse.js";

const query = "When and where Sam Altman was born ?";

const [embedding] = await createEmbeddings([query]);

const retrieveTopKRelevantChunks = await retrieveChunks(embedding);

const context = buildContext(retrieveTopKRelevantChunks);

const response = await generateResponse(query, context);
console.log("RESPONSE: ", response);