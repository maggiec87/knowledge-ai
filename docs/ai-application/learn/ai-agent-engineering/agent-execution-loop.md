---
title: Agent Execution Loops
sidebar_position: 7
---

# Agent Execution Loops

## 1. Overview

An AI agent often needs more than one model response or tool call to complete a task.

It may need to:

1. Interpret the user's goal.
2. Select an action.
3. Execute the action.
4. Observe the result.
5. Decide what to do next.
6. Continue until the task is complete or execution must stop.

This iterative process is commonly called an agent execution loop.

The execution loop connects the agent's decision-making capabilities with the external environment.

It also introduces important engineering questions:

- How does the agent know what to do next?
- How does it evaluate an action's result?
- When should it continue?
- When should it stop?
- How should it handle errors?
- How can developers prevent endless or unsafe execution?

## 2. What Is an Agent Execution Loop?

An agent execution loop is a repeated sequence of operations through which an agent observes information, selects an action, executes it, and evaluates the outcome.

A common conceptual model is:

**Observe → Decide → Act → Evaluate**

```mermaid
flowchart TD
    A[Receive Goal] --> B[Observe Current State]
    B --> C[Decide Next Action]
    C --> D[Execute Action]
    D --> E[Collect Result]
    E --> F[Evaluate Result]
    F --> G{Task Complete?}
    G -- No --> B
    G -- Yes --> H[Return Final Result]
```

This model allows the agent to adapt its behavior based on actual execution results.

## 3. The Four Core Stages

### 3.1 Observe

Observation is the process of collecting information about the current state.

An observation may come from:

- The user.
- Conversation history.
- Retrieved documents.
- Tool execution results.
- Database records.
- External APIs.
- Previous actions.

Example:

A technical support agent receives a tool result indicating that the requested product manual was found, but the relevant WAN configuration section is missing.

This observation helps determine the next action.

### 3.2 Decide

The decision stage determines the next appropriate action.

The agent may decide to:

- Search another document.
- Refine the search query.
- Ask the user for missing information.
- Call a different tool.
- Retry a failed operation.
- Produce a final response.
- Stop execution.

Decision-making should consider the original goal, available evidence, execution state, tool permissions, and operational constraints.

### 3.3 Act

The action stage performs the selected operation.

An action may involve:

- Calling a retrieval tool.
- Querying a database.
- Reading a document.
- Sending a request to an API.
- Updating a record.
- Requesting user confirmation.

The application executes the operation through the appropriate tool or service.

### 3.4 Evaluate

Evaluation determines whether the action achieved its intended purpose.

For example:

A document retrieval operation may return several results. The agent or application needs to determine whether the results contain enough relevant evidence to answer the question.

Evaluation may consider:

- Task completion.
- Result quality.
- Evidence sufficiency.
- Tool success or failure.
- Compliance with constraints.
- Whether further action is necessary.

Evaluation should use explicit criteria where possible rather than relying only on the model's subjective assessment.

## 4. A Complete Agent Execution Example

Consider an agent that helps users find troubleshooting instructions for a router.

The user asks:

"My router cannot connect to the internet. How can I troubleshoot it?"

The agent may follow this process:

```mermaid
sequenceDiagram
    participant U as User
    participant A as Agent
    participant R as Retrieval Tool
    participant D as Documentation

    U->>A: Report internet connection problem
    A->>A: Identify missing product information
    A-->>U: Ask for router model
    U->>A: Provide model information

    A->>R: Search troubleshooting instructions
    R->>D: Retrieve product documentation
    D-->>R: Return relevant sections
    R-->>A: Return evidence

    A->>A: Evaluate retrieved information
    A->>R: Search additional WAN information
    R-->>A: Return additional evidence

    A->>A: Check evidence sufficiency
    A-->>U: Provide troubleshooting instructions
```

The agent performs multiple actions because the original request does not contain enough information to answer immediately.

The loop continues until the system has enough information or reaches a condition that requires it to stop.

## 5. Execution State

An agent needs to track its current execution state.

State represents the information required to understand the task's progress.

A typical task state may contain:

| State Field | Purpose | Example |
| --- | --- | --- |
| Task ID | Identify the task | TASK-001 |
| User Goal | Preserve the original objective | Troubleshoot internet connection |
| Current Step | Identify the active operation | Retrieve WAN instructions |
| Completed Steps | Record finished operations | Product model identified |
| Pending Steps | Track remaining work | Verify troubleshooting evidence |
| Tool Results | Preserve execution outputs | Retrieved manual sections |
| Error Status | Track failures | Search service timeout |
| Completion Status | Indicate task outcome | In progress |

State management becomes especially important when tasks involve multiple tools, retries, or long-running operations.

## 6. Execution Loop Patterns

### 6.1 Basic Tool-Calling Loop

The agent selects and invokes tools until it has sufficient information.

```mermaid
flowchart TD
    A[User Request] --> B[LLM Decision]
    B --> C{Tool Required?}
    C -- Yes --> D[Execute Tool]
    D --> E[Return Tool Result]
    E --> B
    C -- No --> F[Generate Final Answer]
```

This is a common pattern for tool-using agents.

### 6.2 Plan-and-Execute Loop

The agent creates a plan before execution and tracks progress against the plan.

```mermaid
flowchart TD
    A[Define Goal] --> B[Create Plan]
    B --> C[Select Next Step]
    C --> D[Execute Step]
    D --> E[Update State]
    E --> F[Evaluate Result]
    F --> G{Plan Complete?}
    G -- No --> C
    G -- Yes --> H[Generate Result]
```

This approach is useful when tasks contain several known subtasks.

### 6.3 Reflection Loop

