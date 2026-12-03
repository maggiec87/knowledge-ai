---
title: "Prompt Testing and Optimization"
sidebar_position: 7
---

# Prompt Testing and Optimization

## 1. Overview

Writing a prompt is only the first step in prompt engineering.

A prompt that works for one example may fail when it receives different inputs, ambiguous requests, missing information, or unexpected data.

For production AI applications, prompts must be tested systematically.

Prompt testing evaluates whether a prompt consistently produces outputs that meet application requirements.

Prompt optimization improves the prompt based on evaluation results.

This lesson introduces practical methods for building prompt test datasets, defining evaluation criteria, comparing prompt versions, and monitoring prompt performance.

### Learning Objectives

By the end of this lesson, you should be able to:

- Explain why prompt testing is necessary.
- Build a prompt evaluation dataset.
- Define measurable evaluation criteria.
- Compare prompt versions.
- Understand automated and human evaluation.
- Apply A/B testing and regression testing.
- Optimize prompts systematically.
- Manage prompts through version control.

## 2. Why Test Prompts?

LLM outputs are not always predictable.

A prompt may work correctly for a simple request but fail when the input changes.

For example:

```text
Prompt:
Classify the support request into one category:

- Installation
- Connectivity
- Wireless Configuration
- Firmware
- Hardware
```

Test input A:

```text
The router cannot connect to the Internet.
```

Test input B:

```text
The router connects to Wi-Fi, but websites do not load.
```

Test input C:

```text
My Internet connection becomes unstable
after the router restarts.
```

All three requests may belong to the Connectivity category, but their wording and details differ.

Testing helps determine whether the prompt generalizes beyond a small number of examples.

### 2.1 Common Prompt Failure Types

| Failure Type | Description |
|---|---|
| Incorrect answer | The output contains factual errors |
| Incomplete answer | Required information is missing |
| Format violation | The output does not follow the requested structure |
| Instruction failure | The model ignores an important requirement |
| Unsupported claim | The model invents information |
| Inconsistent output | Similar inputs produce significantly different results |
| Excessive output | The response is unnecessarily long |
| Unsafe behavior | The model follows inappropriate instructions |

## 3. Build a Prompt Evaluation Dataset

A prompt evaluation dataset is a collection of test inputs and expected results.

It provides a consistent basis for comparing prompt versions.

### 3.1 Example Dataset

For a support classification application:

| ID | Input | Expected Output |
|---|---|---|
| T01 | How do I change my Wi-Fi password? | Wireless Configuration |
| T02 | The Internet LED is off. | Connectivity |
| T03 | How do I update firmware? | Firmware |
| T04 | The router does not power on. | Hardware |
| T05 | How do I install the router? | Installation |

### 3.2 Include Different Test Categories

A good dataset should include more than normal inputs.

Recommended categories:

**1. Typical cases**

Common requests that the application is expected to handle.

**2. Edge cases**

Unusual but valid inputs.

**3. Ambiguous cases**

Inputs that could belong to multiple categories.

**4. Missing information**

Requests that do not provide enough information.

**5. Out-of-scope requests**

Requests that the application is not designed to handle.

**6. Adversarial inputs**

Inputs that attempt to bypass instructions or trigger unsafe behavior.

### 3.3 Dataset Design

```mermaid
flowchart TD
    A["Define Application Tasks"] --> B["Collect Realistic Inputs"]
    B --> C["Create Expected Results"]
    C --> D["Add Edge Cases"]
    D --> E["Add Ambiguous Cases"]
    E --> F["Add Adversarial Cases"]
    F --> G["Review Dataset"]
    G --> H["Prompt Evaluation Dataset"]
```

### 3.4 Keep Test Data Separate from Examples

Few-shot examples are part of the prompt.

Evaluation cases are used to measure prompt performance.

Do not use every evaluation example inside the prompt itself.

Otherwise, the evaluation may measure memorization rather than generalization.

Maintain separate development and evaluation datasets.

## 4. Define Evaluation Criteria

The correct evaluation criteria depend on the task.

### 4.1 Accuracy

Accuracy measures the proportion of correct predictions.

$$
Accuracy = \frac{CorrectPredictions}{TotalPredictions}
$$

Example:

If the model correctly classifies 90 out of 100 requests:

$$
Accuracy = \frac{90}{100}=0.90
$$

The accuracy is 90%.

Accuracy is useful for classification but may be insufficient when categories are imbalanced.

### 4.2 Precision

Precision measures how many predicted positive results are actually positive.

$$
Precision = \frac{TP}{TP+FP}
$$

Where:

- TP = True Positives.
- FP = False Positives.

Precision is important when false positive results are costly.

### 4.3 Recall

Recall measures how many actual positive cases are correctly identified.

$$
Recall = \frac{TP}{TP+FN}
$$

Where:

- TP = True Positives.
- FN = False Negatives.

Recall is important when missing a relevant case is costly.

### 4.4 F1 Score

F1 combines precision and recall using their harmonic mean.

$$
F1 = 2 \times \frac{Precision \times Recall}{Precision + Recall}
$$

