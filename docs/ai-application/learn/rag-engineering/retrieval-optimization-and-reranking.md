---
title: Retrieval Optimization and Reranking
sidebar_position: 7
---

# Retrieval Optimization and Reranking

## 1. Overview

Retrieval quality directly affects the quality of a RAG application's answers.

A system may have a well-maintained knowledge base and a capable LLM, but it can still produce incorrect answers if the retrieval component returns irrelevant, incomplete, or outdated information.

Basic retrieval often uses vector similarity or hybrid search to find candidate chunks. However, the initial ranking is not always optimal.

Retrieval optimization introduces additional techniques to improve the relevance and usefulness of retrieved content.

Common techniques include:

- Query rewriting
- Query expansion
- Metadata filtering
- Candidate retrieval
- Reranking
- Context compression
- Parent-document retrieval
- Duplicate removal

This lesson explains how these techniques work together.

## 2. Learning Objectives

By the end of this lesson, you should be able to:

- Explain precision and recall in retrieval.
- Identify common retrieval failure patterns.
- Apply query rewriting and expansion.
- Understand candidate retrieval and reranking.
- Compare bi-encoder and cross-encoder models.
- Explain context compression and deduplication.
- Design an optimized retrieval workflow.

## 3. Why Does Retrieval Need Optimization?

Consider a user asking:

```text
How do I configure VLAN on the WR3000?
```

The knowledge base contains:

1. WR3000 User Guide — VLAN configuration.
2. WR1200 User Guide — VLAN configuration.
3. WR3000 User Guide — WAN configuration.
4. GS1024E User Guide — VLAN configuration.
5. WR3000 FAQ — Network configuration.

A basic semantic search may return several documents about VLAN, including content for other products.

The results may be semantically relevant but not sufficiently specific.

This creates several problems:

- The correct document may not rank first.
- Results may include content from unrelated models.
- Important details may be missing.
- Duplicate chunks may occupy the top results.
- Irrelevant context may confuse the LLM.

Retrieval optimization attempts to reduce these problems before the content reaches the generation stage.

## 4. Precision and Recall

Two important retrieval metrics are precision and recall.

### 4.1 Precision

Precision measures how many retrieved results are relevant.

$$
Precision = \frac{Relevant\ Retrieved}{Total\ Retrieved}
$$

Example:

The system retrieves 10 chunks, and 8 are relevant.

$$
Precision = \frac{8}{10} = 0.8
$$

Higher precision means fewer irrelevant results.

### 4.2 Recall

Recall measures how many of the relevant available results were successfully retrieved.

$$
Recall = \frac{Relevant\ Retrieved}{Total\ Relevant}
$$

Example:

The knowledge base contains 10 relevant chunks, but the system retrieves only 6.

$$
Recall = \frac{6}{10} = 0.6
$$

Higher recall means fewer relevant results are missed.

### 4.3 Precision vs. Recall

| Situation | Precision | Recall |
|---|---|---|
| Many relevant results, few irrelevant results | High | Depends on coverage |
| Few results, but all are relevant | High | May be low |
| Many results, including irrelevant content | May be low | May be high |
| Correct information is consistently missed | May be high | Low |

A retrieval system must balance both metrics.

For example, a troubleshooting assistant may need high recall to avoid missing critical diagnostic information. A concise question-answering system may prioritize precision to reduce irrelevant context.

## 5. Query Optimization

The user's original question is not always the best search query.

Users may:

- Use ambiguous wording.
- Omit the product model.
- Use informal terminology.
- Refer to something mentioned earlier.
- Ask multiple questions in one sentence.

Query optimization transforms the original question into a form that is easier to search.

### 5.1 Query Rewriting

Query rewriting generates a clearer version of the user's question.

Example:

```text
Original:
How do I change it?

Conversation Context:
The user previously asked about the WR3000 Wi-Fi password.

Rewritten:
How do I change the Wi-Fi password on the WR3000 router?
```

