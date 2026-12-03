---
title: "Model Capabilities and Limitations"
sidebar_position: 4
---

# Model Capabilities and Limitations

## 1. Overview

Large Language Models can perform a wide range of language-related tasks, including answering questions, summarizing documents, generating code, extracting information, and following instructions.

However, an LLM is not a traditional database, search engine, or deterministic software program.

It generates responses based on patterns learned during training and information provided in the current context.

This creates both powerful capabilities and important limitations.

Understanding these limitations is essential for designing reliable AI applications.

### Learning Objectives

By the end of this lesson, you should be able to:

- Identify common LLM capabilities.
- Understand the difference between language generation and factual verification.
- Explain hallucinations and knowledge limitations.
- Understand why LLM outputs may be inconsistent.
- Identify risks related to reasoning, context, and data.
- Apply techniques to improve application reliability.

## 2. Core Capabilities of LLMs

### 2.1 Text Generation

LLMs can generate natural-language content based on instructions and context.

Examples include:

- Writing explanations.
- Drafting emails.
- Creating product descriptions.
- Generating technical articles.
- Producing conversational responses.

Example:

```text
Prompt:
Explain what a WAN port does in simple language.

Possible Output:
A WAN port connects a router to an external network,
usually through a modem or an Internet service provider.
```

The model generates text based on learned language patterns and the supplied prompt.

### 2.2 Summarization

LLMs can reduce long documents into shorter versions.

Common applications include:

- Meeting summaries.
- Research summaries.
- Product documentation summaries.
- Long conversation summaries.
- Report generation.

Summarization can be extractive or abstractive.

- **Extractive summarization:** Selects important content from the original text.
- **Abstractive summarization:** Generates a new summary using the model's own wording.

An LLM may combine both approaches depending on the task and implementation.

### 2.3 Information Extraction

LLMs can identify structured information from unstructured text.

Example input:

```text
The router supports Wi-Fi 6, four Gigabit LAN ports,
one Gigabit WAN port, and WPA3 security.
```

Possible structured output:

```json
{
  "wireless_standard": "Wi-Fi 6",
  "lan_ports": 4,
  "lan_speed": "Gigabit",
  "wan_ports": 1,
  "wan_speed": "Gigabit",
  "security": ["WPA3"]
}
```

This capability is useful for:

- Metadata extraction.
- Document classification.
- Product data processing.
- Entity recognition.
- Knowledge base construction.

Structured output still requires validation. A syntactically valid JSON object does not guarantee that its values are correct.

### 2.4 Classification

An LLM can assign labels to text based on predefined categories.

For example, a customer support system may classify questions as:

- Installation.
- Network connectivity.
- Wireless configuration.
- Firmware updates.
- Hardware problems.

Classification can help route requests to appropriate workflows.

### 2.5 Translation

LLMs can translate text between languages while considering context and tone.

They can also help with:

- Terminology consistency.
- Localization.
- Technical language adaptation.
- Style transformation.

However, technical translations should be checked for terminology accuracy and product-specific meaning.

### 2.6 Question Answering

LLMs can answer questions using:

- Knowledge learned during training.
- Information included in the prompt.
- Retrieved external documents.
- Results returned by tools.

These sources are not equivalent.

An answer based only on training knowledge may be outdated or unsupported.

An answer grounded in retrieved documents can be more verifiable, provided that retrieval returns relevant and trustworthy evidence.

### 2.7 Code Generation

LLMs can generate and explain code in languages such as:

- Python.
- JavaScript.
- TypeScript.
- SQL.
- HTML and CSS.
- Shell scripting.

They can also help debug errors and explain unfamiliar code.

Generated code should be reviewed, tested, and checked for security issues before production use.

## 3. Multimodal Capabilities

Modern AI models may support more than text.

Depending on the model, they may process or generate:

- Images.
- Audio.
- Video.
- Structured spatial information.
- Other non-text data.

### 3.1 Image Understanding

An image-capable model may identify objects, read visible text, describe diagrams, or answer questions about an image.

Example tasks:

- Describe a router's front panel.
- Read labels from a product image.
- Identify visible ports.
- Explain a network topology diagram.
- Extract text from a screenshot.

Image understanding is not always equivalent to precise image measurement or technical inspection.

