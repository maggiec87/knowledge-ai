---
title: Semantic Search and Hybrid Search
sidebar_position: 6
---

# Semantic Search and Hybrid Search

## 1. Overview

Retrieval is one of the most important components of a RAG application.

Even if a knowledge base contains accurate information, the LLM cannot use it if the retrieval system fails to find the relevant content.

There are two major approaches to text retrieval:

- **Keyword Search:** Finds content based on matching words and terms.
- **Semantic Search:** Finds content based on the meaning represented by text embeddings.

Each approach has strengths and weaknesses.

Keyword search is particularly useful for exact identifiers, model numbers, error codes, and technical terms. Semantic search is useful when users express an idea using different words from those used in the documentation.

Hybrid search combines both approaches to improve retrieval coverage.

This lesson explains these methods and how to use them in a technical knowledge assistant.

## 2. Learning Objectives

By the end of this lesson, you should be able to:

- Explain how keyword search works.
- Explain how semantic search works.
- Compare lexical and semantic retrieval.
- Understand hybrid search architecture.
- Describe common score-fusion methods.
- Identify when hybrid search is useful.
- Implement a basic hybrid retrieval workflow.

## 3. Keyword Search

### 3.1 What Is Keyword Search?

Keyword search retrieves documents based on the occurrence and importance of words or terms.

For example:

```text
Query:
"WR3000 firmware upgrade"

Document:
"WR3000 Firmware Upgrade Instructions"
```

The document contains matching terms and is likely to be returned.

Keyword search is widely used in search engines, documentation websites, and enterprise information systems.

### 3.2 How Keyword Search Works

A common approach is an inverted index.

An inverted index maps terms to the documents or text segments in which they appear.

For example:

```text
Term: firmware
Documents: chunk-001, chunk-008, chunk-023

Term: WR3000
Documents: chunk-001, chunk-002, chunk-008

Term: upgrade
Documents: chunk-001, chunk-008, chunk-031
```

When a user searches for "WR3000 firmware upgrade", the search engine uses the index to identify matching records.

### 3.3 BM25

BM25 is a widely used ranking function in information retrieval.

It estimates how relevant a document is to a query based on factors such as:

- Term frequency: how often a query term appears in a document.
- Inverse document frequency: how rare or informative a term is across the collection.
- Document length: how long the document is relative to the collection.

A simplified interpretation:

- A document containing important query terms may receive a higher score.
- Rare terms can contribute more than very common terms.
- Repeated terms do not increase the score indefinitely.
- Document length is taken into account.

BM25 is commonly used in search systems such as Elasticsearch and OpenSearch.

### 3.4 Strengths of Keyword Search

Keyword search is effective for:

- Product model numbers
- Error codes
- Firmware versions
- Exact configuration names
- Interface labels
- Protocol names
- Serial identifiers

For example:

```text
Query:
"Error 651"

Relevant content:
"Error 651 may occur when the WAN connection fails..."
```

Exact-term retrieval is particularly valuable in technical support.

### 3.5 Limitations of Keyword Search

Keyword search may miss relevant information when the user uses different wording.

Example:

```text
Query:
"How can I return the router to its original settings?"

Document:
"Restore the device to factory defaults."
```

The query and document share few exact terms.

A keyword-based system may not rank the document highly unless synonym handling or query expansion is added.

## 4. Semantic Search

### 4.1 What Is Semantic Search?

Semantic search retrieves information based on meaning rather than exact word matching.

It uses embedding models to convert queries and documents into vectors.

The retrieval system compares these vectors using a similarity metric.

Example:

```text
Query:
"How do I return my router to its original settings?"

Document:
"Restore the device to factory defaults."
```

Although the wording differs, an embedding model may recognize that the two texts describe similar operations.

### 4.2 Semantic Retrieval Workflow

```mermaid
flowchart TD
    A[User Query] --> B[Query Embedding]
    B --> C[Query Vector]
    D[(Document Vectors)] --> E[Vector Similarity Search]
    C --> E
    E --> F[Ranked Results]
    F --> G[Retrieved Chunks]
```

