---
title: RAG Architecture and Workflow
sidebar_position: 2
---

# RAG Architecture and Workflow

## 1. Overview

A RAG application is more than an LLM connected to a vector database.

A practical RAG system contains multiple components responsible for collecting, processing, indexing, retrieving, and generating information.

Understanding the overall architecture is important before implementing individual components.

A typical RAG application can be divided into two major workflows:

1. **Knowledge Ingestion and Indexing:** Prepare external documents and make them searchable.
2. **Query and Generation:** Retrieve relevant information when a user asks a question and use it to generate an answer.

These workflows are related but operate at different times.

The ingestion pipeline usually runs when documents are added or updated. The query pipeline runs whenever a user submits a question.

This lesson explains both workflows and how their components interact.

## 2. Learning Objectives

By the end of this lesson, you should be able to:

- Identify the main components of a RAG architecture.
- Explain the difference between ingestion and query pipelines.
- Describe how documents become searchable knowledge.
- Explain how a user query is processed.
- Understand the role of vector databases and LLMs.
- Identify important architecture considerations for production RAG systems.

## 3. High-Level RAG Architecture

A typical RAG system contains the following components:

| Component | Responsibility |
|---|---|
| Data Sources | Provide the original knowledge |
| Document Loader | Read documents from different sources |
| Document Parser | Extract text and structured content |
| Chunking Component | Divide content into manageable segments |
| Embedding Model | Convert text into vector representations |
| Vector Database | Store and search embeddings |
| Retriever | Find relevant content |
| Reranker | Improve the ordering of retrieved results |
| Prompt Builder | Combine the question and retrieved context |
| LLM | Generate the final response |
| Application Interface | Present the answer to the user |

The components can be organized into two pipelines.

```mermaid
flowchart TB
    subgraph Ingestion["Offline: Knowledge Ingestion and Indexing"]
        A[Data Sources] --> B[Document Loading]
        B --> C[Parsing]
        C --> D[Chunking]
        D --> E[Embedding Model]
        E --> F[(Vector Database)]
    end

    subgraph Query["Online: Query and Generation"]
        G[User Question] --> H[Query Processing]
        H --> I[Retriever]
        F --> I
        I --> J[Optional Reranker]
        J --> K[Prompt Builder]
        G --> K
        K --> L[LLM]
        L --> M[Answer with Sources]
    end
```

The diagram represents a simplified architecture. Real systems may also include keyword search, metadata filtering, access-control checks, caching, evaluation, and monitoring.

## 4. Pipeline 1: Knowledge Ingestion and Indexing

The ingestion pipeline transforms raw documents into searchable knowledge.

It is usually executed when the knowledge base is first created or when new content becomes available.

### 4.1 Data Sources

The first component collects information from external sources.

Common sources include:

- PDF files
- Word documents
- Markdown files
- HTML pages
- Websites
- Databases
- Cloud storage
- Internal APIs
- Knowledge management platforms

For a technical support assistant, the data sources might include:

```text
knowledge/
├── user-guides/
│   ├── WR3000_User_Guide.pdf
│   └── WR1200_User_Guide.pdf
├── quick-guides/
│   ├── WR3000_QIG.pdf
│   └── WR1200_QIG.pdf
├── faqs/
│   ├── router-faq.md
│   └── vpn-faq.md
├── troubleshooting/
│   └── internet-connection.md
└── release-notes/
    └── WR3000_firmware_release_notes.pdf
```

The system should preserve useful metadata, such as:

- Product model
- Document title
- Document type
- Version
- Publication date
- Language
- Source location
- Section heading
- Access permissions

Metadata makes it possible to filter and identify retrieved content later.

### 4.2 Document Loading

A document loader reads files or retrieves content from a source.

Different formats require different loading methods.

| Format | Possible Loading Method |
|---|---|
| PDF | PDF loader or document parsing library |
| Markdown | Text or Markdown loader |
| HTML | HTML parser |
| Word | DOCX parser |
| CSV | CSV reader |
| Database | SQL connector |
| Website | Web crawler or website connector |

A loader should produce a consistent internal representation of each document.

