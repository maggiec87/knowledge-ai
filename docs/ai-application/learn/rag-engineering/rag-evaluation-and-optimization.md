---
title: RAG Evaluation and Optimization
sidebar_position: 8
---

# RAG Evaluation and Optimization

## 1. Overview

A RAG application may appear to work correctly during a demonstration but perform poorly when users ask real questions.

For example:

- It retrieves the wrong product manual.
- It misses an important troubleshooting step.
- It generates an answer that is not supported by the retrieved documents.
- It provides outdated information.
- It returns a correct answer without a verifiable source.
- It fails when a question contains multiple requirements.

To build a reliable RAG application, developers need a systematic evaluation process.

RAG evaluation measures different stages of the system, including:

1. Retrieval quality.
2. Context relevance.
3. Answer correctness.
4. Grounding in retrieved evidence.
5. Response relevance.
6. Operational performance.

This lesson introduces evaluation datasets, metrics, testing methods, and optimization workflows.

## 2. Learning Objectives

By the end of this lesson, you should be able to:

- Explain why RAG evaluation is necessary.
- Build a basic RAG evaluation dataset.
- Measure retrieval precision and recall.
- Understand common RAG evaluation metrics.
- Evaluate answer correctness and faithfulness.
- Compare automated and human evaluation.
- Identify common RAG failure patterns.
- Create a systematic optimization workflow.

## 3. Why Is RAG Evaluation Necessary?

RAG quality depends on several connected components.

A simplified system can be represented as:

```text
Documents
   |
   v
Document Processing
   |
   v
Embeddings and Indexing
   |
   v
Retrieval
   |
   v
Context Construction
   |
   v
LLM Generation
   |
   v
Final Answer
```

A problem in an earlier stage can affect all later stages.

For example:

- Poor parsing may remove a critical table.
- Poor chunking may separate a warning from its procedure.
- Poor embeddings may produce irrelevant search results.
- Poor retrieval may select a document for the wrong product.
- Poor prompt instructions may allow unsupported claims.
- Poor answer generation may misinterpret correct evidence.

Evaluating only the final answer makes it difficult to identify the actual source of failure.

A good evaluation strategy measures the important stages separately.

## 4. Build a RAG Evaluation Dataset

### 4.1 What Is an Evaluation Dataset?

An evaluation dataset is a collection of test questions and expected results used to measure application performance.

For a RAG system, each test case may include:

- User question
- Expected answer
- Relevant source documents
- Relevant document chunks
- Product model
- Expected answer behavior
- Whether the system should refuse or report insufficient information

Example:

```json
{
  "question": "How do I reset the WR3000?",
  "expected_answer": "Press and hold the Reset button according to the documented procedure.",
  "relevant_sources": [
    "WR3000_User_Guide.pdf"
  ],
  "relevant_chunks": [
    "wr3000-reset-001"
  ],
  "product_model": "WR3000",
  "answerable": true
}
```

The expected answer should be based on authoritative source material, not on an unverified LLM response.

### 4.2 Create Different Question Types

A useful evaluation dataset should contain different question categories.

| Category | Example |
|---|---|
| Direct factual question | What Wi-Fi bands does this model support? |
| Configuration question | How do I configure PPPoE? |
| Troubleshooting question | Why is the Internet LED off? |
| Comparison question | What is the difference between AP mode and router mode? |
| Exact identifier | What does Error 651 mean? |
| Version-specific question | What changed in firmware version 1.2.0? |
| Multi-part question | How do I enable VLAN and configure its ID? |
| Unanswerable question | Does this model support a feature not mentioned in its documentation? |

The dataset should represent the questions users are likely to ask.

### 4.3 Avoid Evaluation Data Leakage

Do not use only questions that were written to match the exact wording of the documents.

Real users often use different terminology.

Include:

- Paraphrased questions.
- Misspellings where realistic.
- Ambiguous follow-up questions.
- Questions containing incomplete context.
- Questions that should not be answerable.

This helps evaluate real-world behavior rather than memorization of test wording.

## 5. Retrieval Evaluation

Retrieval evaluation measures whether the system finds the correct content.

### 5.1 Precision@K

Precision@K measures the proportion of relevant results among the top K retrieved results.

$$
Precision@K =
\frac{\text{Relevant results in top K}}{K}
$$

Example:

The system retrieves five chunks, and four are relevant.

$$
Precision@5 = \frac{4}{5} = 0.8
$$

This metric helps identify whether the retrieved context contains too much irrelevant information.

### 5.2 Recall@K

Recall@K measures how many of the known relevant results appear in the top K results.

$$
Recall@K =
\frac{\text{Relevant results in top K}}{\text{Total relevant results}}
$$

Example:

There are four known relevant chunks, but the system retrieves three of them.

$$
Recall@5 = \frac{3}{4} = 0.75
$$