It is useful when both false positives and false negatives matter.

### 4.5 Task-Specific Quality Criteria

For text generation, consider:

| Criterion | Evaluation Question |
|---|---|
| Accuracy | Is the information correct? |
| Relevance | Does the response address the question? |
| Completeness | Are important points included? |
| Clarity | Is the response easy to understand? |
| Consistency | Does it follow the expected style? |
| Grounding | Are factual claims supported by evidence? |
| Format compliance | Does it follow the requested structure? |

A prompt evaluation system should use criteria that reflect actual application requirements.

## 5. Automated and Human Evaluation

### 5.1 Automated Evaluation

Automated evaluation uses software to compare outputs against expected conditions.

Examples:

- Exact-match comparison.
- JSON schema validation.
- Required-field checks.
- Classification accuracy.
- Regular-expression checks.
- Source citation checks.
- Rule-based validation.

Advantages:

- Fast.
- Repeatable.
- Suitable for large test datasets.
- Easy to integrate into CI pipelines.

Limitations:

- Difficult to evaluate subjective writing quality.
- Exact matching may reject acceptable alternative wording.
- Rule-based checks may miss semantic errors.

### 5.2 Human Evaluation

Human reviewers assess outputs based on defined quality criteria.

For example, a technical reviewer may evaluate:

- Whether the answer is technically correct.
- Whether troubleshooting steps are safe.
- Whether the explanation is clear.
- Whether important conditions are missing.

Advantages:

- Can evaluate nuanced quality.
- Can identify subtle factual problems.
- Useful for high-impact applications.

Limitations:

- More expensive.
- Slower.
- Potentially subjective.
- Requires consistent evaluation guidelines.

### 5.3 LLM-as-a-Judge

An LLM can be used to evaluate another LLM's output.

For example, an evaluation model may compare a generated answer with a reference answer.

Potential evaluation dimensions include:

- Relevance.
- Completeness.
- Factual consistency.
- Instruction compliance.

However, automated LLM evaluation can introduce bias.

An evaluator may:

- Prefer longer responses.
- Overlook subtle factual errors.
- Favor its own writing style.
- Produce inconsistent scores.

For important applications, calibrate LLM-based evaluation against human judgments.

## 6. Create an Evaluation Rubric

A rubric defines how output quality should be scored.

Example:

| Score | Description |
|---|---|
| 1 | Incorrect or unusable |
| 2 | Major problems |
| 3 | Partially correct |
| 4 | Mostly correct |
| 5 | Fully correct and meets requirements |

For a technical knowledge assistant, use the following rubric:

| Criterion | Weight |
|---|---:|
| Technical accuracy | 30% |
| Evidence support | 25% |
| Completeness | 20% |
| Clarity | 15% |
| Format compliance | 10% |

Calculate a weighted score:

$$
Score = \sum_{i=1}^{n} w_i s_i
$$

Where:

- $w_i$ is the weight of a criterion.
- $s_i$ is the score for that criterion.

The rubric should define what each score means to reduce evaluator subjectivity.

## 7. Prompt Optimization

Prompt optimization is the process of improving a prompt based on observed failures.

The key is to identify the cause of a problem before changing the prompt.

### 7.1 Optimization Workflow

```mermaid
flowchart TD
    A["Initial Prompt"] --> B["Run Evaluation Dataset"]
    B --> C["Analyze Failures"]
    C --> D["Identify Root Causes"]
    D --> E["Modify Prompt"]
    E --> F["Run Tests Again"]
    F --> G{"Performance Improved?"}
    G -->|Yes| H["Compare with Baseline"]
    G -->|No| I["Review Changes"]
    I --> D
    H --> J["Approve New Version"]
```

### 7.2 Improve Task Clarity

Problem:

```text
Review this product description.
```

Improvement:

```text
Review the product description for:

1. Grammar errors.
2. Inconsistent technical terminology.
3. Ambiguous feature descriptions.
4. Missing technical details.

Return a table with the original text,
identified issue, and suggested revision.
```

### 7.3 Add Missing Context

If the model misunderstands the target audience, add audience information.

Example:

```text
Target audience:
Home users with basic networking knowledge.

Avoid assuming that users understand
advanced networking terminology.
```

### 7.4 Add Constraints

If the model invents information:

```text
Use only the supplied reference material.

Do not infer unsupported product specifications.

If a value is missing, return null.
```

### 7.5 Add Examples

If the model repeatedly misunderstands the desired output, provide representative examples.

### 7.6 Simplify the Prompt

Long prompts may contain redundant or conflicting instructions.

Remove instructions that do not materially affect the task.

A shorter prompt can be easier to maintain and less expensive to run.

## 8. A/B Testing Prompts

A/B testing compares two prompt versions using the same evaluation conditions.

For example:

**Prompt A**

```text
Summarize the product document.
```

**Prompt B**

```text
Summarize the product document for home users.

Include:
- Main product features.
- Important configuration options.
- Key limitations.
- Relevant safety information.

Use clear and concise English.
```

Run both prompts against the same test dataset.

Compare:

- Accuracy.
- Completeness.
- Clarity.
- Response length.
- Token usage.
- Latency.
- Cost.

### 8.1 A/B Testing Workflow

```mermaid
flowchart TD
    A["Evaluation Dataset"] --> B["Prompt A"]
    A --> C["Prompt B"]
    B --> D["Collect Outputs"]
    C --> E["Collect Outputs"]
    D --> F["Evaluation"]
    E --> F
    F --> G["Compare Results"]
    G --> H["Select Better Version"]
```

A fair comparison should control relevant variables, including model version, inference settings, and test inputs.

## 9. Regression Testing

Prompt changes can improve one type of input while making another worse.

Regression testing checks whether previously successful behavior remains correct after an update.

Example:

Prompt version 1 handles normal support requests correctly.

Prompt version 2 improves ambiguous requests but accidentally misclassifies firmware questions.

A regression test should detect this change.

### 9.1 Recommended Test Groups

Maintain test cases for:

- Common tasks.
- Previously failed cases.
- Edge cases.
- Ambiguous requests.
- Security tests.
- Output format requirements.

Run the same tests after meaningful prompt changes or model updates.

## 10. Prompt Version Management

Prompts should be treated as application assets.

A prompt repository might contain:

```text
prompts/
├── support-assistant/
│   ├── system-prompt-v1.txt
│   ├── system-prompt-v2.txt
│   └── evaluation-cases.json
├── document-extraction/
│   ├── extraction-prompt-v1.txt
│   └── schema.json
└── documentation-review/
    ├── review-prompt-v1.txt
    └── evaluation-cases.json
```

### 10.1 Version Metadata

A prompt version can include:

```yaml
name: support-assistant
version: 2.0.0
model: selected-model
purpose: support-request-classification
owner: ai-application-team
status: approved
```

The actual model identifier should be recorded separately from prompt versioning.

A prompt can remain unchanged while the underlying model changes, and model updates can affect output behavior.

### 10.2 Change Documentation

Record:

- What changed.
- Why it changed.
- Which test cases were affected.
- Whether performance improved.
- Whether any regressions occurred.
- Who approved the change.

This makes prompt maintenance more transparent.

## 11. Monitoring Prompts in Production

Evaluation should continue after deployment.

Production monitoring can identify problems that were not represented in the original test dataset.

Useful metrics include:

| Metric | Purpose |
|---|---|
| Task success rate | Measures successful completion |
| Output validation rate | Measures format compliance |
| Unsupported answer rate | Tracks unsupported claims |
| User feedback | Identifies user-perceived problems |
| Average latency | Measures response time |
| Token usage | Tracks prompt and output consumption |
| Retry rate | Identifies unstable operations |
| Escalation rate | Measures requests requiring human review |

Avoid collecting sensitive user content unnecessarily.

Apply appropriate privacy, access-control, and data-retention policies to evaluation logs.

## 12. Practical Exercise

### Exercise 1: Build a Prompt Evaluation Dataset

Create a dataset with at least 30 support requests.

Include:

- Normal cases.
- Ambiguous cases.
- Missing information.
- Out-of-scope requests.
- Adversarial inputs.

Define the expected behavior for each case.

### Exercise 2: Compare Two Prompt Versions

Create two prompts for the same classification task.

Evaluate them using:

- Accuracy.
- Precision.
- Recall.
- F1 score.
- Token usage.
- Latency.

Explain which prompt is better for the application.

### Exercise 3: Perform Regression Testing

Start with a working prompt.

Modify it to improve one known failure.

Then rerun the complete evaluation dataset.

Identify whether any previously correct outputs have become incorrect.

### Exercise 4: Design a Production Monitoring Plan

Create a monitoring plan for an AI knowledge assistant.

Define:

- Quality metrics.
- Reliability metrics.
- Cost metrics.
- Security monitoring.
- User feedback collection.
- Prompt update procedures.

## 13. Key Takeaways

- Prompts should be tested systematically.
- Evaluation datasets should include normal, edge, ambiguous, and adversarial cases.
- Evaluation criteria must match the application task.
- Accuracy, precision, recall, and F1 are useful classification metrics.
- Human evaluation and automated evaluation serve different purposes.
- LLM-as-a-judge can help scale evaluation but requires calibration.
- Prompt optimization should be based on observed failures.
- A/B testing compares prompt versions under consistent conditions.
- Regression testing prevents previously solved problems from returning.
- Prompts should be versioned and monitored in production.

## 14. Further Reading

1. OpenAI — [Evaluation Best Practices](https://platform.openai.com/docs/guides/evals)
2. OpenAI — [Prompt Engineering](https://platform.openai.com/docs/guides/prompt-engineering)
3. Anthropic — [Evaluate Model Performance](https://docs.anthropic.com/en/docs/test-and-evaluate/overview)
4. Google — [Evaluation with the Gemini API](https://ai.google.dev/gemini-api/docs/evaluation)
5. Promptfoo — [Documentation](https://www.promptfoo.dev/docs/)

---

**Module 2 Complete: Prompt Engineering**
