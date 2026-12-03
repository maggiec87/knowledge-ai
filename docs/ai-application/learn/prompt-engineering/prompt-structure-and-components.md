---
title: "Prompt Structure and Components"
sidebar_position: 2
---

# Prompt Structure and Components

## 1. Overview

An effective prompt is more than a question or a short instruction.

For complex AI applications, a prompt may contain several components that work together to guide the model's behavior.

These components define:

- What the model should do.
- What information it should use.
- How it should perform the task.
- What restrictions it must follow.
- How the response should be structured.

Understanding prompt structure helps developers build prompts that are easier to maintain, test, and reuse.

This lesson introduces the main components of a prompt and explains how to combine them into a consistent structure.

### Learning Objectives

By the end of this lesson, you should be able to:

- Identify the main components of a prompt.
- Distinguish instructions, context, and input data.
- Define clear task requirements and constraints.
- Use examples to demonstrate expected behavior.
- Design reusable prompt templates.
- Understand how prompts are assembled in AI applications.

## 2. The Main Components of a Prompt

A structured prompt commonly includes the following components:

1. Role or identity.
2. Task or objective.
3. Context.
4. Input data.
5. Instructions.
6. Constraints.
7. Examples.
8. Output format.

Not every prompt requires all eight components. The structure should match the complexity of the task.

### 2.1 General Structure

```text
ROLE:
Define the model's function or perspective.

TASK:
Describe the task the model must perform.

CONTEXT:
Provide relevant background information.

INPUT:
Provide the content or data to process.

INSTRUCTIONS:
Explain how the task should be completed.

CONSTRAINTS:
Define restrictions and boundaries.

EXAMPLES:
Show representative input-output pairs.

OUTPUT FORMAT:
Specify the expected response structure.
```

### 2.2 Prompt Architecture

```mermaid
flowchart TD
    A["Prompt"] --> B["Role"]
    A --> C["Task"]
    A --> D["Context"]
    A --> E["Input Data"]
    A --> F["Instructions"]
    A --> G["Constraints"]
    A --> H["Examples"]
    A --> I["Output Format"]
    B --> J["LLM"]
    C --> J
    D --> J
    E --> J
    F --> J
    G --> J
    H --> J
    I --> J
    J --> K["Generated Response"]
```

The components provide different types of guidance. Their order and exact representation can vary by application.

## 3. Role: Define the Model's Function

A role describes the function the model should perform in a particular interaction.

Examples:

```text
You are a technical support assistant.
```

```text
You are a Python programming tutor.
```

```text
You are a product documentation reviewer.
```

A role can establish:

- Domain context.
- Communication style.
- Expected perspective.
- Scope of responsibility.

### 3.1 Role Does Not Create Expertise

Assigning a role does not give the model new knowledge or professional qualifications.

For example:

```text
You are an expert network engineer.
```

This instruction may influence the style and focus of the response, but it does not guarantee technical correctness.

For specialized applications, provide authoritative reference material and validate important claims.

## 4. Task: Define the Objective

The task describes the action the model must perform.

A task should be specific and measurable where possible.

Weak task:

```text
Review this document.
```

Improved task:

```text
Review the following troubleshooting instructions.

Identify:
1. Grammar errors.
2. Ambiguous instructions.
3. Inconsistent technical terminology.
4. Missing procedural steps.

Suggest a revised version.
```

### 4.1 Use Clear Action Verbs

Common task verbs include:

| Verb | Intended Operation |
|---|---|
| Explain | Describe a concept |
| Summarize | Condense information |
| Compare | Identify similarities and differences |
| Classify | Assign a category |
| Extract | Identify and return specific information |
| Rewrite | Produce an improved version |
| Translate | Convert content into another language |
| Validate | Check against defined requirements |
| Generate | Create new content |
| Recommend | Suggest an option based on criteria |

### 4.2 Define Success Criteria

For more complex tasks, explain what a successful result should contain.

Example:

```text
Task:
Create a troubleshooting procedure.

Success criteria:
- Each step must describe one action.
- Instructions must be suitable for beginners.
- Expected results must be included where relevant.
- Do not introduce unsupported product features.
```

Success criteria make the task easier to evaluate.

