const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "for",
  "from",
  "has",
  "he",
  "in",
  "is",
  "it",
  "its",
  "of",
  "on",
  "that",
  "the",
  "to",
  "was",
  "were",
  "will",
  "with",
]);

export function tokenizeText(text) {
  return (
    text
      .toLowerCase()
      // Normalize accents (e.g., "café" -> "cafe")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      // Replace non-alphanumeric characters (preserving Unicode letters/numbers) with spaces
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim()
      .split(/\s+/)
      // Filter out empty strings, single characters, and stop words
      .filter((token) => token.length > 1 && !STOP_WORDS.has(token))
  );
}

// Example:
// tokenize("The quick brown foxes jumped over Café #42!");
// Output: ['quick', 'brown', 'foxes', 'jumped', 'over', 'cafe', '42']