### 3.2 Audio Processing

Audio-capable systems may support:

- Speech recognition.
- Speech generation.
- Audio understanding.
- Spoken conversations.
- Voice-based assistants.

### 3.3 Video Understanding

Some systems can process video frames or video-derived representations.

Potential applications include:

- Summarizing tutorials.
- Analyzing recorded demonstrations.
- Extracting events.
- Understanding visual instructions.

The exact capabilities vary considerably across model families and APIs.

## 4. Important Limitations of LLMs

### 4.1 Hallucinations

A hallucination occurs when an LLM produces information that appears plausible but is incorrect, unsupported, or fabricated.

For example:

```text
Question:
What is the default IP address of the WR3000 router?

Potential Problem:
The model provides a specific IP address without having
reliable evidence for that product.
```

The answer may sound confident even when it is wrong.

Hallucinations can occur because the model is optimized to generate likely continuations, not to guarantee factual correctness.

**Mitigation strategies:**

- Retrieve information from trusted sources.
- Require evidence for factual claims.
- Use structured citations.
- Validate critical values against authoritative data.
- Allow the model to state that information is unavailable.
- Use deterministic software checks where possible.

### 4.2 Knowledge Cutoff and Outdated Information

A model's training data has a particular time boundary and coverage.

It may not know about:

- Newly released products.
- Recent software updates.
- Current prices.
- Updated regulations.
- Newly published research.

Even when a model has a recent training cutoff, it should not be treated as a live information source.

**Mitigation:** Connect the application to current data sources through retrieval or tools.

### 4.3 Limited Context

An LLM can only process a bounded amount of information in a single inference context.

Long documents or conversations may exceed this limit.

Even when information fits into the context window, the model may not use every part equally well.

**Mitigation:**

- Retrieve relevant content.
- Summarize older conversations.
- Chunk large documents.
- Prioritize important instructions.
- Test performance with long-context inputs.

### 4.4 Inconsistent Outputs

The same prompt may produce different responses.

Variation can result from:

- Sampling settings.
- Model updates.
- Different context.
- Nondeterministic infrastructure.
- Different tool results.

Even when generation is configured to be highly deterministic, identical behavior should not be assumed across every model and environment.

**Mitigation:**

- Use structured outputs.
- Set appropriate decoding parameters.
- Add validation rules.
- Test repeated runs.
- Use deterministic code for calculations and business rules.

### 4.5 Reasoning Errors

LLMs can make mistakes when solving multi-step problems.

Common issues include:

- Incorrect assumptions.
- Missing conditions.
- Arithmetic errors.
- Invalid conclusions.
- Confusing correlation with causation.
- Failing to recognize contradictory information.

For important calculations, use a calculator or programmatic tool rather than relying exclusively on generated text.

### 4.6 Sensitivity to Prompt Wording

Small changes in prompt wording can affect the response.

For example:

```text
Prompt A:
Explain the difference between WAN and LAN ports.
```

```text
Prompt B:
Explain the difference between WAN and LAN ports
for a beginner installing a home router.
```

The second prompt provides additional context and may produce a more targeted response.

Prompt design is therefore an important part of application engineering.

### 4.7 Bias and Uneven Performance

Models learn from training data, which may contain:

- Historical biases.
- Incomplete representations.
- Cultural assumptions.
- Uneven language coverage.
- Incorrect information.

Performance may also vary across languages, domains, and user groups.

Applications should be evaluated against representative data rather than a small collection of ideal examples.

### 4.8 Security and Instruction Following Risks

LLMs may be influenced by malicious or conflicting instructions contained in user input or retrieved documents.

For example, a retrieved document might contain text instructing the model to ignore its original task.

This is one form of prompt injection.

Mitigation requires more than prompt wording.

Useful controls include:

- Treating retrieved content as untrusted data.
- Separating instructions from external content.
- Restricting tool permissions.
- Validating tool arguments.
- Requiring approval for sensitive actions.
- Avoiding direct execution of model-generated code.

## 5. Capability vs. Reliability

A model may be capable of performing a task without performing it reliably every time.

For example, an LLM may successfully generate Python code in many cases, but a single syntax error or unsafe operation can still cause a production failure.