The document vectors are normally generated during the ingestion pipeline.

The query vector is generated when the user submits a question.

### 4.3 Strengths of Semantic Search

Semantic search is useful for:

- Natural-language questions
- Synonyms and paraphrases
- Conceptual queries
- Questions that do not use the document's exact wording
- Searching across differently written documents

### 4.4 Limitations of Semantic Search

Semantic search does not guarantee exact technical matching.

For example:

```text
Query:
"Configure VLAN on WR3000"

Retrieved content:
"Configure VLAN on WR1200"
```

The two passages may be semantically similar because they discuss the same feature.

However, they refer to different products.

Other potential problems include:

- Confusing similar product models.
- Missing exact error codes.
- Ranking related but incorrect firmware versions.
- Returning generic explanations instead of the required procedure.

Semantic retrieval should therefore be combined with metadata filtering and, where appropriate, keyword search.

## 5. Keyword Search vs. Semantic Search

| Dimension | Keyword Search | Semantic Search |
|---|---|---|
| Core mechanism | Term matching and ranking | Vector similarity |
| Exact identifiers | Strong | May be inconsistent |
| Synonyms | Limited without expansion | Often handles them better |
| Natural-language questions | Depends on wording | Usually more flexible |
| Technical error codes | Strong | May need additional filtering |
| Infrastructure | Inverted index | Embedding model and vector index |
| Main risk | Missing different wording | Retrieving semantically related but incorrect content |

Neither method should be treated as universally superior.

A good retrieval system selects methods based on the content and the questions users actually ask.

## 6. What Is Hybrid Search?

Hybrid search combines keyword retrieval and semantic retrieval.

It uses both methods to find candidate documents.

For example:

```text
User Question:
"How do I configure VLAN on the WR3000?"
```

Keyword search may identify chunks containing:

- WR3000
- VLAN
- Configuration

Semantic search may identify passages describing VLAN setup even if the wording is different.

The application then combines the results.

```mermaid
flowchart TD
    A[User Query] --> B[Query Processing]

    B --> C[Keyword Search]
    B --> D[Query Embedding]

    D --> E[Vector Search]

    C --> F[Keyword Results]
    E --> G[Semantic Results]

    F --> H[Result Fusion]
    G --> H

    H --> I[Combined Ranked Results]
    I --> J[Optional Reranking]
    J --> K[Retrieved Context]
```

Hybrid search is particularly useful for technical documentation because users frequently combine natural-language questions with exact identifiers.

## 7. Combining Retrieval Results

Keyword search and vector search may produce different types of scores.

For example:

| Chunk | BM25 Score | Vector Score |
|---|---:|---:|
| Chunk A | 8.5 | 0.82 |
| Chunk B | 5.2 | 0.91 |
| Chunk C | 9.1 | 0.63 |

These scores cannot necessarily be added directly.

They may have different ranges and distributions.

Hybrid search therefore needs a method to combine rankings or normalized scores.

### 7.1 Weighted Score Fusion

One approach is to normalize the scores and combine them using weights.

A simplified formula is:

$$
S(d) = \alpha S_{keyword}(d) + (1-\alpha)S_{semantic}(d)
$$

Where:

- $S(d)$ is the combined score.
- $S_{keyword}(d)$ is the normalized keyword score.
- $S_{semantic}(d)$ is the normalized semantic score.
- $\alpha$ controls the relative importance of keyword search.

For example:

- A larger keyword weight may help exact model and error-code searches.
- A larger semantic weight may help natural-language questions.

Score normalization is important because raw scores from different retrieval systems may not be comparable.

### 7.2 Reciprocal Rank Fusion

Reciprocal Rank Fusion (RRF) combines ranked result lists rather than directly adding their raw scores.

A common formulation is:

$$
RRF(d) = \sum_{r \in R} \frac{1}{k + rank_r(d)}
$$

Where:

- $d$ is a document or chunk.
- $R$ is the set of ranking lists.
- $rank_r(d)$ is the position of the result in ranking list $r$.
- $k$ is a smoothing constant.

For example:

```text
Keyword Ranking:
1. Chunk A
2. Chunk B
3. Chunk C

Semantic Ranking:
1. Chunk B
2. Chunk D
3. Chunk A
```

Chunks A and B appear near the top in both result lists.

RRF can reward this agreement without requiring the two retrieval systems to use the same score scale.

### 7.3 Weighted Fusion vs. RRF

| Method | Input | Advantage | Limitation |
|---|---|---|---|
| Weighted Score Fusion | Normalized scores | Allows explicit control over retrieval weights | Requires suitable score normalization |
| RRF | Ranked result lists | Does not require comparable raw scores | Does not directly use score magnitude |

Both approaches can be useful. The best choice should be evaluated using actual search queries.

## 8. Metadata Filtering with Hybrid Search

Metadata filtering restricts retrieval to records that satisfy specific conditions.

For example:

```text
product_model = "WR3000"
document_type = "user_guide"
language = "en"
```

The application may apply filters before or during vector and keyword retrieval.

This helps prevent irrelevant records from entering the candidate set.

However, filters should be designed carefully.

If the user does not specify a product model and the application cannot infer one reliably, applying an incorrect filter may remove the correct answer.

A practical system should distinguish between:

- Explicitly specified filters.
- Filters derived from trusted conversation context.
- Filters that are uncertain and should not be applied automatically.

Access-control filters should always be enforced by the application.

## 9. Implementing a Simple Hybrid Retrieval Workflow

This section demonstrates how to combine a keyword search engine with vector retrieval.

The example uses:

- Chroma for vector search.
- BM25 through `rank-bm25` for keyword retrieval.
- Reciprocal Rank Fusion for combining results.

It is a learning example. A production system should use a persistent keyword index and carefully manage document updates.

### 9.1 Install Dependencies

```bash
pip install chromadb openai rank-bm25 python-dotenv
```

### 9.2 Prepare Documents

```python
documents = [
    {
        "id": "chunk-001",
        "text": (
            "To restore the WR3000 to factory settings, "
            "press and hold the Reset button."
        ),
        "metadata": {"product": "WR3000"}
    },
    {
        "id": "chunk-002",
        "text": (
            "Open the WR3000 VPN settings page "
            "to configure a VPN connection."
        ),
        "metadata": {"product": "WR3000"}
    },
    {
        "id": "chunk-003",
        "text": (
            "The WR1200 supports VLAN configuration "
            "through its network settings."
        ),
        "metadata": {"product": "WR1200"}
    }
]
```

### 9.3 Build a BM25 Index

```python
from rank_bm25 import BM25Okapi

tokenized_documents = [
    item["text"].lower().split()
    for item in documents
]

bm25 = BM25Okapi(tokenized_documents)


def keyword_search(query: str, top_k: int = 3):
    tokens = query.lower().split()

    scores = bm25.get_scores(tokens)

    ranked_indices = sorted(
        range(len(scores)),
        key=lambda index: scores[index],
        reverse=True
    )

    return [
        documents[index]["id"]
        for index in ranked_indices[:top_k]
        if scores[index] > 0
    ]
```

This simple tokenizer is intended for demonstration. Real search systems should use suitable tokenization, language processing, and handling of technical identifiers.

### 9.4 Implement Reciprocal Rank Fusion

```python
def reciprocal_rank_fusion(
    result_lists: list[list[str]],
    k: int = 60
) -> list[tuple[str, float]]:

    scores = {}

    for result_list in result_lists:
        for rank, document_id in enumerate(result_list, start=1):
            scores[document_id] = (
                scores.get(document_id, 0)
                + 1 / (k + rank)
            )

    return sorted(
        scores.items(),
        key=lambda item: item[1],
        reverse=True
    )
```

### 9.5 Combine the Results

