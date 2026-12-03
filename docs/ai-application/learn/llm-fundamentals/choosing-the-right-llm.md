---
title: "Choosing the Right LLM"
sidebar_position: 6
---

# Choosing the Right LLM

## 1. Overview

Selecting an LLM is one of the earliest decisions in AI application development.

The market offers many models with different capabilities, context limits, pricing structures, deployment options, and licensing conditions.

Choosing a model based only on popularity, parameter count, or benchmark scores can lead to poor application performance.

A better approach is to start with the application requirements and evaluate candidate models against real tasks.

This lesson introduces a practical model selection framework.

### Learning Objectives

By the end of this lesson, you should be able to:

- Identify the requirements that influence model selection.
- Compare model capability, cost, and latency.
- Understand the difference between general benchmarks and application-specific evaluation.
- Evaluate proprietary and open-weight models.
- Design a model comparison process.
- Select a model using measurable criteria.

## 2. Start with Application Requirements

Before comparing models, define what the application needs to accomplish.

Consider an AI assistant for technical product documentation.

It may need to:

- Answer product questions.
- Retrieve relevant manual sections.
- Summarize troubleshooting procedures.
- Extract technical specifications.
- Generate structured JSON.
- Explain configuration steps.
- Cite source documents.

These requirements are more useful than starting with a list of popular models.

### 2.1 Define the Application Profile

Create a simple application profile.

| Requirement | Example |
|---|---|
| Main task | Technical question answering |
| Input type | User questions and retrieved documents |
| Output type | Natural language with citations |
| Accuracy requirement | High |
| Context requirement | Medium to high |
| Latency requirement | Interactive |
| Privacy requirement | Depends on document sensitivity |
| Expected usage | Hundreds or thousands of requests |
| Deployment | Hosted API or private infrastructure |

This profile becomes the basis for model evaluation.

## 3. Key Model Selection Criteria

### 3.1 Task Performance

The model must perform the application's primary tasks.

Examples:

- Reasoning models for complex multi-step problems.
- Instruction-tuned models for conversational applications.
- Coding models for software development.
- Multimodal models for image and audio processing.

Do not assume that a model with strong general benchmarks will perform equally well on every domain-specific task.

### 3.2 Accuracy and Reliability

For applications that provide factual answers, evaluate:

- Correctness.
- Completeness.
- Consistency.
- Evidence usage.
- Unsupported claims.
- Instruction following.

A model that generates fluent but unsupported answers may be unsuitable for a knowledge assistant.

### 3.3 Context Window

Consider the amount of information the model must process.

Potential input includes:

- System prompts.
- User requests.
- Conversation history.
- Retrieved passages.
- Tool outputs.

A larger context window may help with long inputs, but it does not eliminate the need for information selection.

### 3.4 Latency

Latency is the time required to process a request and return a response.

It can be affected by:

- Model size.
- Input length.
- Output length.
- Hardware.
- Network conditions.
- Provider infrastructure.
- Tool execution.
- Queueing and concurrency.

For interactive applications, response time can be as important as answer quality.

### 3.5 Cost

LLM usage may incur costs based on:

- Input tokens.
- Output tokens.
- Model type.
- Cached input.
- Tool usage.
- Hosting infrastructure.
- Additional processing services.

For self-hosted models, consider:

- GPU or accelerator costs.
- Memory requirements.
- Electricity.
- Infrastructure maintenance.
- Scaling.
- Engineering operations.

Compare total application cost rather than only the model's advertised price.

### 3.6 Privacy and Data Governance

Evaluate:

- Where requests are processed.
- Whether data is retained.
- Whether data may be used for model improvement.
- Available enterprise controls.
- Data residency.
- Encryption.
- Access controls.
- Compliance requirements.

These considerations are especially important for internal company documents and customer information.

### 3.7 Deployment Flexibility

Determine whether the model must run:

- Through a hosted API.
- In a public cloud.
- In a private cloud.
- On company-managed infrastructure.
- On local hardware.

The deployment environment can eliminate some candidates before performance testing begins.

## 4. Hosted API vs. Self-Hosted Model

### 4.1 Hosted API

A hosted API allows an application to send requests to a provider-managed model service.

```mermaid
flowchart TD
    A["User"] --> B["AI Application"]
    B --> C["Provider API"]
    C --> D["Hosted LLM"]
    D --> C
    C --> B
    B --> A
```

Advantages:

- Fast integration.
- No model infrastructure to maintain.
- Access to provider-managed updates.
- Easier scaling in many use cases.

Disadvantages:

- Ongoing API costs.
- Network dependency.
- Provider dependency.
- Data governance considerations.
- Limited control over model infrastructure.

### 4.2 Self-Hosted Model

A self-hosted model runs on infrastructure managed by the organization.

```mermaid
flowchart TD
    A["User"] --> B["AI Application"]
    B --> C["Internal Model Service"]
    C --> D["Self-Hosted LLM"]
    D --> C
    C --> B
    B --> A
```

Advantages:

- Greater infrastructure control.
- Potentially stronger data isolation.
- Flexible model customization.
- More control over inference configuration.

Disadvantages:

- Hardware costs.
- Infrastructure management.
- Model serving complexity.
- Scaling challenges.
- Performance optimization requirements.

### 4.3 Comparison

| Dimension | Hosted API | Self-Hosted |
|---|---|---|
| Initial setup | Usually easier | More complex |
| Infrastructure | Provider-managed | Organization-managed |
| Cost model | Usage-based or subscription | Infrastructure and operations |
| Customization | Depends on provider | Often more flexible |
| Data control | Depends on service terms | Greater infrastructure control |
| Maintenance | Provider handles much of it | Organization handles it |
| Scaling | Often managed by provider | Must be designed and operated |

## 5. Model Evaluation: Beyond Public Benchmarks

### 5.1 What Are Model Benchmarks?

Benchmarks are standardized tests designed to compare model performance.

They may evaluate:

- General knowledge.
- Mathematical reasoning.
- Coding.
- Reading comprehension.
- Instruction following.
- Multilingual performance.

Benchmarks are useful for initial screening.

However, benchmark performance does not guarantee application success.

### 5.2 Why Application-Specific Testing Matters

Suppose two models have similar general benchmark scores.

For a technical support assistant, the important questions are:

- Can the model correctly interpret product terminology?
- Does it follow retrieved evidence?
- Can it distinguish similar product models?
- Does it avoid inventing specifications?
- Can it generate concise troubleshooting instructions?
- Does it provide accurate citations?

These requirements may not be covered by general benchmarks.

### 5.3 Build a Test Dataset

Create a representative evaluation dataset.

For example:

| Test Category | Example |
|---|---|
| Basic factual question | What does a WAN port do? |
| Product specification | How many LAN ports does this model have? |
| Troubleshooting | Why is the Internet LED off? |
| Procedural question | How do I reset the router? |
| Comparison | What is the difference between two models? |
| Unsupported question | Does this model support a feature not mentioned in its documentation? |
| Ambiguous question | Which router are you referring to? |

The dataset should include realistic questions, difficult cases, and questions that cannot be answered from the available knowledge.

## 6. Create a Model Evaluation Scorecard

Use a consistent scoring system.

Example scoring scale:

- 1 = Poor.
- 2 = Below expectations.
- 3 = Acceptable.
- 4 = Good.
- 5 = Excellent.

| Evaluation Dimension | Weight | Model A | Model B |
|---|---:|---:|---:|
| Answer accuracy | 30% | 4 | 5 |
| Instruction following | 15% | 4 | 4 |
| Evidence grounding | 20% | 3 | 5 |
| Latency | 10% | 5 | 3 |
| Cost efficiency | 10% | 5 | 3 |
| Structured output | 10% | 4 | 5 |
| Deployment fit | 5% | 5 | 4 |

The values are illustrative.

A weighted score can be calculated as:

$$
Score = \sum_{i=1}^{n} w_i s_i
$$

Where:

- $w_i$ is the weight assigned to a criterion.
- $s_i$ is the model's score for that criterion.

Weights should reflect application priorities.

For example, a financial application may prioritize accuracy and auditability over low latency.

## 7. Compare Cost and Performance

### 7.1 Token-Based Pricing

Hosted LLM APIs may charge separately for input and output tokens.

A simplified cost formula is:

$$
Cost =
\frac{InputTokens}{1,000,000} \times InputPrice
+
\frac{OutputTokens}{1,000,000} \times OutputPrice
$$

Actual billing rules vary by provider and may include additional pricing categories.

### 7.2 Example

Assume a hypothetical application processes:

- 10,000 requests.
- 2,000 input tokens per request.
- 500 output tokens per request.

Total usage:

$$
InputTokens = 10,000 \times 2,000
$$

$$
OutputTokens = 10,000 \times 500
$$