Recall is useful for identifying missing evidence.

### 5.3 Mean Reciprocal Rank

Mean Reciprocal Rank (MRR) measures how highly the first relevant result appears in a ranked list.

For one query:

$$
RR = \frac{1}{rank\ of\ first\ relevant\ result}
$$

If the first relevant result is ranked second:

$$
RR = \frac{1}{2} = 0.5
$$

MRR is the average reciprocal rank across multiple queries.

It is useful when the first relevant result is particularly important.

### 5.4 Normalized Discounted Cumulative Gain

Normalized Discounted Cumulative Gain (NDCG) evaluates ranking quality while considering different relevance levels and the positions of results.

It gives more value to highly relevant results appearing near the top of the ranking.

NDCG is useful when relevance is not simply binary.

For example, a retrieved passage may be:

- Highly relevant.
- Partially relevant.
- Related but insufficient.
- Irrelevant.

### 5.5 Retrieval Metrics Comparison

| Metric | Measures | Main Use |
|---|---|---|
| Precision@K | Relevance among retrieved results | Detect irrelevant context |
| Recall@K | Coverage of relevant content | Detect missing evidence |
| MRR | Position of the first relevant result | Evaluate top-result ranking |
| NDCG | Quality of the overall ranking | Evaluate graded relevance |

No single metric describes every aspect of retrieval quality.

Use multiple metrics when evaluating a system.

## 6. Answer Evaluation

Retrieving the correct documents is necessary but not sufficient.

The LLM must also generate a correct and supported answer.

### 6.1 Answer Correctness

Answer correctness measures whether the generated response matches the expected answer or authoritative facts.

Example:

**Question:**

How do I reset the WR3000?

**Expected information:**

The documented reset procedure and required button operation.

**Generated answer:**

The assistant describes the documented procedure accurately.

The answer is considered correct if it preserves the essential information.

A response can use different wording and still be correct.

### 6.2 Faithfulness

Faithfulness measures whether the generated answer is supported by the retrieved context.

Example:

**Retrieved context:**

Press and hold the Reset button to restore factory settings.

**Generated answer:**

Press and hold the Reset button for 10 seconds, then restart the router.

If the retrieved context does not support the 10-second duration or the restart instruction, these details are unsupported.

A response may sound plausible but still be unfaithful to its evidence.

### 6.3 Context Relevance

Context relevance evaluates whether the retrieved content is useful for answering the question.

A passage may be related to the same product but irrelevant to the specific task.

For example, a question about VPN configuration should not receive a passage about changing the Wi-Fi password simply because both passages belong to the same router guide.

### 6.4 Answer Relevance

Answer relevance measures whether the generated response actually addresses the user's question.

A response may contain correct information but fail to answer the requested task.

Example:

**Question:**

How do I configure PPPoE?

**Poor response:**

PPPoE is a protocol used for Internet connections.

The explanation may be correct, but it does not provide the requested configuration instructions.

### 6.5 Citation Accuracy

Citation accuracy measures whether the cited source actually supports the associated claim.

A citation should identify a real document, section, page, or other traceable source location.

A generated source name that does not correspond to an indexed document is not a valid citation.

## 7. Common RAG Evaluation Frameworks

Several frameworks help evaluate RAG systems.

### 7.1 RAGAS