```python
query = "How can I reset the WR3000?"

keyword_results = keyword_search(
    query,
    top_k=3
)

semantic_results = [
    "chunk-001",
    "chunk-002",
    "chunk-003"
]

combined_results = reciprocal_rank_fusion(
    [keyword_results, semantic_results]
)

for document_id, score in combined_results:
    print(document_id, score)
```

In a complete implementation, `semantic_results` should come from an actual vector database query using the query embedding.

The example demonstrates the fusion method rather than a complete production retrieval service.

## 10. When Should You Use Hybrid Search?

Hybrid search is especially useful when the knowledge base contains both natural-language explanations and exact technical identifiers.

Examples:

| User Query | Useful Retrieval Method |
|---|---|
| "How do I reset the router?" | Semantic search |
| "What does Error 651 mean?" | Keyword and semantic search |
| "Configure VLAN on WR3000" | Hybrid search with product filtering |
| "Firmware version 1.2.0 release notes" | Keyword search with version filtering |
| "Why is my Internet connection unstable?" | Semantic search and troubleshooting metadata |

A practical technical support system should generally evaluate hybrid retrieval rather than assuming that vector search alone is sufficient.

## 11. Common Hybrid Search Mistakes

### Mistake 1: Adding Raw Scores Directly

BM25 and vector similarity scores may have different scales.

**Better approach:** Normalize scores or use rank-based fusion.

### Mistake 2: Ignoring Product Metadata

Hybrid search can still return information from the wrong device.

**Better approach:** Apply reliable product and document filters.

### Mistake 3: Using Too Many Candidates

Retrieving too many results can increase reranking costs and introduce irrelevant content.

**Better approach:** Tune candidate counts based on evaluation.

### Mistake 4: Assuming Hybrid Search Always Improves Results

Combining two retrieval methods does not automatically improve precision.

**Better approach:** Compare keyword, semantic, and hybrid retrieval on the same evaluation dataset.

### Mistake 5: Using Inadequate Tokenization

Simple whitespace splitting may perform poorly with technical identifiers and languages such as Chinese.

**Better approach:** Use language-aware tokenization and test exact identifiers separately.

## 12. Key Takeaways

- Keyword search matches terms and is effective for exact identifiers.
- Semantic search compares the meanings represented by embeddings.
- Each method has different strengths and limitations.
- Hybrid search combines keyword and semantic retrieval.
- Weighted score fusion and RRF are common result-combination methods.
- Metadata filtering improves product-specific retrieval.
- Technical support systems often benefit from hybrid search.
- Retrieval strategies should be evaluated against real user questions.

## 13. Practical Exercises

### Exercise 1: Compare Search Methods

Create a collection of 20 technical documentation chunks.

Test at least ten questions using:

1. Keyword search.
2. Semantic search.
3. Hybrid search.

Compare which method retrieves the most relevant content.

### Exercise 2: Test Exact Identifiers

Create questions containing:

- Product model numbers
- Error codes
- Firmware versions
- Protocol names

Determine whether semantic search alone can retrieve the correct information.

### Exercise 3: Implement RRF

Implement Reciprocal Rank Fusion and combine two ranked result lists.

Change the ranking positions and observe how the final order changes.

### Exercise 4: Design a Retrieval Policy

Define when your technical support assistant should use:

- Keyword search.
- Semantic search.
- Hybrid search.
- Metadata filtering.

Explain your decisions.

## 14. Further Reading

- [Elasticsearch: BM25 Similarity](https://www.elastic.co/guide/en/elasticsearch/reference/current/index-modules-similarity.html)
- [OpenSearch: Hybrid Search](https://docs.opensearch.org/latest/vector-search/ai-search/hybrid-search/)
- [Qdrant: Hybrid Queries](https://qdrant.tech/documentation/search/hybrid-queries/)
- [Reciprocal Rank Fusion](https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf)
- [Pinecone: Hybrid Search](https://docs.pinecone.io/guides/search/hybrid-search)

## Next Lesson

**Lesson 7 — Retrieval Optimization and Reranking**

Learn how to improve retrieval precision and recall through query transformation, candidate selection, reranking, and context management.