The rewritten query contains more explicit information.

A rewriting component can use an LLM or deterministic application logic.

The rewriting process should preserve the original intent and avoid inventing missing details.

### 5.2 Query Expansion

Query expansion adds related terms to improve retrieval coverage.

Example:

```text
Original:
router reset

Expanded:
router reset, factory reset, restore defaults,
reset button, restore factory settings
```

Expansion may help keyword search find documents that use different terminology.

However, excessive expansion can introduce unrelated results.

### 5.3 Multi-Query Retrieval

Multi-query retrieval generates several alternative search queries from one user question.

Example:

```text
Original:
How do I restore my router to factory settings?

Query 1:
How do I reset the router?

Query 2:
How can I restore default configuration?

Query 3:
Where is the Reset button and how long should I press it?
```

The system retrieves results for each query and combines them.

This can improve recall, but it may also increase retrieval cost and produce duplicate results.

### 5.4 Query Decomposition

Complex questions may contain multiple information requirements.

Example:

```text
What is the difference between router mode and AP mode,
and how do I switch the WR3000 to AP mode?
```

The application can decompose this into:

1. What is the difference between router mode and AP mode?
2. How do I switch the WR3000 to AP mode?

Each sub-question can be retrieved separately.

The results are then combined for answer generation.

Query decomposition is useful for multi-part questions, but unnecessary decomposition can add latency.

## 6. Candidate Retrieval

Candidate retrieval is the first stage of a two-stage retrieval architecture.

Its purpose is to retrieve a relatively large set of potentially relevant chunks.

For example:

```text
User Query
    |
    v
Initial Retrieval
    |
    +-- Candidate 1
    +-- Candidate 2
    +-- Candidate 3
    +-- ...
    +-- Candidate 50
```

The initial retriever may use:

- Vector similarity search
- BM25 keyword search
- Hybrid search
- Metadata filtering

The objective is to achieve sufficient recall without making the candidate set unnecessarily large.

The candidate set is then passed to a reranker.

## 7. What Is Reranking?

Reranking is a second-stage ranking process that evaluates the relevance of initially retrieved candidates more carefully.

The initial retriever identifies possible matches.

The reranker compares each candidate with the query and produces a new relevance ranking.

Example:

**Initial Retrieval**

| Rank | Retrieved Content |
|---:|---|
| 1 | WR1200 VLAN configuration |
| 2 | WR3000 WAN configuration |
| 3 | WR3000 VLAN configuration |
| 4 | GS1024E VLAN configuration |

**After Reranking**

| Rank | Retrieved Content |
|---:|---|
| 1 | WR3000 VLAN configuration |
| 2 | WR1200 VLAN configuration |
| 3 | GS1024E VLAN configuration |
| 4 | WR3000 WAN configuration |

The reranker identifies the passage that best matches the complete question.

In a real application, product metadata filters should also be applied. Reranking is not a replacement for access control or reliable product filtering.

## 8. Bi-Encoder vs. Cross-Encoder

Two common model architectures are used in retrieval and reranking.

### 8.1 Bi-Encoder

A bi-encoder encodes the query and document separately.

```mermaid
flowchart TD
    A[Query] --> B[Query Encoder]
    C[Document] --> D[Document Encoder]
    B --> E[Query Vector]
    D --> F[Document Vector]
    E --> G[Similarity Calculation]
    F --> G
    G --> H[Relevance Score]
```

Advantages:

- Efficient for large document collections.
- Document embeddings can be generated in advance.
- Suitable for vector indexing and initial retrieval.

Limitations:

- Query and document are encoded independently.
- Some detailed relationships between the query and document may not be captured.

### 8.2 Cross-Encoder

A cross-encoder receives the query and candidate document together.

```mermaid
flowchart TD
    A[Query] --> C[Cross-Encoder]
    B[Candidate Document] --> C
    C --> D[Relevance Score]
```