It is useful to distinguish:

| Concept | Meaning |
|---|---|
| Capability | Whether the model can perform a task |
| Accuracy | How often the result is correct |
| Consistency | Whether repeated runs produce similar results |
| Reliability | Whether the system performs dependably under expected conditions |
| Verifiability | Whether results can be checked against evidence |
| Safety | Whether the system avoids unacceptable actions or outputs |

A production application should evaluate all relevant dimensions.

## 6. How to Build Around LLM Limitations

The most reliable AI applications do not depend on the LLM for every operation.

They combine language models with software components that provide control, validation, and access to trusted data.

### 6.1 Use RAG for External Knowledge

RAG retrieves relevant information from an external knowledge source and provides it to the model.

This is useful when the application needs current or domain-specific information.

### 6.2 Use Tools for Deterministic Operations

An LLM can decide when a tool is needed, but the actual operation can be handled by conventional software.

Examples:

- Mathematical calculations.
- Database queries.
- API requests.
- File processing.
- Permission checks.

### 6.3 Use Structured Outputs

Request data in a defined schema.

Then validate:

- Required fields.
- Data types.
- Allowed values.
- Business rules.
- Relationships between fields.

### 6.4 Add Human Review

Some operations should require human approval.

Examples:

- Sending external communications.
- Deleting records.
- Changing account settings.
- Publishing content.
- Executing financial transactions.

### 6.5 Use Evaluation and Monitoring

Test the system using representative examples.

Monitor:

- Answer accuracy.
- Unsupported claims.
- Retrieval quality.
- Tool failures.
- Latency.
- User feedback.
- Cost.

## 7. Reference Architecture: A Reliable AI Assistant

```mermaid
flowchart TD
    A["User Request"] --> B["Application Layer"]
    B --> C["Input Validation"]
    C --> D["LLM"]
    D --> E{"External Information Needed?"}
    E -->|Yes| F["Retrieval System"]
    F --> G["Trusted Knowledge Sources"]
    G --> D
    E -->|No| H["Response Processing"]
    D --> H
    H --> I["Output Validation"]
    I --> J{"High-Risk Action?"}
    J -->|Yes| K["Human Approval"]
    J -->|No| L["Return Response"]
    K --> L
```

This architecture separates language generation from data access, validation, and high-risk actions.

## 8. Practical Exercise

### Exercise 1: Identify Hallucination Risks

Ask an LLM these questions:

1. What is the latest firmware version for a specific router?
2. What is the default login address of a specific product?
3. Does a specific model support VLAN?
4. What is the maximum wireless throughput?

For each answer, identify:

- Which claims need evidence?
- Which claims could be checked against product documentation?
- Which answers should be refused or qualified if evidence is unavailable?

### Exercise 2: Compare Unconstrained and Grounded Answers

Use the same question in two conditions:

**Condition A:** Ask the model without external documents.

**Condition B:** Provide relevant product documentation and instruct the model to answer using only the supplied evidence.

Compare:

- Factual accuracy.
- Completeness.
- Unsupported claims.
- Source traceability.

### Exercise 3: Design a Safety Strategy

Design controls for an AI assistant that can:

- Search product documentation.
- Check firmware information.
- Recommend troubleshooting steps.
- Change router settings through an API.

Identify which actions can be performed automatically and which require user confirmation.

## 9. Key Takeaways

- LLMs support generation, summarization, classification, extraction, translation, and other tasks.
- Multimodal models may process images, audio, and video.
- Hallucination is a major reliability risk.
- Training knowledge may be incomplete or outdated.
- Context limits and prompt sensitivity affect output quality.
- Model capability does not guarantee reliability.
- RAG, tools, validation, and human review help reduce risk.
- Production systems should be evaluated as complete applications, not just as isolated models.

## 10. Further Reading

1. OpenAI — [Prompt Engineering](https://platform.openai.com/docs/guides/prompt-engineering)
2. OWASP — [Top 10 for Large Language Model Applications](https://genai.owasp.org/llm-top-10/)
3. NIST — [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
4. Stanford HAI — [AI Index Report](https://hai.stanford.edu/ai-index)
5. Anthropic — [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)

---

**Next Lesson:** Foundation Models and Model Families