## 5. Context: Provide Relevant Background Information

Context gives the model information needed to interpret the task.

It may include:

- User background.
- Product information.
- Technical environment.
- Business rules.
- Reference documents.
- Previous conversation details.

Example:

```text
Context:

The user is configuring a home Wi-Fi router.

The router supports:
- 2.4 GHz Wi-Fi.
- 5 GHz Wi-Fi.
- WPA2 and WPA3 security.
- Guest network configuration.

The user has basic networking knowledge.
```

Context helps the model produce a response that is more relevant to the actual situation.

### 5.1 Context vs. Instructions

These two components serve different purposes.

**Context describes information.**

```text
The router supports both 2.4 GHz and 5 GHz Wi-Fi bands.
```

**Instructions describe what to do.**

```text
Explain when users should select each Wi-Fi band.
```

Keeping them separate makes prompts easier to understand and maintain.

## 6. Input Data: Identify What the Model Should Process

Input data is the content on which the model performs the task.

Examples include:

- A paragraph.
- A product specification.
- A customer support request.
- A JSON object.
- A document excerpt.
- A conversation transcript.

Example:

```text
INPUT:

The WR3000 router supports Wi-Fi 6, four Gigabit LAN ports,
one Gigabit WAN port, and WPA3 security.
```

For complex prompts, clearly separate input data from instructions.

This helps reduce ambiguity and makes prompt templates reusable.

## 7. Instructions: Explain How to Complete the Task

Instructions define the expected process or behavior.

Example:

```text
Instructions:

1. Read the supplied product specification.
2. Extract the supported network interfaces.
3. Separate WAN and LAN ports.
4. Preserve the original technical terminology.
5. Do not infer missing specifications.
```

Instructions can also define priorities.

For example:

```text
If accuracy and brevity conflict, prioritize accuracy.
```

### 7.1 Use Explicit Instructions

Avoid vague phrases such as:

- Make it better.
- Be professional.
- Give a good answer.
- Explain properly.

Replace them with observable requirements.

For example:

```text
Use short sentences.
Define technical terms before using them.
Use numbered steps for procedures.
Avoid unnecessary introductory paragraphs.
```

## 8. Constraints: Define Boundaries

Constraints describe what the model must or must not do.

Common constraints include:

- Maximum response length.
- Allowed information sources.
- Language.
- Tone.
- Formatting rules.
- Prohibited assumptions.
- Safety requirements.

Example:

```text
Constraints:

- Use only the supplied reference material.
- Do not invent product specifications.
- Do not change model names or numerical values.
- Use simple English.
- Keep the answer under 200 words.
```

### 8.1 Hard and Soft Constraints

**Hard constraints** are requirements that should be validated programmatically when possible.

Examples:

- A required JSON schema.
- A maximum number of records.
- An allowed category list.
- A mandatory field.

**Soft constraints** guide response quality.

Examples:

- Be concise.
- Use a friendly tone.
- Prefer practical examples.
- Avoid unnecessary jargon.

A prompt can communicate both types, but hard constraints should not depend on the prompt alone.

## 9. Examples: Demonstrate Expected Behavior

Examples show the model what a suitable response looks like.

They are especially useful for:

- Classification.
- Information extraction.
- Text transformation.
- Consistent writing styles.
- Structured response generation.

Example:

```text
Task:
Classify the support request.

Example 1:
Input: How do I change the Wi-Fi password?
Output: Wireless Configuration

Example 2:
Input: The Internet LED is off.
Output: Connectivity

Example 3:
Input: How do I install a firmware update?
Output: Firmware

Now classify:

Input: The router cannot detect the WAN cable.
Output:
```

Examples should be representative of real application inputs.

Poor or contradictory examples can teach the model undesirable patterns.

## 10. Output Format: Define the Expected Result

The output format specifies how the model should return its response.

Common formats include:

- Plain text.
- Markdown.
- Bullet lists.
- Tables.
- JSON.
- XML.
- Application-specific structured data.

Example:

```text
Return the result using this structure:

## Problem
Describe the reported issue.

## Possible Causes
List the most likely causes.

## Troubleshooting
Provide numbered steps.

## Expected Result
Explain what the user should observe.
```

