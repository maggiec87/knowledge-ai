---
title: "Ragas: Case Study of Evaluation for RAG Systems"
description: "An engineering analysis of Ragas metrics, test-set generation, LLM-as-a-judge, and evaluation limitations."
---

# Ragas: Evaluation for Retrieval-Augmented Generation

## 1. Executive Summary

Ragas is an evaluation framework designed to help assess LLM applications, particularly retrieval-augmented generation systems.

It addresses a recurring engineering problem: a RAG application can produce fluent answers while retrieving irrelevant context, omitting important evidence, or making claims unsupported by its sources.

Ragas helps teams define evaluation metrics and run structured experiments.

Its value is not that a metric can declare a system universally good or bad. Its value is that it makes parts of system behavior measurable and comparable.

The framework and its metric APIs evolve. Metric names, definitions, required columns, and invocation patterns can differ across versions.

Always use documentation and examples that match the installed release.

## 2. Product Overview

Ragas is an open-source evaluation framework for LLM applications.

It is commonly associated with RAG evaluation and has expanded into broader evaluation workflows.

A RAG evaluation dataset often contains:

- A user question.
- Retrieved contexts.
- A generated answer.
- A reference answer or expected information.
- Optional source or metadata fields.

Metrics can examine different parts of the pipeline.

Commonly discussed metric families include faithfulness, answer relevance, context precision, and context recall.

Their exact definitions and implementation details should be checked for the specific Ragas version in use.

## 3. Problem and Design Goals

RAG systems contain multiple stages:

1. Query understanding.
2. Retrieval.
3. Context assembly.
4. Answer generation.
5. Source attribution.

A single end-to-end score cannot explain which stage failed.

For example:

- The answer may be wrong because retrieval omitted the relevant passage.
- Retrieval may be good, but the model may ignore the evidence.
- The answer may be relevant but include unsupported details.
- The system may answer correctly while citing the wrong source.

An evaluation framework should therefore measure multiple dimensions and support repeatable experiments.

## 4. Evaluation Architecture and Workflow

### 4.1 Define the Evaluation Dataset

A useful dataset represents real user questions and the evidence required to answer them.

Depending on the metric and version, a sample may include fields such as:

| Field | Meaning |
|---|---|
| `question` | User query |
| `contexts` | Retrieved passages |
| `answer` | Generated response |
| `ground_truth` | Reference answer or expected content |
| `reference_contexts` | Known relevant source passages, when available |

The exact schema is version-dependent.

Dataset quality is more important than dataset size alone.

A large set of ambiguous or unrealistic questions can produce misleading scores.

### 4.2 Evaluate Retrieval

Retrieval metrics examine whether the system returns useful evidence.

Conceptual questions include:

- Did the retrieved context contain the information needed?
- Was relevant context ranked near the top?
- Did irrelevant passages dominate the result?
- Did the retrieval stage omit a required source?

Context precision and context recall are commonly used labels, but teams should read the version-specific definitions.

Different implementations may define relevance, ranking, and reference evidence differently.

### 4.3 Evaluate Answer Grounding

Faithfulness-oriented evaluation asks whether answer claims are supported by the retrieved context.

This is distinct from factual correctness in the wider world.

A response can be faithful to an incorrect or outdated source.

Conversely, an answer can happen to be correct while not being supported by the retrieved evidence.

This distinction is essential for knowledge systems.

### 4.4 Evaluate Answer Relevance

Answer relevance concerns whether the response addresses the user's question.

A response may be grounded but fail to answer the question directly, or it may be relevant in topic while missing the requested detail.

### 4.5 Use Model-Based Judging Carefully

Some evaluation metrics use an LLM as a judge.

This makes it possible to assess semantic properties that are difficult to capture with exact string matching.

However, judge-based scores are estimates.

They can be affected by:

- Judge model capability and version.
- Prompt wording.
- Position and presentation bias.
- Ambiguous reference answers.
- Language and domain differences.
- Sensitivity to answer length or style.

For important systems, calibrate automated judgments against human-reviewed examples.

### 4.6 Compare System Configurations

Evaluation becomes useful when it informs a decision.

For example, compare:

- Different chunk sizes.
- Different overlap policies.
- Different embedding models.
- Keyword-only versus vector versus hybrid retrieval.
- Re-ranking enabled versus disabled.
- Different prompt templates.
- Different generation models.

