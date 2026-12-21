# RAG Pipeline | Node.js, Gemini, Qdrant & Groq

A hands-on implementation of a **Retrieval-Augmented Generation (RAG)** pipeline using Node.js. This project demonstrates how to build a system that answers questions using information retrieved from your own documents instead of relying entirely on an LLM's pre-trained knowledge.

The pipeline uses Google Gemini to generate embeddings, Qdrant as the vector database, and Groq to generate context-aware responses.

## What is RAG?

Retrieval-Augmented Generation (RAG) is a technique that combines information retrieval with Large Language Models (LLMs).

Instead of asking an LLM to answer a question directly, RAG follows three major steps:

1. **Retrieval:** Find relevant information from your knowledge base.
2. **Augmentation:** Provide the retrieved information as context to the LLM.
3. **Generation:** Generate an answer based on the provided context.

This helps LLMs answer questions about private or custom datasets while reducing the chances of hallucination.

## Architecture

```mermaid
flowchart TD
    A[Local Documents] --> B[Document Loading]
    B --> C[Document Chunking]
    C --> D[Gemini Embedding Model]
    D --> E[Qdrant Vector Database]

    F[User Query] --> G[Generate Query Embedding]
    G --> H[Similarity Search in Qdrant]
    E --> H
    H --> I[Retrieve Relevant Chunks]
    I --> J[Build Context]
    J --> K[Groq LLM]
    F --> K
    K --> L[Context-Grounded Response]
```

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| JavaScript (ES Modules) | Application development |
| Google Gemini API | Generate text embeddings |
| Qdrant | Store and retrieve vector embeddings |
| Groq API | LLM-based response generation |
| dotenv | Environment variable management |

## Project Structure

```text
rag-pipeline/
│
├── src/
│   ├── basic-rag/
│   │   ├── index.js              # Document ingestion pipeline
│   │   ├── load-document.js      # Load documents from files
│   │   ├── chunkDocument.js      # Split documents into chunks
│   │   ├── createEmbeddings.js   # Generate embeddings using Gemini
│   │   ├── storeEmbeddings.js    # Store vectors in Qdrant
│   │   ├── query.js              # Query execution pipeline
│   │   ├── retrieveChunks.js     # Retrieve relevant chunks
│   │   ├── buildContext.js       # Construct context for the LLM
│   │   └── generateResponse.js   # Generate responses using Groq
│   │
│   ├── docs/
│   │   ├── daro.txt
│   │   ├── musk.txt
│   │   └── sam.txt
│   │
│   └── qdrant-demo/
│       ├── indexing.ts
│       └── search.ts
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## How the Pipeline Works

### 1. Document Loading

Documents are loaded from the local filesystem using Node.js file system APIs.

### 2. Document Chunking

The loaded document is divided into smaller chunks (paragraphs).

Chunking allows the system to retrieve specific pieces of information instead of processing an entire document for every query.

### 3. Embedding Generation

Each chunk is converted into a numerical vector using Google's `gemini-embedding-001` embedding model.

These vectors represent the semantic meaning of the text and allow similarity-based retrieval.

### 4. Vector Storage

The generated embeddings are stored in Qdrant.

Each vector is associated with metadata:

- Original text
- Source file path
- Paragraph index

The project uses cosine similarity to compare vectors.

### 5. Query Embedding

When a user submits a question, the same embedding model converts the query into a vector.

### 6. Relevant Chunk Retrieval

The query vector is used to search Qdrant for semantically similar document chunks.

The current implementation retrieves up to 3 results with a similarity score threshold of 0.5.

### 7. Context Construction

The retrieved chunks are combined into a context string containing the original text and its source information.

### 8. Response Generation

The context and user query are sent to Groq.

The LLM follows system instructions to:
- Answer using only the retrieved context.
- Avoid generating information outside the knowledge base.
- Use simple English.
- Include source file and paragraph references.

## Getting Started

### Prerequisites

Make sure you have:

- Node.js installed.
- A Google Gemini API key.
- A Groq API key.
- A Qdrant Cloud cluster and API key.

### 1. Clone the Repository

```bash
git clone https://github.com/PrashamModi/rag-pipeline.git

cd rag-pipeline
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

```env
GEMINI_API_KEY=your_gemini_api_key

GROQ_API_KEY=your_groq_api_key

ENDPOINT_CLUSTER=your_qdrant_cluster_url

API_KEY=your_qdrant_api_key
```

### 4. Index Your Documents

Run the ingestion pipeline:

```bash
node src/basic-rag/index.js
```

This loads the document, creates chunks, generates embeddings, and stores them in your Qdrant collection.

### 5. Ask Questions

Run the query pipeline:

```bash
node src/basic-rag/query.js
```

The current example question is defined inside `query.js`. Modify it to ask questions about your indexed documents.

## Example

**Question:**

```text
When and where was Sam Altman born?
```

The pipeline retrieves relevant paragraphs from the indexed documents and passes them to Groq along with the original question.

The LLM generates a response using the retrieved information and includes the source file and paragraph reference.

## Key Concepts Explored

This project is intended as a practical learning resource for understanding:

- Retrieval-Augmented Generation (RAG)
- Text chunking and document ingestion
- Text embeddings and semantic search
- Vector databases and cosine similarity
- Metadata storage and retrieval
- Context construction
- Prompt engineering and system instructions
- LLM response generation

## Future Improvements

- Implement more advanced chunking strategies such as recursive and semantic chunking.
- Support multiple document formats such as PDF and DOCX.
- Make the query interface dynamic instead of using a hardcoded question.
- Experiment with different embedding models.
- Implement hybrid search combining semantic and keyword retrieval.
- Add reranking to improve retrieval relevance.
- Implement conversation history for multi-turn question answering.
- Add source citation verification and answer evaluation.

---

**Learning by building.** This repository documents my journey of understanding and implementing RAG systems, from document ingestion and embeddings to vector search and LLM-powered response generation.
