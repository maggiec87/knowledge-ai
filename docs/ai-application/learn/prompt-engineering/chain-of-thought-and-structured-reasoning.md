---
title: "Chain-of-Thought and Structured Reasoning"
sidebar_position: 4
---

# Chain-of-Thought and Structured Reasoning

## 1. Overview

Some tasks require more than a direct response.

For example, an AI assistant may need to:

- Compare multiple technical conditions.
- Diagnose a connectivity problem.
- Evaluate several possible causes.
- Follow a multi-step procedure.
- Calculate a result.
- Make a decision based on multiple criteria.

These tasks require the model to consider multiple pieces of information before producing a final answer.

Chain-of-thought prompting and structured reasoning techniques are used to guide models through complex tasks.

However, generated reasoning text should not automatically be treated as proof that the conclusion is correct.

Reliable applications should combine structured reasoning with evidence, validation, and deterministic tools where appropriate.

### Learning Objectives

By the end of this lesson, you should be able to:

- Explain multi-step reasoning tasks.
- Understand chain-of-thought prompting.
- Distinguish reasoning instructions from structured output.
- Use decomposition and verification strategies.
- Apply structured reasoning to troubleshooting.
- Understand the limitations and risks of generated reasoning.
- Design reliable reasoning workflows.

## 2. What Is Multi-Step Reasoning?

A simple task may require one direct operation.

Example:

```text
What is 2 + 3?
```

A more complex task may require several dependent operations.

Example:

```text
A router has four LAN ports.

Two computers and one network printer are connected.

How many LAN ports remain available?
```

The solution requires:

1. Identifying the total number of ports.
2. Counting the connected devices.
3. Subtracting the used ports from the total.

$$
4 - 3 = 1
$$

The answer is one available LAN port.

This is a simple example of multi-step reasoning.

## 3. What Is Chain-of-Thought Prompting?

Chain-of-thought (CoT) prompting is a technique that encourages a model to approach a problem through intermediate reasoning steps.

Instead of requesting only a final answer, a prompt may ask the model to consider the relevant parts of a problem.

Example:

```text
A router has four LAN ports.

Two computers and one network printer are connected.

Determine how many LAN ports remain available.

Consider:
1. The total number of LAN ports.
2. The number of connected devices.
3. The number of remaining ports.

Provide the calculation and final answer.
```

The model is guided to organize the problem into smaller operations.

### 3.1 Basic Workflow

```mermaid
flowchart TD
    A["Complex Problem"] --> B["Identify Relevant Information"]
    B --> C["Break Down the Problem"]
    C --> D["Evaluate Each Step"]
    D --> E["Combine Results"]
    E --> F["Final Answer"]
```

### 3.2 Why Use Chain-of-Thought Prompting?

It may help with tasks that require:

- Multiple conditions.
- Sequential analysis.
- Comparison.
- Logical deduction.
- Planning.
- Intermediate calculations.

Its effectiveness depends on the model, task, prompt, and evaluation method.

## 4. Step-by-Step Reasoning vs. Direct Answering

Consider this question:

```text
A router supports both 2.4 GHz and 5 GHz Wi-Fi.

A device is located far from the router and has difficulty
maintaining a connection.

Which band should the user try first?
```

A direct response might be:

```text
Try the 2.4 GHz band first.
```

A structured response might be:

```text
Relevant conditions:
- The device is far from the router.
- 2.4 GHz generally offers better coverage than 5 GHz.
- Actual performance also depends on interference and obstacles.

Recommendation:
Try connecting to the 2.4 GHz band first.
```

The second response makes the relevant factors and conclusion easier to inspect.

However, the technical recommendation should still be checked against the actual device and environment.

## 5. Problem Decomposition

Problem decomposition breaks a complex task into smaller, manageable subtasks.

### 5.1 Example: Troubleshooting

User request:

```text
My router connects to the Internet, but my laptop cannot access websites.
```

A troubleshooting assistant can decompose the task into:

1. Determine whether the issue affects one device or multiple devices.
2. Check whether the laptop is connected to Wi-Fi.
3. Check whether the laptop has a valid IP address.
4. Test whether the router can reach the Internet.
5. Check DNS resolution.
6. Identify the likely problem area.