[RAGAS](https://docs.ragas.io/) provides metrics and evaluation workflows for RAG applications.

Common evaluation dimensions include:

- Faithfulness
- Answer relevance
- Context precision
- Context recall

The exact metrics and APIs depend on the installed version.

### 7.2 DeepEval

[DeepEval](https://docs.confident-ai.com/) provides evaluation tools for LLM applications.

It supports test cases and metrics for different application behaviors.

### 7.3 TruLens

[TruLens](https://www.trulens.org/) provides evaluation and observability capabilities for LLM applications.

It includes methods for analyzing retrieval and generation quality.

### 7.4 LLM-as-a-Judge

An LLM can be used as an evaluator to assess another model's output.

For example, an evaluator model may compare:

- The question.
- Retrieved context.
- Generated answer.
- Reference answer.

It can assign scores for faithfulness and relevance.

However, LLM-based evaluation is not a perfect substitute for human review.

Evaluators can also make mistakes, favor certain writing styles, or overlook technical inaccuracies.

## 8. Human Evaluation vs. Automated Evaluation

| Dimension | Human Evaluation | Automated Evaluation |
|---|---|---|
| Technical judgment | Can use domain expertise | Depends on evaluation method |
| Scalability | Limited | High |
| Cost per test | Often higher | Can be lower at scale |
| Consistency | May vary between reviewers | More repeatable when configured consistently |
| Complex cases | Strong with qualified reviewers | May struggle with subtle issues |
| Regression testing | Time-consuming | Suitable for repeated automated tests |

A practical evaluation process combines both.

Use automated metrics to detect changes and human review to verify important or ambiguous cases.

For technical documentation, domain experts should review safety-sensitive and model-specific answers.

## 9. Build a Basic Evaluation Dataset in Python

Create a file named `evaluation_data.json`:

```json
[
  {
    "id": "test-001",
    "question": "How do I reset the WR3000?",
    "expected_answer": "Follow the factory reset procedure in the WR3000 User Guide.",
    "relevant_chunks": [
      "wr3000-reset-001"
    ],
    "answerable": true
  },
  {
    "id": "test-002",
    "question": "How do I configure VPN on the WR3000?",
    "expected_answer": "Use the VPN configuration procedure documented for the WR3000.",
    "relevant_chunks": [
      "wr3000-vpn-001"
    ],
    "answerable": true
  },
  {
    "id": "test-003",
    "question": "Does the WR3000 support an undocumented feature?",
    "expected_answer": "The available documentation does not confirm this feature.",
    "relevant_chunks": [],
    "answerable": false
  }
]
```

These examples are placeholders. Replace them with test cases and expected evidence from the actual product documentation.

### 9.1 Load the Dataset

```python
import json

with open(
    "evaluation_data.json",
    "r",
    encoding="utf-8"
) as file:
    test_cases = json.load(file)

print("Test cases:", len(test_cases))
```

### 9.2 Calculate Precision@K

```python
def precision_at_k(
    retrieved_ids: list[str],
    relevant_ids: list[str],
    k: int
) -> float:

    if k <= 0:
        raise ValueError("k must be positive")

    top_k = retrieved_ids[:k]

    if not top_k:
        return 0.0

    relevant = set(relevant_ids)

    hits = sum(
        1
        for item in top_k
        if item in relevant
    )

    return hits / len(top_k)
```

### 9.3 Calculate Recall@K

```python
def recall_at_k(
    retrieved_ids: list[str],
    relevant_ids: list[str],
    k: int
) -> float:

    relevant = set(relevant_ids)

    if not relevant:
        return 0.0

    top_k = retrieved_ids[:k]

    hits = sum(
        1
        for item in top_k
        if item in relevant
    )

    return hits / len(relevant)
```

### 9.4 Evaluate a Retrieval Result

```python
retrieved = [
    "wr3000-reset-001",
    "wr3000-wireless-001",
    "wr1200-reset-001"
]

relevant = [
    "wr3000-reset-001"
]

print(
    "Precision@3:",
    precision_at_k(retrieved, relevant, 3)
)

print(
    "Recall@3:",
    recall_at_k(retrieved, relevant, 3)
)
```

This example uses manually supplied results.

A complete evaluation script should call the actual retrieval system and compare its results with the expected relevant chunk IDs.

## 10. Evaluate the Entire RAG Pipeline

A complete RAG evaluation should examine more than retrieval metrics.

```mermaid
flowchart TD
    A[Evaluation Dataset] --> B[Document Processing Tests]
    B --> C[Retrieval Evaluation]
    C --> D[Context Evaluation]
    D --> E[Answer Generation]
    E --> F[Answer Evaluation]
    F --> G[Performance Evaluation]
    G --> H[Evaluation Report]
    H --> I[Optimization]
    I --> C
```

### 10.1 Document Processing Evaluation

Check whether:

- Important text was extracted.
- Tables retain their relationships.
- Headings are preserved.
- Page references are correct.
- Metadata is accurate.
- Duplicate and outdated content is handled correctly.

### 10.2 Retrieval Evaluation

Check whether:

- Relevant chunks are retrieved.
- The correct product is selected.
- The correct version is selected.
- Search results are ranked appropriately.
- Access-control filters work.

### 10.3 Generation Evaluation

Check whether:

- The answer addresses the question.
- The answer is supported by context.
- Important conditions are preserved.
- Unsupported claims are avoided.
- Citations point to valid sources.
- The assistant handles missing information appropriately.

### 10.4 Operational Evaluation

Measure:

- Retrieval latency.
- LLM response latency.
- Time to first token.
- Token usage.
- Embedding API usage.
- Error rates.
- Cost per request.
- User feedback.

## 11. Common RAG Failure Patterns

| Failure | Possible Cause | Recommended Investigation |
|---|---|---|
| Correct document not retrieved | Poor chunking or embeddings | Inspect parsing, chunking, and query representation |
| Wrong product retrieved | Missing metadata filter | Check product identification and filtering |
| Correct context, wrong answer | Prompt or generation problem | Inspect prompt and model output |
| Answer contains unsupported details | Weak grounding instructions | Check faithfulness and evidence handling |
| Missing information | Knowledge base incomplete | Verify source documents and indexing |
| Outdated answer | Old chunks remain indexed | Inspect document versions and update workflow |
| Correct answer, wrong citation | Source mapping error | Check chunk metadata and citation construction |
| Slow response | Expensive retrieval or generation | Profile each pipeline stage |

The most important principle is to identify the failing stage before changing the entire system.

## 12. A Systematic Optimization Workflow

A useful optimization process is iterative.

### Step 1: Establish a Baseline

Create a fixed evaluation dataset.

Record retrieval metrics, answer quality, latency, and cost.

### Step 2: Identify the Main Failure

Classify errors into:

- Parsing
- Chunking
- Embedding
- Indexing
- Retrieval
- Reranking
- Prompt construction
- Generation
- Citation handling

### Step 3: Change One Major Variable at a Time

Examples:

- Change chunk size.
- Add metadata filtering.
- Switch to hybrid search.
- Adjust candidate count.
- Add reranking.
- Improve system instructions.

Changing many components simultaneously makes it difficult to identify which change caused the improvement or regression.

### Step 4: Run the Same Evaluation Again

Use the same test dataset and metrics.

Compare the results with the baseline.

### Step 5: Check Trade-offs

An optimization may improve one metric while making another worse.

For example:

- More retrieved chunks may improve recall but reduce precision.
- Reranking may improve relevance but increase latency.
- Larger context may provide more information but increase token costs.

### Step 6: Run Regression Tests

Ensure that previously successful questions still work.

### Step 7: Document the Results

Record:

- Configuration changes.
- Evaluation results.
- Known limitations.
- Performance changes.
- Decisions and reasons.

## 13. Common Evaluation Mistakes

### Mistake 1: Evaluating Only a Few Demonstration Questions

A handful of successful examples does not represent real-world performance.

**Better approach:** Build a representative dataset with different question types.

### Mistake 2: Using LLM Output as Ground Truth

An LLM-generated reference answer may contain unsupported information.

**Better approach:** Build expected evidence and answers from authoritative source documents.

### Mistake 3: Evaluating Only Final Answers

A wrong answer may result from poor retrieval or generation.

**Better approach:** Evaluate retrieval and generation separately.

### Mistake 4: Ignoring Unanswerable Questions

A system may appear accurate because every test question has an answer in the knowledge base.

**Better approach:** Include questions that should trigger an uncertainty response.

### Mistake 5: Treating LLM-as-a-Judge as Perfect

An evaluator model may overlook technical errors.

**Better approach:** Combine automated evaluation with human review.

### Mistake 6: Optimizing Metrics Without User Needs

A higher retrieval score does not necessarily produce a better support experience.

**Better approach:** Connect technical metrics with actual user tasks and outcomes.

## 14. Key Takeaways

- RAG evaluation should measure both retrieval and generation.
- Evaluation datasets should represent realistic user questions.
- Precision@K and Recall@K measure retrieval relevance and coverage.
- MRR and NDCG evaluate ranking quality.
- Faithfulness measures whether answers are supported by retrieved context.
- Answer relevance measures whether responses address the question.
- Citation accuracy is essential for evidence-based applications.
- Automated evaluation should be combined with human review.
- Optimization should be iterative and measured against a stable baseline.
- Performance, latency, cost, and reliability are part of overall RAG quality.

## 15. Practical Exercises

### Exercise 1: Create an Evaluation Dataset

Create at least 20 questions from a product User Guide.

Include:

- Direct questions.
- Configuration questions.
- Troubleshooting questions.
- Exact identifiers.
- Multi-part questions.
- Unanswerable questions.

Record the expected source chunks for each question.

### Exercise 2: Calculate Retrieval Metrics

Collect the top five results for ten queries.

Calculate Precision@5 and Recall@5.

Identify which queries have poor retrieval coverage.

### Exercise 3: Evaluate Answer Faithfulness

Provide an LLM with retrieved context and a generated answer.

Identify every statement that is not supported by the context.

### Exercise 4: Optimize a RAG Pipeline

Choose one retrieval problem and test two possible solutions.

Compare the baseline and optimized versions using the same dataset.

### Exercise 5: Create a RAG Evaluation Report

Document:

- Evaluation dataset.
- Retrieval metrics.
- Answer quality findings.
- Common failure patterns.
- Changes made.
- Remaining limitations.

## 16. Further Reading

- [RAGAS Documentation](https://docs.ragas.io/)
- [DeepEval Documentation](https://docs.confident-ai.com/)
- [TruLens Documentation](https://www.trulens.org/)
- [BEIR: A Heterogeneous Benchmark for Information Retrieval](https://arxiv.org/abs/2104.08663)
- [MTEB: Massive Text Embedding Benchmark](https://arxiv.org/abs/2210.07316)

## Next Lesson

**Lesson 9 — Advanced RAG Architectures**

Explore advanced RAG patterns, including parent-child retrieval, multi-hop retrieval, corrective retrieval, graph-based retrieval, and agentic RAG.