Change one major variable at a time where possible, and retain the dataset and configuration used for each run.

## 5. Key Engineering Decisions

### 5.1 Evaluate Stages Separately

An end-to-end score cannot explain whether the problem is retrieval or generation.

**Engineering lesson:** Maintain retrieval-focused and answer-focused metrics, then inspect failures at the sample level.

### 5.2 Use LLM Judges as Instruments, Not Ground Truth

Automated evaluation is scalable, but judge outputs can be inconsistent or biased.

**Engineering lesson:** Human-review a representative subset, measure judge agreement, and keep examples of known failure modes.

### 5.3 Build a Representative Test Set

Synthetic questions can help bootstrap a dataset, but they may overrepresent easy questions or reflect the assumptions of the generation model.

**Engineering lesson:** Include real user questions, difficult cases, unanswerable questions, exact identifiers, multi-hop questions, and contradictory sources.

### 5.4 Tie Metrics to Product Outcomes

A higher benchmark score does not automatically mean users are more successful.

**Engineering lesson:** Connect offline evaluation with task completion, user feedback, escalation rate, and support outcomes.

## 6. Strengths

- Makes RAG evaluation more systematic.
- Provides reusable metric concepts and evaluation workflows.
- Helps distinguish retrieval behavior from answer behavior.
- Supports iterative comparison of pipeline configurations.
- Encourages teams to build explicit evaluation datasets.

## 7. Limitations and Trade-offs

### Metrics Are Proxies

A metric measures a defined property, not overall usefulness.

A system can optimize a score while becoming less helpful for a real task.

### Ground Truth Is Expensive

High-quality reference answers and relevant context labels require domain knowledge and review.

Automatically generated labels can reproduce model errors.

### LLM-Judge Bias

Judge models may prefer certain writing styles, overlook subtle technical errors, or interpret ambiguous criteria inconsistently.

### Faithfulness Is Not Universal Factuality

An answer can faithfully repeat an incorrect source.

Source quality and freshness must be evaluated separately.

### Metric Versions Matter

Metric names and APIs can change.

Scores from different versions may not be directly comparable if definitions or judge prompts have changed.

### Aggregated Scores Hide Failure Modes

A single average can hide poor performance on a critical product, language, user group, or question category.

## 8. Best-Fit Use Cases

- Comparing RAG retrieval and generation configurations.
- Establishing regression tests for knowledge assistants.
- Diagnosing grounding and context-selection problems.
- Building repeatable evaluation workflows during development.
- Tracking quality changes across model or prompt upgrades.

## 9. Poor-Fit Use Cases

- Treating one metric as proof of production readiness.
- Evaluating high-risk answers without human review.
- Comparing scores across incompatible metric versions.
- Using a synthetic dataset as the only representation of real user behavior.

## 10. Lessons for AI Knowledge Engineers

1. Design the evaluation dataset before optimizing the pipeline.
2. Separate retrieval quality, answer relevance, and faithfulness.
3. Inspect individual failures rather than relying only on averages.
4. Validate LLM-judge outputs against human judgments.
5. Include unanswerable and adversarial questions.
6. Version datasets, prompts, models, metrics, and evaluation code.
7. Pair offline metrics with real user and business outcomes.

## 11. Hands-on Experiment

Create a RAG evaluation benchmark from a small technical knowledge base.

1. Select 30–50 source passages from product or process documentation.
2. Write questions that require exact values, conceptual explanations, and multi-section synthesis.
3. Create reference answers and identify supporting passages.
4. Run the same queries through two retrieval configurations.
5. Save retrieved contexts and generated answers.
6. Evaluate retrieval and answer dimensions using a pinned Ragas version.
7. Human-review a sample of high-scoring and low-scoring cases.
8. Record configuration, model versions, metric versions, and run date.

Include at least:

- Questions with an exact identifier.
- Questions requiring two separate passages.
- Questions whose answer is absent from the knowledge base.
- Questions where two sources conflict.
- Questions that expose stale or version-specific information.

### Evaluation Questions

- Does the metric agree with human review?
- Which retrieval errors most often cause answer failures?
- Are scores stable across repeated runs?
- Do improvements in offline scores improve task completion?
- Are critical question categories hidden by the overall average?
- Can the team reproduce a score six months later?

## 12. Official References

- [Ragas Documentation](https://docs.ragas.io/)
- [Ragas GitHub](https://github.com/explodinggradients/ragas)