A simplified document object might look like this:

```python
document = {
    "content": "Press and hold the Reset button for 5 seconds.",
    "metadata": {
        "source": "WR3000_User_Guide.pdf",
        "product": "WR3000",
        "document_type": "user_guide",
        "section": "Reset the Router"
    }
}
```

The exact data structure depends on the framework and implementation.

### 4.3 Document Parsing

Loading a file does not necessarily mean its content has been extracted correctly.

Parsing converts the source document into usable text or structured content.

For example, a PDF may contain:

- Paragraphs
- Headings
- Tables
- Images
- Captions
- Headers and footers
- Page numbers

A parser should preserve as much useful structure as possible.

A poorly parsed document may lose important relationships between headings, instructions, and tables.

Document parsing will be covered in detail in Lesson 3.

### 4.4 Chunking

LLMs and embedding models have input limits. Large documents are therefore divided into smaller sections called chunks.

For example, a 50-page user guide might be divided into hundreds of chunks.

A chunk should contain enough information to be meaningful while remaining small enough for efficient retrieval and prompt construction.

Each chunk should retain its document metadata.

Example:

```python
chunk = {
    "text": "To restore the router to factory settings...",
    "metadata": {
        "source": "WR3000_User_Guide.pdf",
        "product": "WR3000",
        "section": "Reset the Router",
        "page": 32
    }
}
```

Chunking strategies and their trade-offs are discussed in Lesson 3.

### 4.5 Embedding Generation

An embedding model converts text into a numerical vector.

The vector represents semantic information about the text.

For example:

```text
Text:
"How do I reset the router?"

Embedding:
[0.12, -0.34, 0.58, 0.09, ...]
```

The actual embedding contains many numerical dimensions.

Texts with similar meanings tend to have vectors that are close to each other in the embedding space.

Embeddings allow the system to search for content based on meaning rather than relying only on exact keyword matches.

Lesson 4 explains embeddings in detail.

### 4.6 Vector Database and Indexing

The generated vectors are stored in a vector database or another vector-search system.

A stored record commonly contains:

- A unique chunk ID
- The original text
- The embedding vector
- Metadata

Example:

```python
record = {
    "id": "wr3000-reset-001",
    "text": "Press and hold the Reset button...",
    "embedding": [0.12, -0.34, 0.58],
    "metadata": {
        "product": "WR3000",
        "source": "WR3000_User_Guide.pdf",
        "page": 32
    }
}
```

The database creates or uses an index to make vector searches efficient.

Common vector database technologies include:

- [FAISS](https://github.com/facebookresearch/faiss)
- [Chroma](https://www.trychroma.com/)
- [Qdrant](https://qdrant.tech/)
- [Milvus](https://milvus.io/)
- [Pinecone](https://www.pinecone.io/)

They differ in deployment models, scalability, filtering capabilities, operational complexity, and integration options.

## 5. Pipeline 2: Query and Generation

The query pipeline runs when a user submits a question.

Its purpose is to find relevant information and use it to generate an answer.

### 5.1 User Query

The process starts with a natural-language question.

Example:

```text
How do I update the firmware on my WR3000 router?
```

The question may contain useful information about:

- Product model
- User intent
- Technical feature
- Desired operation
- Relevant constraints

A query-processing component may extract or normalize these details before retrieval.

### 5.2 Query Processing

Query processing prepares the question for search.

Possible operations include:

- Text normalization
- Query rewriting
- Query expansion
- Entity extraction
- Product model identification
- Conversation context resolution
- Query embedding generation

For example:

Original query:

```text
How do I update its firmware?
```

If the conversation previously identified the device as WR3000, the application may rewrite the query as:

```text
How do I update the firmware on the WR3000 router?
```

This can improve retrieval because the rewritten query contains more explicit context.

Query rewriting should preserve the user's intent rather than introducing unsupported assumptions.

### 5.3 Retrieval

The retriever searches the indexed knowledge base for relevant chunks.

A common semantic retrieval workflow is:

1. Convert the query into an embedding.
2. Compare the query vector with stored document vectors.
3. Calculate similarity scores.
4. Return the top matching chunks.

For example:

| Retrieved Chunk | Similarity Score |
|---|---:|
| WR3000 firmware update instructions | 0.91 |
| WR3000 firmware release notes | 0.86 |
| WR1200 firmware update instructions | 0.79 |
| WR3000 factory reset procedure | 0.51 |

The scores above are illustrative, not actual search results.

The system may also apply metadata filters, such as:

```text
product = "WR3000"
document_type IN ["user_guide", "faq"]
```

This reduces the chance of retrieving content from an unrelated product.

### 5.4 Reranking

Initial retrieval may return relevant results in an imperfect order.

A reranker evaluates the query and retrieved content together to produce a more accurate ranking.

For example:

```text
Initial Retrieval:
1. WR3000 firmware release notes
2. WR1200 firmware update instructions
3. WR3000 firmware update instructions

After Reranking:
1. WR3000 firmware update instructions
2. WR3000 firmware release notes
3. WR1200 firmware update instructions
```

A reranker is optional. It is particularly useful when retrieval quality is not sufficient with the initial search method.

### 5.5 Prompt Construction

The application combines:

- System instructions
- User question
- Retrieved content
- Conversation context
- Source metadata
- Output requirements

Example:

```text
System:
You are a technical support assistant.

Use the retrieved documentation as the primary source of truth.
Do not invent product-specific instructions.
If the available context does not answer the question,
state that the information could not be confirmed.

Retrieved Context:

[1] Source: WR3000_User_Guide.pdf
Section: Firmware Upgrade
Content: ...

[2] Source: WR3000_Release_Notes.pdf
Version: 1.2.0
Content: ...

User Question:
How do I update the firmware on my WR3000 router?

Response Requirements:
- Provide clear steps.
- Include relevant warnings.
- Cite the source documents.
```

The application should manage the amount of retrieved context so that the final prompt stays within the model's context window.

### 5.6 Answer Generation

The LLM receives the constructed prompt and generates the answer.

The application may require the response to follow a particular format:

- Short explanation
- Numbered steps
- Warnings
- Troubleshooting suggestions
- Source citations

The answer should distinguish between information directly supported by the retrieved documents and information that is not available.

### 5.7 Response Delivery

The final answer is returned to the application interface.

A user interface may display:

- The generated answer
- Source document names
- Page numbers or section headings
- Links to original documents
- Relevant follow-up questions
- Feedback controls

Source references should be linked to the actual retrieved document records, not generated from unsupported model output.

## 6. How the Two Pipelines Work Together

The ingestion pipeline and query pipeline form a complete RAG architecture.

```mermaid
sequenceDiagram
    participant D as Documents
    participant I as Ingestion Pipeline
    participant V as Vector Database
    participant U as User
    participant R as Retrieval Pipeline
    participant L as LLM

    D->>I: Provide documents
    I->>I: Parse and chunk content
    I->>I: Generate embeddings
    I->>V: Store vectors and metadata

    U->>R: Submit a question
    R->>R: Process and embed query
    R->>V: Search relevant chunks
    V-->>R: Return matching content
    R->>L: Send question and context
    L-->>R: Generate answer
    R-->>U: Return answer with sources
```

The vector database acts as a bridge between the two pipelines.

The ingestion pipeline writes searchable records. The query pipeline reads those records to find relevant information.

## 7. Important Architecture Considerations

A working prototype may contain only a few components. A production system requires additional capabilities.

### 7.1 Metadata Management

Metadata helps identify where information came from and whether it is applicable.

For a technical knowledge assistant, useful fields include:

| Field | Example |
|---|---|
| document_id | doc-001 |
| product_model | WR3000 |
| document_type | user_guide |
| document_version | 1.2 |
| section | Firmware Upgrade |
| page_number | 45 |
| language | en |
| publication_date | 2026-10-15 |
| access_level | public |

Metadata should be designed before large-scale indexing.

### 7.2 Document Updates

When a source document changes, the system must update the indexed content.

A reliable update process should:

1. Detect the changed document.
2. Identify its previous indexed version.
3. Reprocess the updated content.
4. Generate new embeddings.
5. Replace or retire outdated chunks.
6. Verify the new index.

Without version management, a RAG system may return outdated instructions.

### 7.3 Duplicate Detection

The same content may appear in multiple documents or versions.

Duplicate detection can reduce unnecessary storage and prevent search results from being dominated by repeated passages.

Possible methods include:

- File hashes
- Text hashes
- Document identifiers
- Similarity-based duplicate detection

### 7.4 Access Control

A RAG application should enforce user permissions before exposing retrieved content.

For example, an internal engineering document should not be returned to an external customer unless that customer is authorized to access it.

Access-control filtering must be enforced by the application or retrieval layer, not left to the LLM.

### 7.5 Observability

A production RAG application should record enough information to investigate failures.

Useful operational data includes:

- Query text or an appropriately protected representation
- Retrieved chunk IDs
- Similarity scores
- Retrieval latency
- Model latency
- Token usage
- Errors
- User feedback

Sensitive information should be protected through appropriate logging and retention policies.

## 8. RAG Architecture Patterns

Not every RAG system needs the same architecture.

### 8.1 Basic Vector RAG

The simplest approach uses vector similarity search to retrieve relevant chunks.

It is suitable for prototypes and relatively straightforward knowledge bases.

### 8.2 Hybrid RAG

Hybrid retrieval combines semantic vector search with keyword-based search.

This is useful when users search for:

- Exact product model numbers
- Error codes
- Firmware versions
- Technical identifiers
- Natural-language descriptions

For example, a question containing `WR3000`, `WAN`, and `Error 651` may benefit from both semantic and exact-term retrieval.

### 8.3 Reranking-Based RAG

This approach adds a reranking component after initial retrieval.

It can improve precision when the initial retriever returns many partially relevant results.

### 8.4 Agentic RAG

Agentic RAG uses an agent or reasoning workflow to decide how to retrieve information.

It may:

- Rewrite a query
- Search multiple knowledge sources
- Perform additional searches
- Compare retrieved evidence
- Decide whether enough information has been found

This approach is more flexible but introduces additional complexity, latency, and evaluation requirements.

These advanced architectures will be discussed later in this module.

## 9. Key Takeaways

- A RAG system contains an ingestion pipeline and a query pipeline.
- The ingestion pipeline loads, parses, chunks, embeds, and indexes documents.
- The query pipeline processes questions, retrieves relevant chunks, constructs prompts, and generates answers.
- A vector database stores embeddings and associated metadata for efficient retrieval.
- Metadata supports filtering, source tracking, and document management.
- Reranking and hybrid search can improve retrieval quality.
- Production systems need version management, access control, monitoring, and evaluation.

## 10. Practical Exercises

### Exercise 1: Draw a RAG Architecture

Draw a diagram containing the following components:

- Document Sources
- Document Loader
- Parser
- Chunker
- Embedding Model
- Vector Database
- Retriever
- LLM
- User Interface

Separate the ingestion pipeline from the query pipeline.

### Exercise 2: Design Document Metadata

Design a metadata schema for a knowledge base containing:

- User Guides
- QIGs
- FAQs
- Troubleshooting Articles
- Firmware Release Notes

Include at least six metadata fields.

### Exercise 3: Analyze a Retrieval Failure

A user asks:

"How do I configure VLAN on the WR3000?"

The system retrieves a VLAN configuration guide for a different router model.

Identify three possible causes and propose a solution for each.

### Exercise 4: Compare RAG Architectures

Compare basic vector RAG, hybrid RAG, and reranking-based RAG.

Explain which approach would be most useful for a technical support assistant and why.

## 11. Further Reading

- [LangChain: Retrieval](https://docs.langchain.com/oss/python/langchain/retrieval)
- [LlamaIndex Documentation](https://docs.llamaindex.ai/)
- [Qdrant Documentation](https://qdrant.tech/documentation/)
- [Microsoft: Retrieval-Augmented Generation](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview)

## Next Lesson

**Lesson 3 — Document Parsing and Chunking**

Learn how to extract usable content from different document formats and divide it into retrieval-friendly chunks.
