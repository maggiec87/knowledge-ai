---
title: Embeddings and Vector Representations
sidebar_position: 4
---

# Embeddings and Vector Representations

## 1. Overview

A RAG system needs a way to compare a user's question with the content stored in its knowledge base.

Traditional keyword search compares words and terms. However, users often express the same idea in different ways.

For example:

- "How do I reset my router?"
- "Restore the device to factory settings."
- "Return the router to its default configuration."

These sentences use different words but express similar intentions.

A semantic retrieval system attempts to identify this relationship.

It uses **embeddings** to convert text into numerical vectors that represent semantic information.

The system can then compare these vectors to estimate how similar two pieces of text are.

This lesson explains embeddings, vector representations, similarity metrics, and their role in a RAG application.

## 2. Learning Objectives

By the end of this lesson, you should be able to:

- Explain what an embedding is.
- Understand how text is represented as a vector.
- Explain the concept of a vector space.
- Understand semantic similarity.
- Compare common similarity metrics.
- Explain how embedding models are used in RAG.
- Understand the importance of choosing and managing embedding models.
- Generate text embeddings using a Python API example.

## 3. What Are Embeddings?

### 3.1 Definition

An embedding is a numerical representation of data in a multidimensional vector space.

An embedding model converts an input, such as a word, sentence, paragraph, or document, into a vector containing numerical values.

For example:

```text
Input:
"How do I reset my router?"

Embedding:
[0.12, -0.34, 0.58, 0.09, -0.21, ...]
```

The numbers represent learned features of the input.

A real embedding may contain hundreds or thousands of dimensions, depending on the model.

The embedding is not a simple dictionary where each number represents a specific human-readable concept.

Instead, the dimensions work together to represent patterns and relationships learned by the model.

### 3.2 Why Are Embeddings Useful?

Computers can compare numerical vectors efficiently.

If two pieces of text have similar meanings, a well-trained embedding model will generally place their vectors close together in the embedding space.

For example:

```text
Text A:
"How do I reset my router?"

Text B:
"How can I restore factory settings?"

Text C:
"How do I configure a VPN connection?"
```

A semantic embedding model may produce vectors where:

- Text A and Text B are relatively close.
- Text A and Text C are relatively far apart.

This allows a retrieval system to search by meaning rather than relying only on exact word matches.

## 4. Understanding Vector Representations

### 4.1 What Is a Vector?

A vector is an ordered collection of numerical values.

For example:

$$
A = [0.2, 0.5, 0.8]
$$

This vector has three dimensions.

Another vector might be:

$$
B = [0.3, 0.4, 0.7]
$$

A computer can compare these vectors using mathematical operations.

Real text embeddings are usually much higher-dimensional.

### 4.2 What Is a Vector Space?

A vector space is a mathematical space in which vectors can be represented and compared.

For a simple two-dimensional example, each vector can be represented as a point on a plane.

```text
             Y
             |
      B      |      A
             |
-------------+-------------- X
             |
             |       C
             |
```

The distance between two points can provide information about their relationship.

In an embedding space, vectors represent text rather than ordinary physical positions.

A high-dimensional embedding space cannot be directly visualized in a normal two-dimensional diagram, but the same general idea applies.

### 4.3 Embedding Dimensions

An embedding model produces vectors with a fixed dimensionality.

For example:

```python
embedding = [
    0.12,
    -0.34,
    0.58,
    0.09,
    -0.21
]
```

This illustrative vector has five dimensions.

A real model might produce vectors with hundreds or thousands of dimensions.

The number of dimensions is determined by the embedding model.

Higher dimensionality does not automatically mean better retrieval quality.

The quality of an embedding depends on how well the model represents semantic relationships for the target task and language.

## 5. How Text Embeddings Work

### 5.1 From Text to Vectors

A simplified embedding workflow looks like this:

```mermaid
flowchart TD
    A[Input Text] --> B[Tokenization]
    B --> C[Embedding Model]
    C --> D[Numerical Vector]
    D --> E[Vector Database]
```

The actual internal architecture depends on the embedding model.

A model may use tokenization and neural network layers to transform the input into a fixed-size vector.

The important result is that the application receives a numerical representation that can be compared with other embeddings.

### 5.2 Document Embeddings

During the ingestion pipeline, the application generates embeddings for document chunks.

Example:

```text
Chunk 1:
"Press and hold the Reset button to restore factory settings."

Chunk 2:
"Open the VPN settings page to configure a VPN connection."

Chunk 3:
"Select the WAN connection type."
```

Each chunk is converted into a vector.

The application stores the vector together with the original text and metadata.

### 5.3 Query Embeddings

When a user submits a question, the application uses the same embedding model to convert the question into a vector.

Example:

```text
User Question:
"How can I return my router to its default settings?"

Query Embedding:
[0.14, -0.29, 0.61, 0.11, ...]
```

The system compares this query vector with the stored document vectors.

The most similar vectors are returned as candidate search results.

### 5.4 Why Use the Same Embedding Model?

Document vectors and query vectors must belong to a compatible embedding space.

If documents are embedded using one model and queries are embedded using an incompatible model, their similarity scores may not be meaningful.

For this reason, a RAG application should normally use the same embedding model and compatible configuration for both document and query embeddings.

Some specialized models support different query and document encoding instructions, but these are designed to work together as part of the same model system.

## 6. Semantic Similarity

Semantic similarity estimates how closely two pieces of text are related in meaning.

In embedding-based retrieval, similarity is commonly calculated by comparing two vectors.

### 6.1 Cosine Similarity

Cosine similarity measures the angle between two vectors.

It is commonly used in semantic search.

The formula is:

$$
\text{Cosine Similarity}(A,B)
=
\frac{A \cdot B}{\|A\|\|B\|}
$$

Where:

- $A$ and $B$ are two vectors.
- $A \cdot B$ is their dot product.
- $\|A\|$ and $\|B\|$ are their vector magnitudes.

For normalized vectors, cosine similarity is equivalent to their dot product.

A larger cosine similarity generally indicates greater alignment between the vectors.

For many embedding models, cosine similarity ranges from -1 to 1, although the actual distribution of scores depends on the model and data.

### 6.2 Dot Product

The dot product multiplies corresponding vector dimensions and sums the results.

For two vectors:

$$
A = [a_1,a_2,\ldots,a_n]
$$

$$
B = [b_1,b_2,\ldots,b_n]
$$

Their dot product is:

$$
A \cdot B = \sum_{i=1}^{n} a_i b_i
$$

Dot product is widely used in vector search.

Its value can be influenced by vector magnitude as well as direction.

When vectors are normalized to unit length, dot product and cosine similarity produce equivalent rankings.

### 6.3 Euclidean Distance

Euclidean distance measures the straight-line distance between two vectors.

The formula is:

$$
d(A,B)
=
\sqrt{\sum_{i=1}^{n}(a_i-b_i)^2}
$$

A smaller distance generally indicates that two vectors are closer.

Unlike cosine similarity, Euclidean distance considers the magnitude of the difference between vectors.

### 6.4 Comparison

| Metric | What It Measures | Typical Interpretation |
|---|---|---|
| Cosine Similarity | Angle between vectors | Higher is more similar |
| Dot Product | Combined directional and magnitude relationship | Higher often ranks closer, depending on the model and normalization |
| Euclidean Distance | Straight-line distance | Lower is closer |

The correct metric depends on the embedding model and vector database configuration.

Do not assume that all vector databases use the same default metric.

## 7. Semantic Search vs. Keyword Search

### 7.1 Keyword Search

Keyword search identifies documents containing matching words or terms.

Example:

```text
Query:
"router factory reset"

Document:
"Factory reset procedure for the router"
```

The document contains several matching terms and may be returned as a result.

Keyword search is effective for exact identifiers and terminology.

However, it may miss relevant documents that use different wording.

### 7.2 Semantic Search

Semantic search compares the meaning of the query with the meaning of indexed content.

Example:

```text
Query:
"How do I return my router to its original settings?"

Document:
"Restore the device to factory defaults."
```

The two texts use different wording but express a similar idea.

An embedding model may identify them as semantically related.

### 7.3 Comparison

| Dimension | Keyword Search | Semantic Search |
|---|---|---|
| Matching method | Terms and text patterns | Vector similarity |
| Synonyms | May require synonym handling | Can identify related meanings |
| Exact model numbers | Often effective | May be less reliable |
| Error codes | Often effective | Depends on the embedding model |
| Natural-language questions | Depends on query wording | Usually more flexible |
| Main infrastructure | Inverted index or text search engine | Embedding model and vector index |

Neither approach is universally superior.

For technical support, exact identifiers such as model numbers, error codes, firmware versions, and port names are important. Semantic search alone may not be sufficient.

This is one reason hybrid search is useful. It will be discussed in Lesson 6.

## 8. Embedding Models

An embedding model is a model designed to convert input data into vector representations.

Different models may vary in:

- Vector dimensions
- Supported languages
- Maximum input length
- Retrieval quality
- Latency
- Cost
- Deployment options
- Licensing
- Data privacy characteristics

### 8.1 Model Selection Considerations

When choosing an embedding model, consider the following factors.

**Language support**

If the knowledge base contains English and Chinese documents, the model should support multilingual semantic retrieval.

**Domain performance**

A model should perform well on the type of content and questions used by the application.

**Input limits**

The model must support the expected chunk sizes.

**Vector dimensions**