The model evaluates the relationship between the two inputs jointly.

Advantages:

- Can produce more precise relevance judgments.
- Considers detailed interactions between query and document text.
- Useful for reranking a limited candidate set.

Limitations:

- More computationally expensive.
- Each query-document pair requires model inference.
- Not suitable for comparing every document in a very large collection.

### 8.3 Comparison

| Dimension | Bi-Encoder | Cross-Encoder |
|---|---|---|
| Input | Query and document encoded separately | Query and document processed together |
| Search efficiency | High | Lower |
| Document precomputation | Supported | Generally not used in the same way |
| Typical role | Initial retrieval | Reranking |
| Best use | Large candidate collections | Smaller candidate sets |

A common architecture uses a bi-encoder for initial retrieval and a cross-encoder for reranking.

## 9. A Two-Stage Retrieval Architecture

```mermaid
flowchart TD
    A[User Query] --> B[Query Processing]
    B --> C[Initial Retrieval]
    D[(Vector and Keyword Indexes)] --> C
    C --> E[Candidate Set]
    E --> F[Reranker]
    F --> G[Top Relevant Chunks]
    G --> H[Context Optimization]
    H --> I[LLM]
    A --> I
    I --> J[Final Answer]
```

The initial retriever prioritizes efficiency and candidate coverage.

The reranker prioritizes relevance.

The context optimization stage selects and organizes the information that will be sent to the LLM.

## 10. Context Optimization

Retrieval results may contain more text than the LLM needs.

Context optimization prepares the selected content for generation.

### 10.1 Deduplication

Different chunks may contain repeated information.

For example:

```text
Chunk A:
The Reset button restores factory settings.

Chunk B:
Press the Reset button to restore factory defaults.
```

The two chunks may provide nearly identical information.

Deduplication removes unnecessary repetition.

Possible methods include:

- Exact text matching
- Hash-based duplicate detection
- Similarity-based duplicate detection
- Source and section comparison

### 10.2 Context Compression

Context compression reduces the amount of retrieved information while preserving relevant details.

For example, a long troubleshooting section may contain:

- Background information
- Several possible causes
- Diagnostic procedures
- Resolution steps
- Unrelated notes

If the question asks only how to check a WAN connection, the application may retain the relevant diagnostic steps and omit unrelated material.

Compression should not remove warnings, prerequisites, conditions, or other details needed to perform an operation safely.

### 10.3 Parent-Document Retrieval

A system may retrieve a small child chunk but provide a larger parent section to the LLM.

Example:

```text
Retrieved Child:
"Select AP Mode from the Operation Mode menu."

Parent Section:
"Change the router's operation mode"

1. Log in to the web interface.
2. Open System Settings.
3. Select Operation Mode.
4. Select AP Mode.
5. Save the settings.
```

The child chunk helps identify the relevant location. The parent section provides the surrounding procedure.

### 10.4 Context Ordering

The order of retrieved chunks can affect how the LLM uses them.

A practical strategy is to:

1. Put the most relevant evidence first.
2. Keep related passages together.
3. Preserve source labels.
4. Avoid unnecessary duplication.
5. Include conflicting evidence when it is important to the answer.

The application should not hide meaningful contradictions simply to make the context appear consistent.

## 11. A Simple Retrieval Optimization Workflow

The following example demonstrates the logic of a retrieval pipeline without tying it to a specific reranking provider.

```python
def retrieve_and_prepare(
    query: str,
    retriever,
    reranker,
    top_k: int = 5,
    candidate_k: int = 30
):
    candidates = retriever.search(
        query=query,
        top_k=candidate_k
    )

    ranked_results = reranker.rank(
        query=query,
        documents=candidates
    )

    selected = ranked_results[:top_k]

    return selected
```

The `retriever` and `reranker` objects represent application components that must be implemented or supplied by a framework.

A more complete workflow should also include:

- Query rewriting when necessary.
- Product and permission filters.
- Duplicate removal.
- Context token limits.
- Source metadata preservation.
- Logging and evaluation.

## 12. Retrieval Optimization for Technical Documentation

Different question types benefit from different retrieval strategies.

| Query Type | Recommended Techniques |
|---|---|
| Exact error code | Keyword search and metadata filtering |
| Product-specific configuration | Hybrid search and product filtering |
| General how-to question | Semantic search and reranking |
| Multi-part technical question | Query decomposition |
| Follow-up question | Conversation-aware query rewriting |
| Firmware-specific question | Version filtering and keyword search |
| Troubleshooting question | Hybrid retrieval and context expansion |

For the AI Technical Support Assistant, the application should identify the product model and relevant document version whenever possible.

A semantically similar answer for another model is not necessarily a correct answer.

## 13. Common Retrieval Optimization Mistakes

### Mistake 1: Increasing Top-K Without Evaluation

More results do not always produce better answers.

**Better approach:** Evaluate candidate counts using precision, recall, and answer quality.

### Mistake 2: Treating Reranking as a Substitute for Filtering

A reranker may still rank an incorrect product document highly.

**Better approach:** Apply reliable product and access-control filters before or during retrieval.

### Mistake 3: Overusing Query Expansion

Too many expanded terms can reduce precision.

**Better approach:** Generate targeted alternatives and evaluate them.

### Mistake 4: Compressing Away Important Conditions

Removing warnings or prerequisites can make instructions incomplete.

**Better approach:** Preserve operational constraints and safety-related information.

### Mistake 5: Ignoring Retrieval Latency

Multiple query rewrites, searches, and reranking calls can slow down the application.

**Better approach:** Measure latency at each stage and add complexity only when it improves results enough to justify the cost.

## 14. Key Takeaways

- Retrieval optimization improves the relevance and completeness of retrieved content.
- Precision measures the proportion of retrieved results that are relevant.
- Recall measures the proportion of relevant content successfully retrieved.
- Query rewriting, expansion, and decomposition can improve search coverage.
- Initial retrieval produces candidate chunks.
- Reranking improves the ordering of those candidates.
- Bi-encoders are efficient for initial retrieval.
- Cross-encoders are useful for reranking smaller candidate sets.
- Deduplication, compression, and parent-document retrieval improve context quality.
- Retrieval optimization must be evaluated using real application queries.

## 15. Practical Exercises

### Exercise 1: Identify Retrieval Problems

Create five user questions and inspect the top ten retrieval results for each.

Classify the problems as:

- Irrelevant results
- Missing results
- Wrong product
- Duplicate content
- Incomplete context

### Exercise 2: Compare Initial Retrieval and Reranking

Use a set of candidate chunks.

Rank them using vector similarity, then manually or programmatically rerank them based on query relevance.

Compare the top results.

### Exercise 3: Test Query Rewriting

Create five ambiguous follow-up questions.

Use conversation context to rewrite each question.

Compare retrieval results before and after rewriting.

### Exercise 4: Design a Retrieval Pipeline

Design a pipeline for the following question:

"Does the WR3000 support VLAN, and how do I enable it?"

Include query processing, metadata filtering, candidate retrieval, reranking, and context preparation.

## 16. Further Reading

- [Sentence Transformers: Cross-Encoder](https://www.sbert.net/examples/cross_encoder/applications/README.html)
- [Cohere: Rerank](https://docs.cohere.com/docs/rerank)
- [LangChain: Retrieval](https://docs.langchain.com/oss/python/langchain/retrieval)
- [LlamaIndex Documentation](https://docs.llamaindex.ai/)
- [Qdrant: Search and Reranking](https://qdrant.tech/documentation/)

## Next Lesson

**Lesson 8 — RAG Evaluation and Optimization**

Learn how to measure retrieval quality, evaluate generated answers, identify failure patterns, and improve a RAG application systematically.