```mermaid
flowchart TD
    A["Internet Access Problem"] --> B["Check Other Devices"]
    B --> C{"Do Other Devices Work?"}
    C -->|Yes| D["Investigate Laptop"]
    C -->|No| E["Investigate Router or WAN"]
    D --> F["Check Wi-Fi Connection"]
    F --> G["Check IP Configuration"]
    G --> H["Test DNS and Connectivity"]
    E --> I["Check WAN Status"]
    I --> J["Check ISP Connection"]
```

This approach makes the troubleshooting process more systematic.

### 5.2 Decomposition Prompt

```text
Analyze the reported network problem.

First identify the information already available.

Then divide the troubleshooting task into smaller checks.

For each check, provide:
- What to inspect.
- Why the check matters.
- What different results may indicate.

Do not assume that an unverified condition is true.
```

## 6. Structured Reasoning Patterns

Different tasks benefit from different reasoning structures.

### 6.1 Comparison

Use a comparison structure when evaluating alternatives.

Example:

```text
Compare 2.4 GHz and 5 GHz Wi-Fi.

Evaluate:
- Coverage.
- Typical speed.
- Interference.
- Compatibility.
- Recommended use cases.

Return a comparison table and a short conclusion.
```

### 6.2 Cause-and-Effect Analysis

Use a cause-and-effect structure to investigate possible problems.

Example:

```text
A router's Internet LED is off.

List possible causes.

For each cause, explain:
- The relevant condition.
- How to verify it.
- The next troubleshooting action.
```

### 6.3 Decision Analysis

Use a decision structure when a recommendation depends on several criteria.

Example:

```text
Recommend a Wi-Fi band based on:

- Distance from the router.
- Required bandwidth.
- Device compatibility.
- Wireless interference.

Explain the recommendation and identify any assumptions.
```

### 6.4 Procedure Planning

Use a sequence when tasks must be completed in a particular order.

Example:

```text
Create a procedure for updating router firmware.

Include:
1. Preparation.
2. Firmware verification.
3. Backup considerations.
4. Update operation.
5. Reboot and verification.

Do not invent product-specific menu names.
```

## 7. Common Reasoning Techniques

### 7.1 Zero-Shot Chain-of-Thought

This approach adds a reasoning instruction without providing examples.

Example:

```text
Analyze the problem step by step and provide a concise conclusion.

Problem:
A switch has 24 ports. Five devices are connected.
How many ports remain unused?
```

The model is asked to organize the task without receiving a sample solution.

### 7.2 Few-Shot Chain-of-Thought

This approach provides examples that demonstrate how a reasoning task should be structured.

Example:

```text
Example:

Problem:
A switch has 8 ports. Three devices are connected.

Calculation:
8 - 3 = 5

Answer:
Five ports remain available.

Now solve:

Problem:
A switch has 24 ports. Five devices are connected.
```

Examples can demonstrate the expected calculation or response format.

### 7.3 Least-to-Most Prompting

Least-to-most prompting decomposes a difficult problem into simpler subproblems and solves them in sequence.

For example, a network troubleshooting task might first identify the affected devices, then check local connectivity, and finally investigate Internet access.

This is useful when later steps depend on earlier results.

### 7.4 Self-Consistency

Self-consistency is an approach that samples multiple reasoning paths and selects a result based on agreement or another aggregation strategy.

It can be useful for some reasoning tasks, but it has trade-offs:

- Additional model calls.
- Higher latency.
- Higher cost.
- Potentially correlated errors.

Agreement between multiple generated responses does not prove correctness.

### 7.5 ReAct: Reasoning and Acting

ReAct combines reasoning-oriented decision making with actions performed through tools.

A simplified workflow is:

1. Interpret the user request.
2. Decide which information or action is needed.
3. Call an appropriate tool.
4. Observe the result.
5. Decide what to do next.
6. Produce a final response.

```mermaid
flowchart TD
    A["User Request"] --> B["LLM Decision"]
    B --> C["Select Tool"]
    C --> D["Execute Tool"]
    D --> E["Observe Result"]
    E --> F{"More Information Needed?"}
    F -->|Yes| B
    F -->|No| G["Final Response"]
```

ReAct is especially relevant to tool-using AI agents, which are covered in a later module.

## 8. Structured Reasoning vs. Hidden Reasoning

A distinction is important when designing production prompts.

An application may ask a model to provide:

- Relevant evidence.
- A concise explanation.
- A calculation.
- A decision summary.
- Assumptions.
- A final result.

This is different from requiring the model to expose every internal reasoning step.

Internal reasoning traces may be unavailable, unreliable, or inappropriate to expose.

