# 🔍 RAG Pipeline

> Exploring Retrieval-Augmented Generation (RAG) from scratch using Node.js, TypeScript, Google Gemini, Qdrant, Weaviate, and Groq.

A hands-on project to understand how modern AI applications retrieve information from external knowledge sources and use Large Language Models (LLMs) to generate context-aware responses.

Rather than relying entirely on frameworks that abstract away the implementation, this project explores the individual building blocks of a RAG system and how they work together.

---

## 📌 Table of Contents

- [What is RAG?](#-what-is-rag)
- [Architecture](#-architecture)
- [How the Pipeline Works](#-how-the-pipeline-works)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Implementations](#-implementations)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Key Concepts](#-key-concepts)
- [Future Improvements](#-future-improvements)

---

## 🤔 What is RAG?

Retrieval-Augmented Generation (RAG) is a technique that combines information retrieval with Large Language Models.

LLMs have limitations when answering questions about private, custom, or frequently changing information. RAG addresses this by retrieving relevant information from an external knowledge base and providing it to the LLM as context.

Instead of asking an LLM to answer a question entirely from its training data, we first retrieve relevant information and then ask it to generate an answer based on that information.

**In simple terms:**

1. Store your documents in a searchable knowledge base.
2. Convert the user's question into a vector embedding.
3. Find the most relevant information from the knowledge base.
4. Pass the retrieved information to an LLM.
5. Generate a context-aware response.

---

## 🏗️ Architecture

### 1. Overall RAG Architecture

The following diagram represents the end-to-end RAG workflow.

```mermaid
flowchart TD
    A["📄 Input Documents"] --> B["Document Loading"]
    B --> C["Text Chunking"]
    C --> D["Generate Embeddings"]
    D --> E[("Vector Database")]

    F["👤 User Query"] --> G["Query Embedding"]
    G --> H["Similarity Search"]
    E --> H

    H --> I["Retrieve Relevant Chunks"]
    I --> J["Build Context"]
    J --> K["LLM"]
    K --> L["💬 Generated Response"]

    style A fill:#dbeafe,stroke:#2563eb,color:#111
    style F fill:#dbeafe,stroke:#2563eb,color:#111
    style E fill:#dcfce7,stroke:#16a34a,color:#111
    style L fill:#dcfce7,stroke:#16a34a,color:#111
```

### 2. Document Ingestion Pipeline

The ingestion process prepares documents and stores their vector representations in a vector database.

```mermaid
flowchart TD
    A["Input Document"] --> B["Read Document"]
    B --> C["Extract Text"]
    C --> D["Split into Chunks"]
    D --> E["Generate Vector Embeddings"]
    E --> F["Attach Metadata"]
    F --> G[("Store in Vector Database")]

    style A fill:#dbeafe,stroke:#2563eb,color:#111
    style G fill:#dcfce7,stroke:#16a34a,color:#111
```

### 3. Query and Retrieval Pipeline

When a user asks a question, the system searches for semantically similar chunks and provides them to the LLM.

```mermaid
sequenceDiagram
    actor User
    participant App as RAG Application
    participant Gemini as Gemini Embeddings
    participant DB as Vector Database
    participant LLM as Groq LLM

    User->>App: Submit a question
    App->>Gemini: Generate query embedding
    Gemini-->>App: Query vector
    App->>DB: Similarity search
    DB-->>App: Relevant document chunks
    App->>App: Build context
    App->>LLM: Send question + retrieved context
    LLM-->>App: Generate answer
    App-->>User: Return response
```

---

## ⚙️ How the Pipeline Works

### 1. Document Loading

The first step is to load documents from an external source and extract their text.

The extracted text becomes the input for the subsequent processing stages.

### 2. Text Chunking

Large documents are divided into smaller, manageable pieces called chunks.

Why do we need chunking?

- Embedding models have input token limitations.
- Smaller chunks improve retrieval granularity.
- Relevant portions can be retrieved without processing the entire document.
- The LLM receives more focused context.

### 3. Embedding Generation

An embedding model converts text into a numerical vector.

For example:

```text
"How does a database index work?"
              |
              v
       Embedding Model
              |
              v
    [0.12, 0.45, 0.87, ...]
```

These vectors represent the semantic meaning of the text.

This allows us to find similar pieces of information even when the wording of a query differs from the original document.

### 4. Vector Database

Generated embeddings are stored in a vector database.

Unlike traditional databases that primarily search using exact values or conditions, vector databases support similarity-based retrieval.

This project explores Qdrant and Weaviate for understanding vector storage and retrieval.

### 5. Similarity Search

When a user submits a query, it is converted into an embedding using the same embedding model.

The resulting vector is compared with stored vectors to retrieve semantically similar chunks.

The retrieval process returns the most relevant information based on vector similarity.

### 6. Context Construction

The retrieved chunks are combined to construct the context for the LLM.

This context provides the information required to answer the user's question.

### 7. Response Generation

Finally, the user's question and retrieved context are passed to an LLM.

The LLM generates a response using the retrieved information as context.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| TypeScript / JavaScript | Application development |
| Google Gemini | Text embedding generation |
| Qdrant | Vector storage and similarity search |
| Weaviate | Exploring alternative vector database capabilities |
| Groq | LLM inference |
| dotenv | Environment variable management |

### Documentation

- [Node.js](https://nodejs.org/en/docs)
- [Google Gemini API](https://ai.google.dev/gemini-api/docs)
- [Qdrant](https://qdrant.tech/documentation/)
- [Weaviate](https://docs.weaviate.io/)
- [Groq](https://console.groq.com/docs/overview)

---

## 📂 Project Structure

The repository contains implementations and experiments for understanding different parts of the RAG ecosystem.

```text
rag-pipeline/
│
├── src/
│   │
│   ├── basic-rag/
│   │   ├── Document loading
│   │   ├── Text chunking
│   │   ├── Embedding generation
│   │   ├── Vector database integration
│   │   └── Retrieval and generation
│   │
│   └── Weaviate experiments
│
├── index.ts
├── package.json
├── package-lock.json
├── .env
└── README.md
```

*Note: This is a conceptual overview. Refer to the actual source files for the complete implementation and filenames.*

---

## 🧪 Implementations

### 1. Basic RAG — Gemini + Qdrant + Groq

<kbd>Document Ingestion</kbd> → <kbd>Embedding</kbd> → <kbd>Retrieval</kbd> → <kbd>Generation</kbd>

This implementation demonstrates a complete basic RAG workflow.

**Components:**

| Component | Implementation |
|---|---|
| Embedding Model | Gemini `gemini-embedding-001` |
| Vector Database | Qdrant |
| Collection | `people` |
| Vector Dimension | 1536 |
| Distance Metric | Cosine Similarity |
| Retrieval | Top 3 relevant chunks |
| LLM | Groq `openai/gpt-oss-20b` |

**Workflow:**

```mermaid
flowchart TD
    A["Local Documents"] --> B["Document Loader"]
    B --> C["Paragraph-based Chunking"]
    C --> D["Gemini Embedding Model"]
    D --> E["1536-dimensional Vectors"]
    E --> F[("Qdrant: people collection")]

    G["User Question"] --> H["Gemini Query Embedding"]
    H --> I["Qdrant Similarity Search"]
    F --> I
    I --> J["Top 3 Relevant Chunks"]
    J --> K["Context Construction"]
    K --> L["Groq: gpt-oss-20b"]
    L --> M["Generated Answer"]

    style F fill:#dcfce7,stroke:#16a34a,color:#111
    style M fill:#dbeafe,stroke:#2563eb,color:#111
```

**What this implementation explores:**

- Loading and processing local documents.
- Splitting documents into paragraphs.
- Generating embeddings using Gemini.
- Storing embeddings in Qdrant.
- Retrieving relevant chunks using cosine similarity.
- Maintaining source and paragraph metadata.
- Providing retrieved context to Groq for grounded response generation.

### 2. Weaviate — Vector Database Experiment

This implementation explores Weaviate as an alternative vector database.

The objective is to understand how Weaviate manages collections, objects, vectorization, and bulk insertion.

**Components explored:**

- Weaviate Cloud connection.
- API-key-based authentication.
- Collection creation.
- Movie collection.
- Vectorization.
- Bulk object insertion.

**Conceptual workflow:**

```mermaid
flowchart TD
    A["Application Data"] --> B["Weaviate Client"]
    B --> C["Connect to Weaviate Cloud"]
    C --> D["Create Movie Collection"]
    D --> E["Configure Vectorization"]
    E --> F["Insert Objects"]
    F --> G[("Weaviate Vector Database")]

    style G fill:#dcfce7,stroke:#16a34a,color:#111
```

This experiment helps understand the differences between vector database integrations and how each database handles vector storage.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have:

- Node.js installed.
- npm installed.
- Google AI Studio API key.
- Groq API key.
- Qdrant Cloud account or accessible Qdrant instance.
- Weaviate Cloud account for the Weaviate experiment.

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

Create a `.env` file in the root directory.

See the environment configuration section below.

### 4. Run the Application

Run the entry point corresponding to the implementation you want to explore.

For the root entry point, the current development command used in this project is:

```bash
node index.ts
```

For individual experiments, use their respective entry points and commands as defined in the source code.

---

## 🔐 Environment Variables

The project uses environment variables to manage API credentials and database connections.

Example configuration:

```env
# Google Gemini
GEMINI_API_KEY=your_gemini_api_key

# Groq
GROQ_API_KEY=your_groq_api_key

# Qdrant
QDRANT_URL=your_qdrant_url
QDRANT_API_KEY=your_qdrant_api_key

# Weaviate
WEAVIATE_URL=your_weaviate_cluster_url
WEAVIATE_API_KEY=your_weaviate_api_key
```

Configure only the credentials required by the implementation you are running.

**Important:** Never commit your `.env` file or expose API keys in your repository.

---

## 🧠 Key Concepts

Some of the important concepts explored through this project:

| Concept | What it means |
|---|---|
| RAG | Combining information retrieval with LLM generation |
| Chunking | Splitting large documents into smaller pieces |
| Embeddings | Representing text as numerical vectors |
| Vector Database | Storing and searching vector representations |
| Semantic Search | Finding information based on meaning |
| Cosine Similarity | Measuring similarity between vectors |
| Context Construction | Preparing retrieved information for an LLM |
| LLM Inference | Generating responses using a language model |

---

## 🔮 Future Improvements

Some areas to explore as the project evolves:

- [ ] Experiment with different embedding models.
- [ ] Compare Qdrant and Weaviate retrieval performance.
- [ ] Explore different chunking strategies.
- [ ] Implement metadata-based filtering.
- [ ] Experiment with hybrid search.
- [ ] Implement reranking for better retrieval quality.
- [ ] Add support for PDF and other document formats.
- [ ] Implement conversation history and memory.
- [ ] Expose the RAG pipeline through REST APIs.
- [ ] Add retrieval and response evaluation.

---

## 📚 Learning Resources

A few resources that are useful for understanding the concepts implemented in this repository:

- [Google Gemini Embeddings](https://ai.google.dev/gemini-api/docs/embeddings)
- [Qdrant Documentation](https://qdrant.tech/documentation/)
- [Weaviate Documentation](https://docs.weaviate.io/)
- [Groq API Documentation](https://console.groq.com/docs/overview)
- [Introduction to Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

---

## 👨‍💻 Author

**Prasham Modi**

- GitHub: [@PrashamModi](https://github.com/PrashamModi)

---

⭐ If you find this repository useful, consider giving it a star!

*Built while exploring the fundamentals of RAG systems, vector databases, embeddings, and LLM-powered applications.*