import { chunkDocument } from "./chunkDocument.js";
import { loadDocuments } from "./load-document.js";
import { tokenizeText } from "./tokenizeText.js";

export async function retrieveBM25(query) {
  // Load documents
  // Chunks
  // Tokenization

  const filePath = "./src/docs/sam.txt";
  const paragraphs = chunkDocument(await loadDocuments(filePath));
  const chunks = [];
  for (const [index, text] of paragraphs.entries()) {
    chunks.push({
      payload: {
        text,
        filePath,
        paragraphIndex: index + 1,
      },
      tokens: tokenizeText(text),
    });
  }
  // for each query term - Query = "Refund recorded courses"
  const queryTokens = [...new Set(tokenizeText(query))];

  const N = chunks.length;
  const termWeight = queryTokens.map((term) => {
    const df = chunks.filter(({ tokens }) => tokens.includes(term)).length;
    const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
    return { term, idf };
  });

  const k1 = 1.2;
  const b = 0.75;
  const totalTokens = chunks.reduce(
    (sum, chunk) => sum + chunk.tokens.length,
    0,
  );
  const avgdl = totalTokens / chunks.length;

  const scoredChunks = chunks.map(({ payload, tokens }) => {
    let score = 0;
    for (const { term, idf } of termWeight) {
      const tf = tokens.filter((token) => token === term).length;
      const d = tokens.length;
      const lengthNorm = 1 - b + b * (d / avgdl);

      score += (idf * (tf * (k1 + 1))) / (tf + k1 * lengthNorm);
    }
    return { payload, score };
  });
  return scoredChunks
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

retrieveBM25(
  "I want refund of my whole course, the course amount should be full refund",
);