The database must support the model's output dimensions.

**Latency and cost**

Embedding generation may involve large numbers of documents. Query embedding also adds latency to each search request.

**Deployment and privacy**

Some models are available through APIs, while others can be deployed locally.

For private enterprise data, data processing requirements and provider policies should be evaluated before choosing an API-based service.

### 8.2 Examples of Embedding Model Providers

Examples include:

- [OpenAI Embeddings](https://platform.openai.com/docs/guides/embeddings)
- [Sentence Transformers](https://www.sbert.net/)
- [Cohere Embed](https://docs.cohere.com/docs/cohere-embed)
- [Hugging Face Models](https://huggingface.co/models)

Model availability, names, dimensions, and pricing can change. Always check the provider's current documentation before selecting a model.

## 9. Embeddings in a RAG Workflow

Embeddings are used in both the ingestion and query pipelines.

```mermaid
flowchart TD
    subgraph Ingestion["Document Ingestion"]
        A[Document Chunks] --> B[Embedding Model]
        B --> C[Document Vectors]
        C --> D[(Vector Database)]
    end

    subgraph Retrieval["Query Retrieval"]
        E[User Question] --> F[Same Embedding Model]
        F --> G[Query Vector]
        G --> H[Similarity Search]
        D --> H
        H --> I[Relevant Chunks]
    end

    I --> J[LLM]
    E --> J
    J --> K[Generated Answer]
```

The important relationship is:

- Document chunks are embedded during indexing.
- User questions are embedded during retrieval.
- The vector database compares the query vector with stored document vectors.
- Relevant chunks are returned to the application.

## 10. Generate Embeddings with Python

The following example demonstrates how to generate text embeddings using the OpenAI Python SDK.

It assumes that:

- Python is installed.
- The OpenAI Python package is installed.
- An API key is configured in the environment.
- The selected embedding model is available to the account.

### 10.1 Install the SDK

```bash
pip install openai
```

### 10.2 Configure the API Key

Set the API key as an environment variable.

For PowerShell:

```powershell
$env:OPENAI_API_KEY="your-api-key"
```

Do not hardcode API keys in source files or commit them to a Git repository.

### 10.3 Generate a Text Embedding

```python
from openai import OpenAI

client = OpenAI()

text = "How do I reset my router to factory settings?"

response = client.embeddings.create(
    model="text-embedding-3-small",
    input=text
)

embedding = response.data[0].embedding

print("Embedding dimensions:", len(embedding))
print("First five values:", embedding[:5])
```

The response contains a vector representing the input text.

The actual vector length depends on the selected model and any supported dimensionality configuration.

### 10.4 Generate Embeddings for Multiple Chunks

During ingestion, an application usually processes multiple chunks.

```python
from openai import OpenAI

client = OpenAI()

chunks = [
    "Press and hold the Reset button to restore factory settings.",
    "Open the VPN settings page to configure a VPN connection.",
    "Select the WAN connection type in Network Settings."
]

response = client.embeddings.create(
    model="text-embedding-3-small",
    input=chunks
)

for index, item in enumerate(response.data):
    print(f"Chunk {index + 1}")
    print("Dimensions:", len(item.embedding))
```

For large document collections, embedding requests should be processed in controlled batches.

The application should also handle API errors, rate limits, retries, and usage costs.

### 10.5 Compare Two Embeddings

The following example calculates cosine similarity using Python.

```python
from math import sqrt

def cosine_similarity(a: list[float], b: list[float]) -> float:
    if len(a) != len(b):
        raise ValueError("Vectors must have the same dimensions")

    dot_product = sum(x * y for x, y in zip(a, b))

    magnitude_a = sqrt(sum(x * x for x in a))
    magnitude_b = sqrt(sum(y * y for y in b))

    if magnitude_a == 0 or magnitude_b == 0:
        raise ValueError("Vectors must not be zero vectors")

    return dot_product / (magnitude_a * magnitude_b)
```

You can use this function to compare embeddings generated by the same model.

For example:

```python
texts = [
    "How do I reset my router?",
    "How can I restore factory settings?",
    "How do I configure a VPN?"
]

response = client.embeddings.create(
    model="text-embedding-3-small",
    input=texts
)

vectors = [item.embedding for item in response.data]

score_1 = cosine_similarity(vectors[0], vectors[1])
score_2 = cosine_similarity(vectors[0], vectors[2])

print("Reset similarity:", score_1)
print("VPN similarity:", score_2)
```

The exact values depend on the model. The first pair would generally be expected to have a stronger semantic relationship than the second pair.

Similarity scores should not be treated as universal confidence probabilities.

## 11. Important Considerations for Embedding Management

### 11.1 Model Consistency

Use compatible embedding configurations for documents and queries.

If the embedding model changes, existing document vectors may need to be regenerated.

### 11.2 Embedding Versioning

Store information about the embedding model and configuration used to generate each vector.

Example:

```python
metadata = {
    "embedding_model": "text-embedding-3-small",
    "embedding_version": "model-config-v1",
    "embedding_dimensions": 1536
}
```

The dimensions shown here are illustrative for a common configuration of this model. Verify the current model specification and actual response before using a fixed value in an application.

Versioning helps prevent incompatible vectors from being mixed in the same index.

### 11.3 Vector Normalization

Some retrieval systems normalize vectors before indexing or comparison.

Normalization changes the magnitude of a vector while preserving its direction.

For a vector $A$, its normalized form is:

$$
\hat{A} = \frac{A}{\|A\|}
$$

Normalization is relevant when choosing between cosine similarity and dot-product-based search.

Follow the requirements of the embedding model and vector database rather than applying normalization automatically.

### 11.4 Embedding Cost

Generating embeddings for a large document collection can create API costs.

The application should consider:

- Number of documents
- Total input tokens
- Repeated content
- Re-indexing frequency
- Batch processing
- Caching
- Incremental updates

A useful optimization is to embed only new or changed content instead of rebuilding the entire index after every update.

### 11.5 Embedding Quality

A high similarity score does not guarantee that a retrieved passage answers the question.

For example, two passages may discuss VPN configuration but refer to different product models.

Metadata filtering, reranking, and evaluation are still necessary.

## 12. Common Embedding Mistakes

### Mistake 1: Assuming Similarity Means Correctness

Two passages may be semantically similar but contain different technical instructions.

**Better approach:** Evaluate retrieval relevance and verify the retrieved content against the user's question.

### Mistake 2: Mixing Incompatible Embedding Models

Vectors from unrelated embedding spaces may not be meaningfully comparable.

**Better approach:** Use compatible model configurations and re-embed documents when necessary.

### Mistake 3: Ignoring Exact Technical Identifiers

Embedding models may not always distinguish similar model numbers or error codes reliably.

**Better approach:** Combine semantic search with keyword search and metadata filtering.

### Mistake 4: Assuming More Dimensions Mean Better Results

A larger vector does not automatically produce better semantic retrieval.

**Better approach:** Compare models using a representative evaluation dataset.

### Mistake 5: Ignoring Input Limits

An embedding model may reject inputs that exceed its maximum input length.

**Better approach:** Check model limits and ensure chunks fit within them.

## 13. Key Takeaways

- Embeddings convert text into numerical vectors.
- Vectors represent semantic information in a multidimensional space.
- Similar texts may have vectors that are close together.
- Semantic retrieval compares query embeddings with document embeddings.
- Cosine similarity, dot product, and Euclidean distance are common comparison methods.
- Keyword search remains useful for exact technical identifiers.
- Document and query embeddings must use compatible model configurations.
- Embedding model selection should consider language, domain performance, dimensions, cost, latency, and privacy.
- Changing an embedding model may require re-indexing the knowledge base.

## 14. Practical Exercises

### Exercise 1: Generate Text Embeddings

Use an embedding API to generate vectors for the following sentences:

1. How do I reset my router?
2. How can I restore the device to factory defaults?
3. How do I configure a VPN connection?
4. Where can I find the firmware version?

Record the vector dimensions and compare the similarity scores.

### Exercise 2: Analyze Semantic Similarity

Create five pairs of sentences that express similar meanings using different words.

Generate embeddings and compare their cosine similarity.

Then create five unrelated sentence pairs and compare the results.

Do not assume that one similarity threshold will work for every model or task.

### Exercise 3: Design an Embedding Strategy

Design an embedding strategy for a technical knowledge base containing:

- English User Guides
- Chinese User Guides
- Product FAQs
- Firmware Release Notes

Consider language support, model selection, vector dimensions, and update frequency.

### Exercise 4: Investigate Retrieval Risks

A user asks:

"How do I configure VLAN on the WR3000?"

The system retrieves a passage about VLAN configuration on the WR1200.

Explain why semantic similarity alone may not prevent this error.

Propose a solution using metadata filtering, keyword search, or reranking.

## 15. Further Reading

- [OpenAI: Embeddings Guide](https://platform.openai.com/docs/guides/embeddings)
- [Sentence Transformers Documentation](https://www.sbert.net/)
- [Hugging Face: Sentence Similarity](https://huggingface.co/tasks/sentence-similarity)
- [FAISS Documentation](https://github.com/facebookresearch/faiss)
- [Qdrant: Vector Search](https://qdrant.tech/documentation/concepts/search/)

## Next Lesson

**Lesson 5 — Vector Databases and Indexing**

Learn how to store embeddings, build vector indexes, and retrieve relevant document chunks efficiently.
