---
title: Semantic Search, Keyword Search and Hybrid Retrieval
sidebar_position: 3
---

# Semantic Search, Keyword Search and Hybrid Retrieval

## 1. Overview

A knowledge system needs an effective way to find relevant information when users submit questions or search queries.

There are several approaches to information retrieval:

- Keyword search identifies content containing matching words or terms.
- Semantic search identifies content with meaning similar to the query.
- Hybrid retrieval combines keyword and semantic search to improve coverage and relevance.

Each approach has different strengths.

For example, consider the following user query:

> How do I improve my Wi-Fi coverage?

A document might contain:

> Configure the range extender to eliminate weak-signal areas.

A keyword search may fail to identify the document because the wording is different.

Semantic search may recognize that the two passages express related meanings.

However, consider another query:

> What is the default IP address of the WR5000?

In this case, exact terms such as "WR5000" and a specific IP address are important. Keyword search can be particularly effective.

A hybrid retrieval system combines these approaches to handle both semantic questions and exact technical searches.

## 2. Learning Objectives

By the end of this lesson, you should be able to:

- Explain information retrieval and its role in knowledge engineering.
- Understand keyword search and inverted indexes.
- Explain semantic search and vector similarity.
- Compare lexical and semantic retrieval.
- Understand hybrid retrieval architectures.
- Learn how ranking and reranking work.
- Understand common retrieval evaluation metrics.
- Build a basic hybrid search workflow.

## 3. Core Concepts

### 3.1 Information Retrieval

Information retrieval (IR) is the process of finding relevant information from a collection of data in response to a query.

A typical retrieval system contains:

1. A searchable collection of documents or chunks.
2. An indexing process.
3. A query-processing component.
4. A retrieval algorithm.
5. A ranking mechanism.
6. A result-delivery component.

In a knowledge engineering platform, retrieval usually operates on processed document chunks rather than entire source files.

```mermaid
flowchart TD
    A[Document Collection] --> B[Processing and Chunking]
    B --> C[Indexing]
    D[User Query] --> E[Query Processing]
    C --> F[Retrieval Engine]
    E --> F
    F --> G[Ranking]
    G --> H[Retrieved Results]
```

The objective is not simply to find documents containing similar words. It is to return information that is relevant to the user's actual information need.

## 4. Keyword Search

### 4.1 What Is Keyword Search?

Keyword search retrieves content based on matching terms in the query and indexed documents.

For example:

```text
Query:
WR5000 firmware update

Matching document:
How to update the firmware of the WR5000 router.
```

The system identifies relevant documents based on shared terms and their relevance scores.

Keyword search is widely used in:

- Website search.
- Product documentation.
- Enterprise search.
- E-commerce search.
- Technical support systems.
- Log and error-message search.

### 4.2 Inverted Index

Most full-text search systems use an inverted index to locate documents containing specific terms.

An inverted index maps terms to the documents or records in which they appear.

Example:

```text
Term             Document IDs
--------------------------------
WR5000           doc_001, doc_004
firmware         doc_001, doc_002
IPv6             doc_003, doc_004
WAN              doc_002, doc_003
```

When a user searches for "WR5000 firmware", the search engine can identify documents containing these terms.

The inverted index avoids scanning the complete document collection for every query.

### 4.3 Tokenization and Text Analysis

Before indexing, search engines often process text through an analysis pipeline.

Common operations include:

- Tokenization.
- Lowercasing.
- Stop-word removal.
- Stemming.
- Lemmatization.
- Synonym expansion.

For example:

```text
Original:
"Configuring the routers"

Possible tokens:
["configuring", "routers"]
```

Depending on the analyzer:

```text
After normalization:
["configure", "router"]
```

The exact processing depends on the search engine and language configuration.

For technical documentation, aggressive normalization can be harmful.

Terms such as the following should be handled carefully:

- WR5000
- IPv6
- Wi-Fi 7
- 802.11be
- VLAN 100
- 192.168.10.1

A search analyzer should preserve identifiers and technical expressions when they are important for retrieval.

### 4.4 TF-IDF

TF-IDF stands for Term Frequency–Inverse Document Frequency.

It is a statistical method for estimating how important a term is to a document relative to a document collection.

The basic idea is:

- A term appearing frequently in a document may be important to that document.
- A term appearing in almost every document is less useful for distinguishing one document from another.

A simplified formula is:

$$
TFIDF(t,d)=TF(t,d)\times IDF(t)
$$

Where:

- $t$ is a term.
- $d$ is a document.
- $TF$ measures term frequency.
- $IDF$ measures how rare the term is across the collection.

TF-IDF is useful for understanding traditional information retrieval, although many modern search engines use more advanced ranking methods.

### 4.5 BM25

BM25 is a widely used lexical ranking algorithm.

It improves on basic term-frequency approaches by considering factors such as:

- How often a query term appears in a document.
- How common the term is across the collection.
- Document length.
- Term-frequency saturation.

A simplified BM25 formula is:

$$
BM25(D,Q)=
\sum_{t \in Q}
IDF(t)
\cdot
\frac{f(t,D)(k_1+1)}
{f(t,D)+k_1\left(1-b+b\frac{|D|}{avgdl}\right)}
$$

Where:

- $D$ is a document.
- $Q$ is the query.
- $f(t,D)$ is the frequency of term $t$ in document $D$.
- $|D|$ is the document length.
- $avgdl$ is the average document length.
- $k_1$ and $b$ are ranking parameters.

BM25 is commonly used in search engines such as Elasticsearch and OpenSearch.

Its main strength is matching important query terms against relevant document content.

## 5. Semantic Search

### 5.1 What Is Semantic Search?

Semantic search retrieves information based on meaning rather than relying exclusively on exact word matches.

It typically uses embedding models to represent queries and documents as vectors.

The system compares the query vector with stored document vectors and retrieves the most similar results.

Example:

```text
Query:
How can I extend my wireless network?

Document:
Set up a range extender to improve Wi-Fi coverage.
```

The wording is different, but the meanings are related.

A semantic search system may identify the document even without exact keyword overlap.

### 5.2 Semantic Retrieval Workflow

```mermaid
flowchart TD
    A[User Query] --> B[Query Embedding]
    B --> C[Query Vector]
    C --> D[Vector Search]
    D --> E[Similarity Ranking]
    E --> F[Retrieved Chunks]
```

The workflow is:

1. Receive the user query.
2. Generate an embedding for the query.
3. Compare the query vector with stored document vectors.
4. Rank candidate chunks by similarity.
5. Return the most relevant results.

### 5.3 Strengths of Semantic Search

Semantic search is useful when:

- Users express ideas differently from the source documents.
- Questions are written in natural language.
- The knowledge base contains synonyms and paraphrases.
- The system needs to retrieve conceptually related passages.
- Exact keyword overlap is insufficient.

### 5.4 Limitations of Semantic Search

Semantic search also has limitations.

**Exact identifier matching**

A query containing a model number, serial number, or error code may require exact lexical matching.

**Similar but unrelated concepts**

Two passages may discuss related technologies without answering the same question.

**Domain terminology**

An embedding model may not understand specialized abbreviations or product terminology.

**Numerical values**

Exact specifications such as IP addresses, port numbers, and network speeds may not be reliably handled by semantic similarity alone.

Semantic search should therefore not be treated as a universal replacement for keyword search.

## 6. Keyword Search vs. Semantic Search

| Dimension | Keyword Search | Semantic Search |
|---|---|---|
| Matching principle | Exact or analyzed terms | Vector similarity |
| Query understanding | Primarily lexical | Meaning-oriented |
| Synonym handling | Requires configured synonyms or expansion | Often handles related wording |
| Exact identifiers | Usually strong | May be less reliable |
| Technical terminology | Strong when indexed correctly | Depends on embedding quality |
| Infrastructure | Inverted index | Vector index |
| Main limitation | Vocabulary mismatch | Similarity does not guarantee relevance |

The two methods are complementary.

A technical knowledge platform often benefits from using both.

## 7. Hybrid Retrieval

### 7.1 What Is Hybrid Retrieval?

Hybrid retrieval combines keyword search and semantic search.

The purpose is to capture the strengths of both retrieval methods.

For example, a query might contain:

- A product identifier that requires exact matching.
- A natural-language question that requires semantic understanding.

A hybrid retrieval system can search using both methods and combine their candidate results.

