---
title: "Zero-shot and Few-shot Prompting"
sidebar_position: 3
---

# Zero-shot and Few-shot Prompting

## 1. Overview

LLMs can perform many tasks without receiving task-specific examples. However, some tasks require a clearer demonstration of the expected behavior.

Zero-shot and few-shot prompting are two common techniques for guiding model behavior.

- **Zero-shot prompting** asks the model to perform a task using instructions alone.
- **Few-shot prompting** provides a small number of examples before the model performs the task.
- **One-shot prompting** provides one example.

These techniques are useful for classification, extraction, text transformation, and other tasks where the expected behavior can be demonstrated.

This lesson explains how they work and how to evaluate their effectiveness.

### Learning Objectives

By the end of this lesson, you should be able to:

- Explain zero-shot, one-shot, and few-shot prompting.
- Understand how examples influence model outputs.
- Design representative examples.
- Select examples for classification and extraction tasks.
- Recognize common few-shot prompting problems.
- Compare prompting strategies through testing.

## 2. Zero-Shot Prompting

### 2.1 Definition

Zero-shot prompting asks an LLM to complete a task without providing task-specific input-output examples.

The prompt relies on the model's pretrained and instruction-following capabilities.

Example:

```text
Classify the following support request into one category:

- Installation
- Connectivity
- Wireless Configuration
- Firmware
- Hardware

Request:
The router cannot connect to the Internet.
```

The model must interpret the task and select a category without seeing examples.

### 2.2 Zero-Shot Workflow

```mermaid
flowchart TD
    A["Task Instructions"] --> B["User Input"]
    B --> C["LLM"]
    C --> D["Generated Result"]
```

### 2.3 When to Use Zero-Shot Prompting

Zero-shot prompting is useful when:

- The task is relatively straightforward.
- The model already understands the requested operation.
- Examples are unavailable.
- Prompt length should be minimized.
- A quick baseline is needed.

### 2.4 Advantages

- Simple to implement.
- Requires fewer prompt tokens.
- Easy to maintain.
- Does not require example datasets.
- Suitable for many general-purpose tasks.

### 2.5 Limitations

Zero-shot prompting may struggle when:

- Categories are highly specialized.
- The task has unusual rules.
- The desired output format is unfamiliar.
- Similar categories are difficult to distinguish.
- The model interprets instructions differently from the application designer.

## 3. One-Shot Prompting

### 3.1 Definition

One-shot prompting provides one example of the desired input-output behavior.

Example:

```text
Classify the support request.

Example:

Input:
How do I change my Wi-Fi password?

Output:
Wireless Configuration

Now classify:

Input:
The router cannot connect to the Internet.

Output:
```

The example demonstrates how the task should be performed.

### 3.2 When to Use One-Shot Prompting

One-shot prompting can be useful when:

- The task format needs clarification.
- A single example demonstrates the desired transformation.
- The model needs a reference for the expected output.
- The task is simple but has a specific response convention.

One example may not be enough to demonstrate complex category boundaries.

## 4. Few-Shot Prompting

### 4.1 Definition

Few-shot prompting provides multiple examples to demonstrate a task.

Example:

```text
Classify support requests using the following examples.

Example 1:

Input:
How do I change my Wi-Fi password?

Output:
Wireless Configuration

Example 2:

Input:
The Internet LED is off.

Output:
Connectivity

Example 3:

Input:
How do I install a firmware update?

Output:
Firmware

Example 4:

Input:
The router does not power on.

Output:
Hardware

Now classify:

Input:
The router cannot detect the WAN cable.

Output:
```

The examples provide a clearer representation of the expected classification behavior.

### 4.2 Few-Shot Workflow

```mermaid
flowchart TD
    A["Task Instructions"] --> D["Prompt"]
    B["Example 1"] --> D
    C["Example 2 ... N"] --> D
    E["New User Input"] --> D
    D --> F["LLM"]
    F --> G["Generated Result"]
```

### 4.3 How Many Examples Should Be Used?

There is no universal number.

The appropriate number depends on:

- Task complexity.
- Model capability.
- Context window.
- Prompt token budget.
- Diversity of inputs.
- Number of category boundaries.

A practical starting point is to use a small number of representative examples and increase them only when evaluation demonstrates a benefit.

More examples do not automatically produce better results.

## 5. Comparing Zero-Shot, One-Shot, and Few-Shot Prompting

| Technique | Examples | Main Advantage | Main Limitation |
|---|---:|---|---|
| Zero-shot | 0 | Simple and token-efficient | May misunderstand specialized behavior |
| One-shot | 1 | Demonstrates the expected format | Limited coverage |
| Few-shot | Several | Shows multiple patterns and edge cases | Uses more context and requires example maintenance |

### 5.1 Example Comparison

Task: Extract product information.

Input:

```text
The WR3000 is a Wi-Fi 6 router with four Gigabit LAN ports
and one Gigabit WAN port.
```

**Zero-shot prompt:**

```text
Extract the model name and network interfaces from this text.
Return JSON.
```

**One-shot prompt:**

```text
Example:

Input:
The AX1500 has three Gigabit LAN ports and one Gigabit WAN port.

Output:
{
  "model": "AX1500",
  "lan_ports": 3,
  "wan_ports": 1
}

Now process:

Input:
The WR3000 is a Wi-Fi 6 router with four Gigabit LAN ports
and one Gigabit WAN port.
```

**Few-shot prompt:**

```text
Example 1:

Input:
The AX1500 has three Gigabit LAN ports and one Gigabit WAN port.

Output:
{
  "model": "AX1500",
  "lan_ports": 3,
  "wan_ports": 1
}

Example 2:

Input:
The GS1024E has twenty-four Gigabit Ethernet ports.

Output:
{
  "model": "GS1024E",
  "lan_ports": 24,
  "wan_ports": null
}

Now process:

Input:
The WR3000 is a Wi-Fi 6 router with four Gigabit LAN ports
and one Gigabit WAN port.
```

The examples demonstrate both router and switch product descriptions.

The second example also shows how an unavailable field should be represented.

## 6. Designing Effective Few-Shot Examples

The quality of examples is often more important than the number of examples.

### 6.1 Use Representative Examples

Examples should reflect the kinds of inputs expected in production.

For a technical support classifier, include requests about:

- Installation.
- Connectivity.
- Wireless configuration.
- Firmware.
- Hardware.

Avoid using only simple examples if production inputs are more complicated.

### 6.2 Include Edge Cases

Edge cases reveal how the model should handle unusual inputs.

Examples:

```text
Input:
My router works, but the Internet is very slow.

Output:
Connectivity
```

```text
Input:
How do I change the router's administrator password?

Output:
Administration
```

If the classification system does not include an appropriate category, define an explicit fallback such as `Other` or `Needs Review`.

### 6.3 Keep Examples Consistent

Examples should use the same output format and category definitions.

Inconsistent examples can confuse the model.

For example, do not return a category name in one example and a paragraph explanation in another unless both formats are intentionally allowed.

### 6.4 Avoid Contradictory Examples

Check that examples do not assign different labels to nearly identical inputs without explaining the distinction.

If two categories overlap, define their boundaries explicitly.

### 6.5 Use Diverse Wording

The model should learn the intended task rather than memorize a particular phrase.

For example, connectivity problems may be described as:

- The Internet is not working.
- The WAN connection is unavailable.
- The router cannot access the Internet.
- The Internet LED is off.

Examples should cover realistic wording variations.

## 7. Example Selection Strategies

### 7.1 Random Example Selection

Select a fixed set of examples from a prepared dataset.

Advantages:

- Simple.
- Easy to implement.
- Reproducible if the selection is fixed.

Limitation:

- The examples may not be relevant to the current input.

### 7.2 Similarity-Based Example Selection

Select examples that are semantically similar to the current request.

For example:

1. Convert the new request into an embedding.
2. Search an example dataset.
3. Retrieve the most similar examples.
4. Insert them into the prompt.

