---
title: "Introduction to Large Language Models"
sidebar_position: 1
---

# Introduction to Large Language Models

## 1. Introduction

Large Language Models (LLMs) are machine learning models designed to process and generate human language.

They are the core technology behind many generative AI applications, including:

- Conversational AI assistants.
- AI writing and content-generation tools.
- Intelligent search systems.
- Document analysis applications.
- AI coding assistants.
- Customer support automation.
- AI agents.

Unlike traditional software that follows explicitly programmed rules, LLMs learn statistical and semantic patterns from large datasets.

They can use these learned patterns to generate responses to previously unseen inputs.

However, an LLM is not a complete application. It is a model that provides certain capabilities. An AI application must combine the model with data, instructions, application logic, tools, and a user interface.

This distinction is fundamental to AI Application Engineering.

## 2. What Is a Large Language Model?

A Large Language Model is a neural network trained on large amounts of data to understand and generate sequences of tokens.

Its central training objective is generally to predict tokens based on surrounding context.

For example, consider the sentence:

"The router connects to the internet through the ____ port."

A language model learns patterns that help it estimate which token or sequence of tokens is likely to follow the given context.

Possible continuations might include:

- WAN
- Ethernet
- Internet

The model generates text by repeatedly predicting and selecting subsequent tokens.

This process allows it to perform many language-related tasks.

### 2.1 Key Characteristics

| Characteristic | Description |
|---|---|
| Large-scale training | Trained on extensive datasets |
| Neural network architecture | Uses deep learning architectures, commonly Transformers |
| Token-based processing | Processes text as tokens |
| Language generation | Generates text based on input context |
| General-purpose capabilities | Supports multiple tasks without building a separate model for every task |
| Context-dependent behavior | Responses depend on instructions and available context |

## 3. How LLMs Learn

The development of an LLM typically involves several stages.

```mermaid
flowchart TD
    A[Training Data] --> B[Data Preparation]
    B --> C[Model Pretraining]
    C --> D[Base Model]
    D --> E[Instruction Tuning]
    E --> F[Aligned or Instruction-Following Model]
    F --> G[Application Integration]
    G --> H[User Interaction]
```

The exact training process varies by model provider and model family.

### 3.1 Pretraining

Pretraining is the initial large-scale training stage.

The model learns language patterns from a large training corpus.

Training data may include:

- Books.
- Articles.
- Websites.
- Technical documentation.
- Code.
- Other text-based resources.

For a typical autoregressive language model, the training objective involves predicting the next token from preceding tokens.

For example:

Input:

"Wireless routers provide"

Expected continuation:

"network connectivity"

Through repeated training, the model learns patterns involving grammar, language, facts, concepts, and relationships.

Pretraining creates a base model with broad learned capabilities.

### 3.2 Instruction Tuning

A pretrained model may not reliably follow user instructions.

Instruction tuning uses examples of instructions and appropriate responses to improve its ability to perform requested tasks.

For example:

**Instruction:**

"Summarize the following paragraph in three bullet points."

**Expected response:**

A concise summary containing three relevant bullet points.

Instruction tuning helps transform a general-purpose language model into a more useful assistant.

### 3.3 Alignment and Preference Optimization

Some model-development processes include additional training to improve how models respond to human preferences and safety requirements.

These approaches may use human feedback, preference data, or other optimization methods.

The goals may include:

- Improving helpfulness.
- Reducing harmful outputs.
- Following instructions more consistently.
- Improving response quality.
- Respecting application boundaries.

The methods differ across providers and models.

## 4. How an LLM Generates Responses

At inference time, the model receives an input and generates an output.

Inference refers to using an already-trained model to produce predictions or responses.

A simplified process is shown below.

```mermaid
sequenceDiagram
    participant U as User
    participant A as Application
    participant M as LLM
    U->>A: Submit a question
    A->>M: Send instructions and context
    M->>M: Process input tokens
    M->>M: Predict next token
    M->>M: Repeat token generation
    M-->>A: Return generated response
    A-->>U: Display response
```

For example:

**User Input:**

"What is the purpose of a WAN port?"

**Model Output:**

"A WAN port connects a router to an external network, typically through a modem or an internet service provider's network."

The response is generated from the model's learned patterns and the context provided in the request.

It does not necessarily mean the model has accessed a live product database or verified the information against an official manual.

## 5. LLMs vs. Traditional Software

Traditional software and LLM-based applications have different operating characteristics.

| Aspect | Traditional Software | LLM-Based Applications |
|---|---|---|
| Core mechanism | Explicit programming logic | Learned model behavior |
| Input | Structured or predefined | Often natural language |
| Output | Usually predictable | Probabilistic and variable |
| Rules | Explicitly programmed | Influenced by training and instructions |
| Adaptability | Requires code changes | Can adapt behavior through context and prompts |
| Error types | Logic and implementation errors | Logic errors, hallucinations, ambiguity, and inconsistent outputs |
| Testing | Often exact expected results | Often requires semantic and quality evaluation |