Therefore:

- Input usage = 20 million tokens.
- Output usage = 5 million tokens.

Use the provider's current pricing to calculate the actual cost.

### 7.3 Cost Is Not the Only Optimization Goal

A cheaper model may produce lower-quality answers and require:

- More retries.
- More human review.
- Additional retrieval operations.
- More application-side validation.
- More support requests.

The total cost of ownership should include these factors.

## 8. Use Model Routing Instead of One Model for Everything

Some applications benefit from using multiple models.

For example:

- A small model handles simple classification.
- An embedding model handles semantic retrieval.
- A reranker improves search results.
- A stronger language model handles complex answers.

```mermaid
flowchart TD
    A["User Request"] --> B["Task Classifier"]
    B --> C{"Task Type"}
    C -->|Simple Query| D["Small LLM"]
    C -->|Complex Reasoning| E["Advanced LLM"]
    C -->|Knowledge Search| F["Embedding and Retrieval"]
    F --> G["Reranker"]
    G --> E
    D --> H["Output Validation"]
    E --> H
    H --> I["Final Response"]
```

Model routing can improve cost efficiency, but it adds architectural complexity.

It should be introduced only when evaluation demonstrates a meaningful benefit.

## 9. A Practical Model Selection Workflow

```mermaid
flowchart TD
    A["Define Application Requirements"] --> B["Identify Required Capabilities"]
    B --> C["Shortlist Candidate Models"]
    C --> D["Check Context and Deployment Constraints"]
    D --> E["Build Evaluation Dataset"]
    E --> F["Run Model Tests"]
    F --> G["Measure Quality, Latency, and Cost"]
    G --> H{"Meets Requirements?"}
    H -->|No| C
    H -->|Yes| I["Select Model"]
    I --> J["Production Monitoring"]
    J --> K["Periodic Re-evaluation"]
```

Recommended steps:

1. Define the application's purpose.
2. Identify required capabilities.
3. Shortlist candidate models.
4. Check technical and licensing constraints.
5. Build representative test cases.
6. Evaluate models under comparable conditions.
7. Compare quality, latency, and cost.
8. Select a model.
9. Monitor production performance.
10. Re-evaluate when models or requirements change.

## 10. Practical Exercise

### Exercise 1: Select a Model for Three Applications

Choose a suitable model strategy for each application:

**Application A: FAQ Assistant**

- Handles simple questions.
- Uses a small knowledge base.
- Requires low latency.
- Has moderate accuracy requirements.

**Application B: Technical Research Assistant**

- Processes long documents.
- Compares multiple sources.
- Requires detailed reasoning.
- Needs source citations.

**Application C: Private Enterprise Assistant**

- Processes confidential internal documents.
- Must operate within controlled infrastructure.
- Requires strict access controls.

Explain your model choices.

### Exercise 2: Build a Model Scorecard

Choose three candidate models and evaluate them against a common test dataset.

Record:

- Answer accuracy.
- Instruction following.
- Structured output quality.
- Average latency.
- Input and output token usage.
- Estimated cost.
- Deployment constraints.

Do not rely only on provider marketing claims.

### Exercise 3: Calculate Estimated Cost

Assume the application processes 50,000 requests per month.

Each request uses:

- 1,500 input tokens.
- 400 output tokens.

Calculate monthly token usage.

Then compare the estimated costs of two hypothetical models using their published prices.

## 11. Key Takeaways

- Start model selection with application requirements.
- Evaluate task performance rather than popularity.
- Consider accuracy, context, latency, cost, privacy, and deployment.
- Hosted APIs reduce infrastructure responsibilities.
- Self-hosting offers greater infrastructure control but requires operational capability.
- Public benchmarks are useful for screening, not final decisions.
- Application-specific test datasets are essential.
- Model routing can balance cost and capability.
- Production model selection is an ongoing evaluation process.

## 12. Further Reading

1. Hugging Face — [Open LLM Leaderboard](https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard)
2. Artificial Analysis — [AI Model Intelligence](https://artificialanalysis.ai/)
3. LMSYS — [Chatbot Arena](https://lmarena.ai/)
4. OpenAI — [Models Documentation](https://platform.openai.com/docs/models)
5. Google — [Gemini API Models](https://ai.google.dev/gemini-api/docs/models)
6. Anthropic — [Models Overview](https://docs.anthropic.com/en/docs/about-claude/models/overview)

---

**Module 1 Complete: LLM Fundamentals**