```mermaid
flowchart TD
    A["New User Input"] --> B["Embedding Model"]
    B --> C["Example Vector Search"]
    D["Example Dataset"] --> C
    C --> E["Top Relevant Examples"]
    E --> F["Prompt Assembly"]
    A --> F
    F --> G["LLM"]
    G --> H["Output"]
```

This approach is useful when an application has a large example collection.

However, similarity alone does not guarantee that the selected examples are correct or representative.

### 7.3 Example Diversity

Instead of selecting only the most similar examples, an application may select examples that cover different categories or input patterns.

This can help demonstrate decision boundaries.

## 8. Common Few-Shot Prompting Problems

### 8.1 Poor Example Quality

Incorrect examples may cause incorrect behavior.

Use reviewed and labeled examples.

### 8.2 Too Many Examples

Large example sets increase prompt length and may reduce the space available for user input and output.

Use only examples that contribute meaningful guidance.

### 8.3 Example Overfitting

The model may imitate example wording too closely rather than generalize the intended rule.

Use varied examples and test with unseen inputs.

### 8.4 Position Effects

The order of examples can influence model behavior.

For important applications, test different example orders instead of assuming that one order is optimal.

### 8.5 Label Imbalance

If most examples belong to one category, the model may overuse that category.

Use examples that cover the expected distribution and important minority categories.

## 9. Evaluating Prompting Strategies

A useful comparison should use the same test dataset.

For example:

| Test Case | Expected Label | Zero-Shot | Few-Shot |
|---|---|---|---|
| Cannot access Internet | Connectivity | Connectivity | Connectivity |
| Change Wi-Fi password | Wireless Configuration | Wireless Configuration | Wireless Configuration |
| Router does not power on | Hardware | Hardware | Hardware |
| Update firmware | Firmware | Firmware | Firmware |
| WAN cable not detected | Connectivity | Hardware | Connectivity |

The values are illustrative.

### 9.1 Accuracy

For classification tasks:

$$
Accuracy = \frac{CorrectPredictions}{TotalPredictions}
$$

A few-shot prompt should be retained only if it improves the relevant evaluation results enough to justify its additional complexity and token usage.

### 9.2 Other Evaluation Metrics

For more complex classification tasks, consider:

- Precision.
- Recall.
- F1 score.
- Confusion matrix.
- Performance by category.

For generation tasks, use task-specific quality criteria such as factual correctness, completeness, and format compliance.

## 10. Practical Exercise

### Exercise 1: Compare Three Prompting Methods

Create a classification task with five categories.

Test:

1. Zero-shot prompting.
2. One-shot prompting.
3. Few-shot prompting with five examples.

Use at least twenty test inputs.

Record accuracy and identify the types of errors.

### Exercise 2: Design a Few-Shot Extraction Prompt

Create a prompt that extracts these fields from product descriptions:

- Model name.
- Wi-Fi standard.
- WAN port count.
- LAN port count.
- Security standards.

Include examples covering:

- Complete information.
- Missing information.
- Different sentence structures.

### Exercise 3: Improve Example Selection

Create an example dataset containing at least thirty labeled support requests.

Compare:

- Fixed examples.
- Random examples.
- Similarity-based examples.

Evaluate whether relevant example selection improves performance.

## 11. Key Takeaways

- Zero-shot prompting uses instructions without task-specific examples.
- One-shot prompting provides one example.
- Few-shot prompting provides multiple examples.
- Examples demonstrate desired behavior and output formats.
- Representative and consistent examples are essential.
- Edge cases help define task boundaries.
- More examples do not automatically improve performance.
- Similarity-based example selection can make prompts more relevant.
- Prompting strategies should be compared using the same evaluation dataset.

## 12. Further Reading

1. DAIR.AI — [Few-Shot Prompting](https://www.promptingguide.ai/techniques/fewshot)
2. Brown et al. — [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165)
3. Google — [Prompt Design Strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies)
4. OpenAI — [Prompt Engineering](https://platform.openai.com/docs/guides/prompt-engineering)

---

**Next Lesson:** Chain-of-Thought and Structured Reasoning