```mermaid
flowchart TD
    A[User Query] --> B[Query Processing]
    B --> C[Keyword Search]
    B --> D[Semantic Search]
    C --> E[Keyword Results]
    D --> F[Vector Results]
    E --> G[Result Fusion]
    F --> G
    G --> H[Optional Reranking]
    H --> I[Final Retrieved Chunks]
```

### 7.2 Reciprocal Rank Fusion (RRF)

One common method for combining retrieval results is Reciprocal Rank Fusion.

RRF combines rankings from multiple search systems without requiring their original scores to use the same scale.

A simplified formula is:

$$
RRF(d)=
\sum_{r \in R}
\frac{1}{k+rank_r(d)}
$$

Where:

- $d$ is a document.
- $R$ is the set of ranking lists.
- $rank_r(d)$ is the position of document $d$ in ranking list $r$.
- $k$ is a constant used to reduce the influence of lower-ranked results.

For example:

**Keyword results**

| Document | Rank |
|---|---:|
| Chunk A | 1 |
| Chunk B | 2 |
| Chunk C | 3 |

**Semantic results**

| Document | Rank |
|---|---:|
| Chunk C | 1 |
| Chunk A | 2 |
| Chunk D | 3 |

RRF combines these rankings and rewards documents that appear near the top of multiple result lists.

This is useful when lexical and vector search return scores that are not directly comparable.

### 7.3 Weighted Score Fusion

Another approach combines normalized or calibrated retrieval scores.

For example:

$$
Score(d)=
\alpha \cdot S_kw(d)
+
(1-\alpha)\cdot S_sem(d)
$$

Where:

- $S_kw$ is the keyword retrieval score.
- $S_sem$ is the semantic retrieval score.
- $\alpha$ controls the relative contribution of each method.

The two scores must be made meaningfully comparable before combining them.

A simple weighted sum of raw BM25 scores and cosine similarities may produce misleading rankings because the scores can have very different distributions and scales.

### 7.4 Choosing a Fusion Strategy

| Method | Principle | Consideration |
|---|---|---|
| Reciprocal Rank Fusion | Combines result positions | Does not require matching score scales |
| Weighted Score Fusion | Combines retrieval scores | Requires score normalization or calibration |
| Reranking | Re-evaluates candidate relevance | Adds processing cost and latency |

RRF is a practical starting point for hybrid retrieval. Weighted fusion can be useful when score behavior has been evaluated and tuned.

## 8. Reranking

### 8.1 What Is Reranking?

Reranking is a second-stage process that evaluates an initial set of retrieved candidates and reorders them based on relevance to the query.

A typical retrieval architecture has two stages:

**First stage: Candidate retrieval**

- Search a large collection efficiently.
- Return a relatively broad set of candidates.

**Second stage: Reranking**

- Evaluate query-document relevance more carefully.
- Reorder the candidates.
- Return the strongest results.

```mermaid
flowchart TD
    A[User Query] --> B[Initial Retrieval]
    B --> C[Candidate Set]
    C --> D[Reranking Model]
    D --> E[Relevance Scores]
    E --> F[Top Results]
```

### 8.2 Cross-Encoder Reranking

A cross-encoder receives the query and candidate passage together and predicts their relevance.

For example:

```text
Query:
How do I configure IPv6?

Candidate:
Open Network Settings and select IPv6 as the WAN connection type.
```

The model evaluates the relationship between the query and passage jointly.

Compared with independent embeddings, cross-encoders can provide more detailed relevance judgments, but they are generally more expensive to run over large collections.

Therefore, they are commonly used after an initial retrieval stage has reduced the candidate set.

### 8.3 When to Use Reranking

Reranking is useful when:

- Initial retrieval returns many similar passages.
- The knowledge base contains overlapping topics.
- Search precision is important.
- Hybrid search results need further refinement.
- The system can accept additional processing latency.

Reranking is not always necessary. Small collections or low-latency applications may work well with a simpler retrieval pipeline.

## 9. Practical Implementation

### 9.1 Keyword Search with BM25

The following example uses `rank-bm25` to demonstrate lexical ranking.

Install:

```bash
pip install rank-bm25
```

Code:

```python
from rank_bm25 import BM25Okapi

documents = [
    "Configure the router to improve wireless coverage.",
    "Set up IPv6 in the network settings.",
    "Update the router firmware.",
    "Connect the range extender to the main router."
]

tokenized_documents = [
    document.lower().split()
    for document in documents
]

bm25 = BM25Okapi(tokenized_documents)

query = "router firmware update"
tokenized_query = query.lower().split()

scores = bm25.get_scores(tokenized_query)

ranked_results = sorted(
    zip(scores, documents),
    reverse=True
)

for score, document in ranked_results:
    print(round(float(score), 4), document)
```

This is a basic demonstration. Production search systems need more careful text analysis, tokenization, field configuration, and ranking evaluation.

### 9.2 Semantic Search

The following example uses Sentence Transformers and cosine similarity.

```python
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

model = SentenceTransformer(
    "sentence-transformers/all-MiniLM-L6-v2"
)

documents = [
    "Configure the router to improve wireless coverage.",
    "Set up IPv6 in the network settings.",
    "Update the router firmware.",
    "Connect the range extender to the main router."
]

query = "How can I extend my Wi-Fi coverage?"

document_vectors = model.encode(documents)
query_vector = model.encode([query])

scores = cosine_similarity(
    query_vector,
    document_vectors
)[0]

ranked_results = sorted(
    zip(scores, documents),
    reverse=True
)

for score, document in ranked_results:
    print(round(float(score), 4), document)
```

This example performs semantic retrieval over a small in-memory collection.

### 9.3 Combine Keyword and Semantic Results with RRF

The following example demonstrates result fusion.

```python
def reciprocal_rank_fusion(
    ranking_lists,
    k=60
):
    scores = {}

    for ranking in ranking_lists:
        for rank, document_id in enumerate(ranking, start=1):
            scores[document_id] = (
                scores.get(document_id, 0)
                + 1 / (k + rank)
            )

    return sorted(
        scores.items(),
        key=lambda item: item[1],
        reverse=True
    )


keyword_ranking = [
    "chunk_001",
    "chunk_003",
    "chunk_002"
]

semantic_ranking = [
    "chunk_002",
    "chunk_001",
    "chunk_004"
]

results = reciprocal_rank_fusion([
    keyword_ranking,
    semantic_ranking
])

for document_id, score in results:
    print(document_id, round(score, 6))
```

The function combines two ranked lists and produces a fused ranking.

For a production implementation, document identifiers must be consistent across retrieval systems. Duplicate chunks should be handled deliberately, and the fusion parameters should be evaluated.

## 10. Retrieval Evaluation

A retrieval system should be evaluated using representative queries and documents.

The goal is to determine whether the system returns relevant evidence, not simply whether it produces a plausible-looking result.

### 10.1 Recall@K

Recall@K measures how many of the known relevant results appear in the top K retrieved results.

$$
Recall@K=
\frac{\text{Relevant results in top K}}
{\text{Total relevant results}}
$$

Example:

- There are 5 relevant chunks.
- The system retrieves 3 of them in the top 5.

$$
Recall@5=\frac{3}{5}=0.6
$$

Higher recall means the system retrieves a larger proportion of the known relevant information.

### 10.2 Precision@K

Precision@K measures the proportion of retrieved results that are relevant.

$$
Precision@K=
\frac{\text{Relevant results in top K}}
{K}
$$

Example:

- The system retrieves 5 chunks.
- 4 are relevant.

$$
Precision@5=\frac{4}{5}=0.8
$$

Higher precision means fewer irrelevant results appear in the retrieved set.

### 10.3 Mean Reciprocal Rank (MRR)

MRR evaluates how highly the first relevant result appears across a set of queries.

$$
MRR=
\frac{1}{|Q|}
\sum_{i=1}^{|Q|}
\frac{1}{rank_i}
$$

Where:

- $Q$ is the set of queries.
- $rank_i$ is the rank of the first relevant result for query $i$.

If the first relevant result is ranked first, the reciprocal rank is 1. If it is ranked fourth, the reciprocal rank is 0.25.

### 10.4 Normalized Discounted Cumulative Gain (NDCG)

NDCG evaluates ranking quality while considering graded relevance.

For example, a result may be:

- Highly relevant.
- Partially relevant.
- Irrelevant.

NDCG rewards systems that place highly relevant results near the top of the ranking.

It is useful when relevance is not simply binary.