The agent evaluates its own intermediate or final output against defined requirements.

```mermaid
flowchart TD
    A[Generate Result] --> B[Evaluate Result]
    B --> C{Meets Requirements?}
    C -- Yes --> D[Return Result]
    C -- No --> E[Identify Problems]
    E --> F[Revise Result]
    F --> B
```

Reflection can improve output quality, but repeated self-evaluation does not guarantee correctness.

Where accuracy is important, evaluation should also use external evidence, deterministic validation, or human review.

## 7. Stopping Conditions

An agent must have clear conditions for ending execution.

Without stopping conditions, it may continue making unnecessary tool calls or enter an endless loop.

Common stopping conditions include:

### Goal Achieved

The agent has completed the requested task and met its completion criteria.

### Sufficient Evidence Collected

The system has enough reliable information to produce the requested result.

### Maximum Iterations Reached

The agent has reached a predefined execution limit.

### Time Limit Reached

The task has exceeded its permitted execution time.

### Budget Limit Reached

The task has consumed its allowed model or tool-call budget.

### Unrecoverable Error

A required service is unavailable or an operation cannot be completed safely.

### Human Approval Required

The next action requires explicit approval from an authorized person.

### User Cancellation

The user requests that execution stop.

A robust agent should distinguish between successful completion, partial completion, and failure.

## 8. Error Handling and Recovery

Tool failures and unexpected results are common in agent systems.

A well-designed execution loop should define how each failure is handled.

| Failure Type | Example | Possible Response |
| --- | --- | --- |
| Invalid Input | Missing product model | Request clarification |
| No Results | No matching document found | Try an alternative source |
| Timeout | External API does not respond | Retry within limits |
| Permission Denied | User cannot access a resource | Stop and explain |
| Invalid Tool Result | Unexpected output structure | Reject or validate the result |
| Conflicting Evidence | Two sources disagree | Compare source authority and report uncertainty |
| Repeated Failure | Several retries fail | Stop and escalate |

### Retry Strategy

Retries can help recover from temporary failures.

However, retrying every failure is not appropriate.

A retry policy should consider:

- Whether the failure is temporary.
- Whether the operation is safe to repeat.
- Maximum retry count.
- Delay between attempts.
- Whether the underlying input needs correction.

### Fallback Strategy

If one tool is unavailable, the agent may use an alternative source or operation.

For example, if a primary document search service fails, the system may use a secondary indexed repository.

Fallbacks should preserve information quality and security requirements.

### Human Escalation

Some failures cannot be resolved automatically.

The system may need to transfer the task to a human operator when:

- The action is high risk.
- The available evidence is insufficient.
- The same operation repeatedly fails.
- The user requests human assistance.
- A policy requires approval.

## 9. Execution Limits and Loop Control

Execution limits are essential for reliability and cost management.

Common controls include:

### Maximum Iterations

Restrict the number of agent decision cycles.

### Maximum Tool Calls

Limit how many external operations can be performed.

### Maximum Execution Time

Set an upper bound for task completion.

### Token Budget

Limit the amount of model input and output used during execution.

### Tool-Specific Limits

Restrict repeated calls to expensive or sensitive tools.

### State Validation

Check that each execution step produces a valid state transition.

These controls help prevent endless loops, runaway costs, and repeated operations.

## 10. Observability and Execution Tracing

Developers need to understand what happened during an agent's execution.

An execution trace may record:

- Task creation.
- Model requests.
- Tool selections.
- Tool arguments.
- Tool execution results.
- State transitions.
- Errors.
- Retries.
- Approval events.
- Final outcomes.

A trace helps developers answer questions such as:

- Why did the agent select this tool?
- Which source provided the information?
- Where did execution fail?
- How many tool calls were made?
- Why did the agent stop?
- Did the system exceed its limits?

Observability is especially important because agent behavior is often less predictable than a fixed workflow.

Tracing should avoid unnecessarily recording secrets, credentials, or sensitive personal information.

## 11. Common Execution Loop Problems

### Infinite Loops

The agent repeatedly performs actions without making progress.

### Premature Termination

The agent stops before completing the requested task.

### Unnecessary Tool Calls

The agent performs operations that do not contribute meaningful information.

### Repeated Actions

The agent repeats an operation because it fails to track previous results.

### State Inconsistency

The stored task state does not match the actual execution progress.

### Incorrect Completion Decisions

The agent reports success even though the task requirements have not been satisfied.

### Uncontrolled Retries

The system repeatedly retries operations without considering their safety or cost.

## 12. Design Principles

- Use explicit execution states.
- Define measurable completion criteria.
- Separate action execution from result evaluation.
- Set iteration, time, and tool-call limits.
- Use appropriate retry and fallback policies.
- Track important events through execution traces.
- Require human approval for sensitive operations.
- Distinguish completed, partially completed, and failed tasks.
- Ensure every loop has a meaningful progress or termination condition.

## 13. Key Takeaways

- Agent execution loops coordinate observation, decision-making, action, and evaluation.
- Observations provide information about the current environment.
- Decisions determine the next appropriate operation.
- Actions interact with tools and external systems.
- Evaluation determines whether further work is required.
- Execution state preserves task progress.
- Stopping conditions prevent unnecessary or endless execution.
- Error recovery requires controlled retries and appropriate fallbacks.
- Observability helps developers understand and improve agent behavior.

## Further Reading

- [LangGraph: Persistence and State](https://docs.langchain.com/oss/python/langgraph/persistence)
- [LangGraph Overview](https://docs.langchain.com/oss/python/langgraph/overview)
- [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)
- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)

## Next Lesson

[Multi-Agent Systems](./multi-agent-systems.md)