For production applications, focus on outputs that can be inspected and verified.

### Example

Instead of:

```text
Show every internal thought you have.
```

Use:

```text
Provide:
- Relevant facts from the supplied information.
- The calculation or decision rule used.
- Any assumptions.
- The final answer.
```

This produces a more useful and auditable response format.

## 9. Limitations of Chain-of-Thought Prompting

### 9.1 A Plausible Explanation Can Still Be Wrong

A model may generate a convincing explanation that contains an incorrect assumption or calculation.

Generated reasoning is not equivalent to a verified proof.

### 9.2 More Steps Do Not Guarantee Better Results

Longer explanations may introduce additional opportunities for mistakes.

A concise and verifiable answer may be preferable.

### 9.3 Arithmetic and Exact Computation

For important calculations, use deterministic tools.

For example:

- Python.
- A calculator.
- A database query.
- A validated business rule.

The LLM can determine which calculation is needed, while software performs the calculation.

### 9.4 Complex Tasks May Need External Information

A model cannot reliably reason about facts that it does not know and that are not provided in its context.

Use retrieval or tools to obtain the required evidence.

### 9.5 Reasoning Can Be Sensitive to Input Quality

Missing, ambiguous, or contradictory input can lead to incorrect conclusions.

The application should validate inputs and ask for clarification when necessary.

## 10. A Reliable Structured Reasoning Architecture

A production system can separate reasoning, evidence, execution, and verification.

```mermaid
flowchart TD
    A["User Request"] --> B["Task Analysis"]
    B --> C["Task Decomposition"]
    C --> D["Retrieve Evidence"]
    D --> E["Reasoning or Decision"]
    E --> F["Tool Execution"]
    F --> G["Result Validation"]
    G --> H{"Valid Result?"}
    H -->|No| I["Retry or Request Clarification"]
    I --> B
    H -->|Yes| J["Generate Final Response"]
```

This architecture avoids relying exclusively on generated text.

For critical tasks, the system should define which operations require deterministic verification or human approval.

## 11. Practical Exercise

### Exercise 1: Decompose a Troubleshooting Problem

Problem:

```text
A user can connect to Wi-Fi but cannot access the Internet.
```

Create a structured troubleshooting plan.

Include:

- Initial questions.
- Possible causes.
- Verification steps.
- Expected observations.
- Next actions.

### Exercise 2: Compare Reasoning Structures

Use the same problem with three prompts:

1. Direct answer.
2. Step-by-step task decomposition.
3. Structured analysis with evidence and assumptions.

Compare:

- Accuracy.
- Completeness.
- Clarity.
- Length.
- Verifiability.

### Exercise 3: Design a Tool-Assisted Reasoning Task

Create a prompt for calculating the number of available switch ports.

Then design a simple workflow in which:

1. The LLM extracts the total port count.
2. The LLM extracts the number of connected devices.
3. A Python function performs the calculation.
4. The application validates the result.
5. The LLM explains the result.

### Exercise 4: Identify Unsupported Reasoning

Give an LLM an incomplete technical scenario.

Check whether it:

- Invents missing facts.
- Identifies assumptions.
- Requests clarification.
- Distinguishes confirmed information from possible causes.

## 12. Key Takeaways

- Multi-step reasoning is required for complex tasks.
- Chain-of-thought prompting encourages intermediate task analysis.
- Problem decomposition makes complex tasks easier to manage.
- Comparison, cause-and-effect, decision, and planning structures support different tasks.
- Zero-shot and few-shot approaches can be combined with reasoning prompts.
- Self-consistency and ReAct are useful concepts for advanced AI workflows.
- Generated reasoning is not proof of correctness.
- Applications should expose concise, verifiable explanations rather than depend on unrestricted internal reasoning traces.
- Use deterministic tools for calculations and critical operations.

## 13. Further Reading

1. Wei et al. — [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/abs/2201.11903)
2. Wang et al. — [Self-Consistency Improves Chain of Thought Reasoning in Language Models](https://arxiv.org/abs/2203.11171)
3. Zhou et al. — [Least-to-Most Prompting Enables Complex Reasoning in Large Language Models](https://arxiv.org/abs/2205.10625)
4. Yao et al. — [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)
5. OpenAI — [Prompt Engineering](https://platform.openai.com/docs/guides/prompt-engineering)

---

**Next Lesson:** System Prompts and Role Instructions