### 10.5 Retrieval Evaluation Dataset

A practical evaluation dataset may look like this:

| Query | Relevant Chunk IDs |
|---|---|
| How do I configure IPv6? | chunk_012, chunk_018 |
| How do I update firmware? | chunk_021 |
| How can I extend Wi-Fi coverage? | chunk_005, chunk_009 |
| What is the WR5000 WAN port speed? | chunk_031 |

Each query should have a set of reviewed relevant passages.

The same dataset can be used to compare:

- Keyword retrieval.
- Semantic retrieval.
- Hybrid retrieval.
- Different embedding models.
- Different chunking strategies.
- Different reranking configurations.

This makes retrieval optimization more systematic.

## 11. Designing a Hybrid Retrieval Architecture

A practical hybrid retrieval system may contain the following components:

```mermaid
flowchart TD
    A[User Query] --> B[Query Preprocessing]
    B --> C[Keyword Search Engine]
    B --> D[Query Embedding Model]
    D --> E[Vector Database]

    C --> F[Keyword Candidates]
    E --> G[Semantic Candidates]

    F --> H[Result Fusion]
    G --> H

    H --> I[Metadata and Permission Filtering]
    I --> J[Optional Reranking]
    J --> K[Final Retrieved Chunks]
    K --> L[Application or RAG Generation]
```

The architecture can be extended with:

- Query rewriting.
- Synonym expansion.
- Entity-based filtering.
- Access-control checks.
- Deduplication.
- Parent-chunk retrieval.
- Citation and source tracking.

The retrieval system should preserve source identifiers so that downstream applications can provide citations and verify the information used to generate an answer.

## 12. Common Challenges

### 12.1 Poor Keyword Matching

Users may use different terminology from the source documents.

Possible improvements include synonym dictionaries, query expansion, and semantic retrieval.

### 12.2 Weak Semantic Relevance

Embedding models may retrieve conceptually related but incorrect passages.

Evaluate embedding models with domain-specific queries and add reranking where appropriate.

### 12.3 Inconsistent Score Scales

BM25 and vector similarity scores are not necessarily comparable.

Use rank fusion or carefully calibrated score normalization.

### 12.4 Duplicate Results

Keyword and semantic search may return the same or overlapping chunks.

Deduplicate by stable chunk identifiers and consider merging adjacent chunks when appropriate.

### 12.5 Incorrect Metadata Filtering

A relevant passage may be excluded because its metadata is incomplete or inconsistent.

Validate metadata and test filters as part of retrieval evaluation.

### 12.6 Excessive Retrieval Latency

Multiple search stages and reranking models can increase response time.

Optimize candidate counts, index configuration, caching, and model selection.

### 12.7 Retrieval of Outdated Information

Search indexes may contain obsolete document versions.

Use document status, version metadata, and lifecycle management to ensure that only applicable content is returned.

## 13. Key Takeaways

- Information retrieval finds relevant content in a knowledge collection.
- Keyword search uses lexical matching and inverted indexes.
- BM25 is a widely used keyword-ranking algorithm.
- Semantic search uses embeddings to retrieve conceptually related content.
- Keyword and semantic search have complementary strengths.
- Hybrid retrieval combines multiple search methods.
- Reciprocal Rank Fusion is a practical approach for combining ranked lists.
- Reranking can improve the ordering of retrieved candidates.
- Recall@K, Precision@K, MRR, and NDCG help evaluate retrieval quality.
- Reliable retrieval requires source traceability, metadata filtering, and ongoing evaluation.

## 14. Further Reading

- [Elasticsearch: Full-Text Search](https://www.elastic.co/guide/en/elasticsearch/reference/current/full-text-search.html)
- [OpenSearch: Search](https://docs.opensearch.org/latest/search-plugins/)
- [Okapi BM25 — Information Retrieval](https://en.wikipedia.org/wiki/Okapi_BM25)
- [Sentence Transformers: Semantic Search](https://sbert.net/examples/sentence_transformer/applications/semantic-search/)
- [Qdrant: Hybrid Queries](https://qdrant.tech/documentation/)
- [Pinecone: Hybrid Search](https://www.pinecone.io/learn/hybrid-search/)
- [Stanford Information Retrieval Book](https://nlp.stanford.edu/IR-book/)