Traditional software remains essential in AI applications.

For example, an LLM may interpret a user's question, but application code should still perform deterministic operations such as:

- Checking user permissions.
- Validating a product identifier.
- Looking up a firmware version.
- Applying business rules.
- Saving a support ticket.

The most reliable applications combine model capabilities with conventional software engineering.

## 6. LLMs Are Not Complete AI Applications

One of the most important concepts in AI Application Engineering is the distinction between a model and an application.

An LLM provides language capabilities, but a complete application needs additional components.

```mermaid
flowchart TD
    A[User] --> B[Application Interface]
    B --> C[Backend]
    C --> D[Prompt and Context Management]
    D --> E[LLM]
    E --> F[Generated Output]
    F --> G[Validation]
    G --> H[Response]

    I[Knowledge Base] --> D
    J[External Tools] --> C
    K[Database] --> C
```

### 6.1 Application Components

| Component | Responsibility |
|---|---|
| User Interface | Collects user input and displays responses |
| Backend | Manages application logic |
| Prompt Management | Builds instructions and context |
| LLM | Processes input and generates output |
| Knowledge Base | Provides external information |
| Retrieval System | Finds relevant information |
| Tools | Perform external operations |
| Validation | Checks output structure and business constraints |
| Database | Stores application data and session information |

These components will be explored in later modules.

## 7. Example: A Technical Knowledge Assistant

Consider an application designed to answer questions about networking products.

A user asks:

"How do I enable EasyMesh on this router?"

A basic LLM may generate a general explanation of EasyMesh.

However, a product-specific answer requires additional information:

- The exact router model.
- Its firmware version.
- Whether EasyMesh is supported.
- The correct configuration procedure.
- Any product-specific limitations.

The application may retrieve the relevant user guide and provide the retrieved information as context to the LLM.

```mermaid
flowchart TD
    A[User Question] --> B[Application]
    B --> C[Identify Product Model]
    C --> D[Search Product Documentation]
    D --> E[Retrieve Relevant Instructions]
    E --> F[LLM]
    F --> G[Generate Grounded Answer]
    G --> H[Display Answer with Sources]
```

This illustrates why LLMs and Knowledge Engineering are complementary.

Knowledge Engineering prepares and manages reliable information.

LLM Application Engineering uses that information to build useful user-facing capabilities.

## 8. Common Misconceptions

### Misconception 1: LLMs Know Everything

LLMs are trained on large datasets, but their knowledge is incomplete and may become outdated.

They may also generate information that sounds plausible but is incorrect.

### Misconception 2: LLMs Search the Internet Automatically

A model does not automatically access the live internet.

Web search must be provided through an application integration, browsing tool, or another external service.

### Misconception 3: A Larger Model Is Always Better

A larger or more capable model may improve certain tasks, but it can also increase cost and latency.

The best model depends on the application requirements.

### Misconception 4: An LLM Can Replace All Software Logic

LLMs are useful for language-related tasks, but deterministic operations should generally remain in application code.

### Misconception 5: A Good Prompt Guarantees a Correct Answer

Prompts influence model behavior but cannot guarantee factual correctness.

Reliable applications also require evidence, validation, testing, and appropriate controls.

## 9. Practical Exercise

### Exercise 1: Identify LLM-Based Applications

Choose three AI applications.

For each application, identify:

1. Its primary purpose.
2. The language tasks it performs.
3. Whether it uses external knowledge.
4. Whether it uses tools.
5. Which operations should be handled by deterministic code.

### Exercise 2: Model vs. Application

Design a simple architecture for an AI assistant that answers questions about networking products.

Separate the following:

- Model capabilities.
- Application logic.
- External knowledge.
- User interface.
- Data storage.

### Exercise 3: Analyze a Response

Ask an LLM the following question:

"What is the default IP address of a wireless router?"

Then investigate:

- Does the model provide a single answer?
- Does the answer depend on the manufacturer?
- Does the model distinguish general information from product-specific information?
- What additional context would be required for an accurate answer?

## 10. Key Takeaways

- LLMs are neural networks trained to process and generate sequences of tokens.
- Pretraining provides broad language capabilities.
- Instruction tuning improves the ability to follow instructions.
- Inference is the process of using a trained model to generate responses.
- An LLM is a component, not a complete application.
- Reliable AI applications combine LLMs with external knowledge, application logic, validation, and evaluation.

## 11. Further Reading

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/)
- [Hugging Face — NLP Course](https://huggingface.co/learn/nlp-course/)
- [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)
- [OpenAI Documentation](https://platform.openai.com/docs/)
