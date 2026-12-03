---
title: Planning and Reasoning
sidebar_position: 5
---

# Planning and Reasoning

## 1. Overview

A simple LLM application can often respond to a user request in a single interaction. However, complex tasks may require several dependent actions.

Consider this request:

"Compare the installation procedures for three router models and identify their key differences."

An agent may need to:

1. Identify the three product models.
2. Locate the correct documentation for each model.
3. Retrieve the installation procedures.
4. Extract relevant steps.
5. Compare the procedures.
6. Identify similarities and differences.
7. Verify that the comparison is supported by evidence.
8. Prepare the final report.

The agent must understand the objective, determine what information is needed, organize the work, and evaluate intermediate results.

This is the role of planning and reasoning in agent systems.

Planning determines how to approach a task. Reasoning supports the interpretation of information and evaluation of possible decisions.

## 2. Planning vs. Reasoning

Planning and reasoning are closely related, but they are not the same.

| Concept | Main Question | Main Function |
| --- | --- | --- |
| Reasoning | What does this information mean? | Interpret information and evaluate alternatives |
| Planning | What should happen next? | Organize actions toward a goal |
| Decision Making | Which option should be selected? | Choose an action based on available information |
| Execution | How is the action performed? | Invoke tools or carry out operations |
| Evaluation | Did the action achieve the intended result? | Assess outcomes and determine next steps |

For example:

- Reasoning: The user is asking about WAN configuration, not wireless configuration.
- Planning: Search the WAN setup section of the correct product guide.
- Decision making: Use the documentation retrieval tool.
- Execution: Perform the search.
- Evaluation: Check whether the retrieved section answers the question.

These activities form a connected process.

## 3. The Planning Process

A general planning process can be divided into several stages.

```mermaid
flowchart TD
    A[User Goal] --> B[Goal Interpretation]
    B --> C[Identify Requirements]
    C --> D[Decompose into Subtasks]
    D --> E[Determine Dependencies]
    E --> F[Select Actions and Tools]
    F --> G[Execute Plan]
    G --> H[Evaluate Results]
    H --> I{Goal Achieved?}
    I -- No --> J[Revise Plan]
    J --> F
    I -- Yes --> K[Complete Task]
```

### 3.1 Goal Interpretation

The agent first determines what the user wants to achieve.

A request may contain:

- An explicit objective.
- Constraints.
- Required information.
- An expected output format.
- Implicit dependencies.

The agent should distinguish the user's actual goal from the literal sequence of words in the request.

For example:

"Prepare a comparison of the available firmware versions for these devices."

The objective is not merely to search for firmware versions. It is to collect comparable information and present it in a useful format.

### 3.2 Requirement Identification

The agent identifies what is needed to complete the task.

For a product comparison, requirements may include:

- Product models.
- Firmware version numbers.
- Release dates.
- Supported features.
- Compatibility information.
- Authoritative information sources.

If essential information is missing, the agent may need to ask the user for clarification.

### 3.3 Task Decomposition

Task decomposition means dividing a complex objective into smaller subtasks.

For example:

```mermaid
flowchart TD
    A[Compare Three Router Models] --> B[Collect Model A Information]
    A --> C[Collect Model B Information]
    A --> D[Collect Model C Information]

    B --> E[Normalize Information]
    C --> E
    D --> E

    E --> F[Compare Features]
    F --> G[Verify Evidence]
    G --> H[Generate Report]
```

Decomposition makes complex tasks easier to organize, execute, and evaluate.

A good subtask should have:

- A clear objective.
- Defined input information.
- An expected output.
- A manageable scope.
- A way to determine whether it is complete.

### 3.4 Dependency Identification

Some tasks can run independently, while others depend on earlier results.

For example:

- Searching three product manuals can happen independently.
- Comparing the manuals requires the retrieved information.
- Verifying the comparison requires the comparison results.
- Preparing the final report depends on successful verification.

Understanding dependencies helps the agent determine execution order.

### 3.5 Action Selection

After identifying subtasks, the agent selects appropriate actions.

Possible actions include:

- Search a document repository.
- Retrieve a database record.
- Ask the user a question.
- Compare structured information.
- Validate an output.
- Generate a report.

Action selection should consider tool availability, permissions, reliability, and cost.

## 4. Planning Strategies

Different tasks require different planning strategies.

### 4.1 Sequential Planning

Sequential planning executes tasks in a predefined order.

```mermaid
flowchart LR
    A[Task A] --> B[Task B]
    B --> C[Task C]
    C --> D[Task D]
```

Suitable for:

- Installation procedures.
- Document processing.
- Structured report generation.
- Tasks with clear dependencies.

Advantages:

- Easy to understand.
- Predictable execution.
- Relatively easy to test.

Limitations:

- Less flexible when unexpected conditions occur.
- May require restarting or revising the sequence when a step fails.

### 4.2 Conditional Planning

Conditional planning selects different actions based on observed conditions.

```mermaid
flowchart TD
    A[Inspect Request] --> B{Product Model Known?}
    B -- Yes --> C[Search Product Documentation]
    B -- No --> D[Ask User for Model]
    D --> C
    C --> E{Evidence Found?}
    E -- Yes --> F[Generate Answer]
    E -- No --> G[Search Alternative Source]
```

Suitable for:

- Troubleshooting.
- Customer support.
- Diagnostic tasks.
- Requests with incomplete information.

### 4.3 Hierarchical Planning

Hierarchical planning organizes tasks at multiple levels.

A high-level objective is divided into major tasks, which are then divided into smaller operations.

For example:

```mermaid
flowchart TD
    A[Prepare Technical Research Report] --> B[Research]
    A --> C[Analysis]
    A --> D[Verification]
    A --> E[Reporting]

    B --> B1[Identify Sources]
    B --> B2[Collect Evidence]

    C --> C1[Compare Findings]
    C --> C2[Identify Patterns]

    D --> D1[Check Accuracy]
    D --> D2[Resolve Conflicts]

    E --> E1[Organize Results]
    E --> E2[Generate Report]
```

This approach is useful for large tasks that require multiple stages of work.

## 5. Common Reasoning and Action Patterns

Several patterns are used to organize agent decision-making.

### 5.1 ReAct: Reasoning and Acting

ReAct combines reasoning-oriented decision-making with external actions and observations.

The general pattern is:

1. Interpret the current situation.
2. Select an action.
3. Execute the action.
4. Observe the result.
5. Determine the next step.

```mermaid
flowchart TD
    A[Input and Context] --> B[Reason About Next Action]
    B --> C[Select Action]
    C --> D[Execute Tool]
    D --> E[Observe Result]
    E --> F{Continue?}
    F -- Yes --> B
    F -- No --> G[Final Response]
```

ReAct is useful when an agent needs to interact with external information sources and adjust its behavior based on the results.

The engineering focus should be on observable actions, tool results, and concise decision summaries. A system does not need to expose private internal reasoning to make its execution understandable.

### 5.2 Plan-and-Execute

In a plan-and-execute pattern, the agent first creates a plan and then performs the planned steps.

The plan may be revised if execution results differ from expectations.

```mermaid
flowchart TD
    A[User Goal] --> B[Create Plan]
    B --> C[Execute Step]
    C --> D[Evaluate Result]
    D --> E{Plan Still Valid?}
    E -- Yes --> F{More Steps?}
    E -- No --> G[Revise Plan]
    G --> C
    F -- Yes --> C
    F -- No --> H[Complete Task]
```

This approach is useful for tasks with multiple known stages.

### 5.3 Reflection and Self-Correction

Reflection involves evaluating an intermediate or final result and identifying whether it meets the task requirements.

For example, after generating a product comparison, an agent may check:

- Are all requested products included?
- Are the compared attributes consistent?
- Are the claims supported by sources?
- Are there missing values?
- Does the output follow the requested format?

The agent may then revise the result.

Reflection should be based on explicit criteria rather than an assumption that asking a model to review its own answer guarantees correctness.

## 6. Task Decomposition and Dependency Management

Poor task decomposition can create several problems:

- Subtasks are too broad.
- Required information is not identified.
- Dependencies are overlooked.
- Tasks are repeated.
- The final result does not satisfy the original objective.

A useful decomposition strategy includes:

### Define the Final Deliverable

Determine what the completed task should produce.

### Identify Required Outputs

List the information or intermediate results needed.

### Establish Dependencies

Determine which subtasks must finish before others can begin.

### Define Completion Criteria

Specify how each subtask will be evaluated.

### Limit Unnecessary Complexity

Do not divide a simple task into too many small steps.

## 7. Dynamic Planning

An agent may need to modify its plan during execution.

This can happen when:

- A required document cannot be found.
- A tool returns incomplete information.
- New information changes the task requirements.
- A dependency becomes unavailable.
- The user provides additional instructions.

Dynamic planning allows an agent to adapt rather than blindly follow an unsuitable original plan.

However, frequent replanning can increase cost and latency. A system should distinguish meaningful new information from minor variations that do not justify changing the plan.

## 8. Planning Under Uncertainty

Agent systems often operate with incomplete or uncertain information.

An agent may not know:

- Which document contains the required information.
- Whether a tool will return useful results.
- Whether an external service is available.
- Whether a user's request is sufficiently specific.

A reliable agent should recognize uncertainty and choose an appropriate response.

Possible strategies include:

- Search another authoritative source.
- Request clarification.
- Report missing information.
- Use a fallback tool.
- Stop when evidence is insufficient.

An agent should not invent missing information simply to complete a plan.

## 9. Common Planning and Reasoning Problems

### Overplanning

The agent creates too many steps for a relatively simple task.

**Impact:** Increased latency, cost, and execution complexity.

### Underplanning

The agent starts executing without identifying important requirements or dependencies.

**Impact:** Missing information, repeated actions, and incomplete results.

### Incorrect Task Decomposition

Subtasks do not cover the original objective.

**Impact:** The final output may be incomplete even when individual subtasks succeed.

### Repeated Reasoning Without Progress

The agent repeatedly evaluates the same situation without taking a useful action.

**Impact:** Unnecessary model calls and possible execution loops.

### Unsupported Conclusions

The agent makes a decision without sufficient evidence.

**Impact:** Incorrect or misleading results.

### Plan Drift

The agent gradually moves away from the original objective.

**Impact:** The system may complete many actions without delivering the requested result.

## 10. Design Principles

- Define the objective before planning.
- Decompose tasks according to meaningful responsibilities.
- Identify dependencies explicitly.
- Select actions based on available capabilities and permissions.
- Evaluate intermediate results.
- Allow replanning when new evidence justifies it.
- Establish stopping conditions.
- Preserve traceability between actions and outcomes.

## 11. Key Takeaways

- Reasoning interprets information, while planning organizes actions toward a goal.
- Task decomposition makes complex objectives manageable.
- Dependencies determine which tasks can run independently.
- Sequential, conditional, and hierarchical planning serve different purposes.
- ReAct combines action selection with observation.
- Plan-and-execute separates planning from execution while allowing revision.
- Reflection supports quality checking and correction.
- Reliable agents must recognize uncertainty and avoid unsupported conclusions.

## Further Reading

- [Yao et al.: ReAct — Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)
- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
- [LangGraph: Workflows and Agents](https://docs.langchain.com/oss/python/langgraph/overview)
- [OpenAI: A Practical Guide to Building Agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)

## Next Lesson

[Memory Management](./memory-management.md)