For machine-readable responses, use a schema or provider-supported structured output feature where available.

## 11. Putting the Components Together

The following example combines the main components into a reusable prompt.

### Example: Technical Documentation Reviewer

```text
ROLE:

You are a technical documentation reviewer
specializing in networking products.

TASK:

Review the supplied user guide content and improve its clarity.

CONTEXT:

The target audience consists of home users
with basic networking knowledge.

INPUT:

{{document_content}}

INSTRUCTIONS:

1. Identify unclear or ambiguous sentences.
2. Check grammar and technical terminology.
3. Preserve the original technical meaning.
4. Rewrite sentences that are difficult to understand.
5. Explain important changes.

CONSTRAINTS:

- Use clear and concise English.
- Do not invent product specifications.
- Preserve model names and numerical values.
- Do not remove essential technical information.

OUTPUT FORMAT:

Return a Markdown table with these columns:

| Original Text | Issue | Revised Text | Explanation |
```

### 11.1 Prompt Assembly

```mermaid
flowchart TD
    A["Application Data"] --> B["Prompt Template"]
    C["User Input"] --> B
    D["Retrieved Context"] --> B
    E["System Instructions"] --> B
    B --> F["Prompt Assembly"]
    F --> G["LLM API"]
    G --> H["Response"]
    H --> I["Output Validation"]
```

In a real application, the prompt template is usually stored in code or a prompt management system.

Dynamic values are inserted at runtime.

## 12. Prompt Templates and Variables

A prompt template is a reusable prompt containing placeholders.

Example:

```text
You are a technical support assistant.

Product:
{{product_name}}

User Question:
{{user_question}}

Reference Information:
{{retrieved_context}}

Answer the question using the reference information.
If the answer is not supported, state that the information is unavailable.
```

Variables allow the same prompt structure to be reused with different inputs.

### 12.1 Benefits of Prompt Templates

- Consistent instructions.
- Easier maintenance.
- Reusable task definitions.
- Easier testing.
- Separation of application logic and prompt content.
- Simpler version management.

### 12.2 Variable Validation

Applications should validate variables before inserting them into prompts.

For example:

- Check that required fields are present.
- Limit input length.
- Validate data types.
- Sanitize or encode content where appropriate.
- Clearly separate untrusted input from instructions.

Prompt templates should not be treated as a security boundary.

## 13. Practical Exercise

### Exercise 1: Identify Prompt Components

Analyze this prompt:

```text
You are a product support assistant.

A customer is using a dual-band Wi-Fi router.

Explain why a device may connect to 2.4 GHz Wi-Fi
instead of 5 GHz Wi-Fi.

Use simple English.

Include three possible reasons and one troubleshooting suggestion
for each reason.

Do not assume that every client device supports 5 GHz.
```

Identify:

1. Role.
2. Context.
3. Task.
4. Instructions.
5. Constraints.
6. Output requirements.

### Exercise 2: Build a Prompt Template

Create a reusable prompt for summarizing product release notes.

The prompt should include:

- Product model.
- Firmware version.
- Release date.
- New features.
- Bug fixes.
- Known issues.
- Output format.

Use placeholders for dynamic information.

### Exercise 3: Test Prompt Components

Start with a basic prompt and gradually add:

1. Role.
2. Context.
3. Constraints.
4. Examples.
5. Output format.

Compare the results after each change.

Record which components produce meaningful improvements.

## 14. Key Takeaways

- Structured prompts separate different types of information.
- Role defines the model's function or perspective.
- Task defines the required operation.
- Context provides background information.
- Input data identifies the content to process.
- Instructions explain how to complete the task.
- Constraints define boundaries.
- Examples demonstrate expected behavior.
- Output specifications define the response structure.
- Prompt templates support reusable application workflows.
- Important constraints should also be enforced through application code.

## 15. Further Reading

1. OpenAI — [Prompt Engineering](https://platform.openai.com/docs/guides/prompt-engineering)
2. Anthropic — [Prompt Engineering Overview](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview)
3. Google — [Prompt Design Strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies)
4. DAIR.AI — [Prompt Engineering Guide](https://www.promptingguide.ai/)

---

**Next Lesson:** Zero-shot and Few-shot Prompting
