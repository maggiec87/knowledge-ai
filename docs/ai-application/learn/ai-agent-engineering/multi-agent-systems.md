---
title: Multi-Agent Systems
sidebar_position: 8
---

# Multi-Agent Systems

## 1. Overview

A single AI agent can handle many tasks by combining an LLM, tools, memory, and planning mechanisms.

However, some tasks are complex enough to benefit from multiple specialized agents.

For example, preparing a technical research report may involve:

- Collecting information from different sources.
- Analyzing technical details.
- Comparing findings.
- Verifying factual accuracy.
- Preparing a structured report.

A single agent can perform all these operations, but managing every responsibility within one agent may increase complexity.

A multi-agent system distributes work across multiple agents that collaborate toward a shared objective.

Each agent may have its own role, instructions, tools, memory, and responsibilities.

Multi-Agent Systems Engineering focuses on how these agents communicate, coordinate, share information, and complete tasks collectively.

## 2. What Is a Multi-Agent System?

A multi-agent system (MAS) is a system in which multiple agents interact or collaborate to achieve individual or shared objectives.

In an AI application, agents are commonly specialized by:

- Role.
- Task.
- Knowledge domain.
- Available tools.
- Permissions.
- Decision-making responsibilities.

For example, a technical knowledge research system may contain:

| Agent | Responsibility |
| --- | --- |
| Coordinator Agent | Understand the request and assign tasks |
| Research Agent | Search relevant documentation |
| Analysis Agent | Extract and compare technical information |
| Verification Agent | Check evidence and factual consistency |
| Reporting Agent | Prepare the final report |

Each agent focuses on a defined responsibility rather than handling the entire process independently.

## 3. Single-Agent vs. Multi-Agent Architecture

### Single-Agent Architecture

A single agent manages the overall task.

It may use different tools and perform several operations, but one agent is responsible for the execution process.

```mermaid
flowchart TD
    A[User Request] --> B[Single Agent]
    B --> C[Search Tools]
    B --> D[Analysis Tools]
    B --> E[Verification Tools]
    B --> F[Report Generation]
    C --> B
    D --> B
    E --> B
    F --> G[Final Result]
```

Advantages:

- Simpler architecture.
- Fewer communication dependencies.
- Easier state management.
- Lower coordination overhead.
- Easier to trace the execution process.

Limitations:

- Responsibilities may become difficult to manage as complexity grows.
- The agent may need a large set of instructions and tools.
- Complex tasks may create a long execution sequence.
- Different responsibilities may require different permissions or expertise.

### Multi-Agent Architecture

A multi-agent system distributes responsibilities across multiple agents.

```mermaid
flowchart TD
    A[User Request] --> B[Coordinator Agent]

    B --> C[Research Agent]
    B --> D[Analysis Agent]
    B --> E[Verification Agent]

    C --> F[Shared Results]
    D --> F
    E --> F

    F --> B
    B --> G[Reporting Agent]
    G --> H[Final Result]
```

Advantages:

- Clear separation of responsibilities.
- Specialized tools and instructions.
- Independent task execution where appropriate.
- Potential for parallel processing.
- Easier specialization of individual capabilities.

Limitations:

- More complex coordination.
- Additional model and communication costs.
- Potentially inconsistent outputs.
- More difficult state and error management.
- Increased security and permission complexity.

A multi-agent system is not automatically better than a single-agent system. It is useful when task decomposition and specialization provide measurable benefits.

## 4. Core Components of a Multi-Agent System

### 4.1 Specialized Agents

Each agent is assigned a specific responsibility.

For example:

- A retrieval agent focuses on finding relevant information.
- An analysis agent focuses on interpreting evidence.
- A verification agent checks factual accuracy.
- A reporting agent organizes the final output.

Specialization can improve clarity and make individual responsibilities easier to evaluate.

However, specialization should be meaningful. Creating many agents with nearly identical responsibilities adds unnecessary complexity.

### 4.2 Coordinator or Orchestrator

The coordinator manages the overall collaboration process.

Typical responsibilities include:

- Interpreting the overall objective.
- Selecting appropriate agents.
- Assigning subtasks.
- Managing dependencies.
- Collecting results.
- Resolving incomplete tasks.
- Determining when the overall objective is complete.

The coordinator may be an LLM-based agent or a deterministic workflow controller.

A deterministic coordinator is often preferable when task assignments and execution order are predictable.

### 4.3 Communication Mechanism

Agents need a way to exchange information.

Communication may involve:

- Direct messages.
- Shared task records.
- Structured results.
- Shared state.
- Event-based notifications.
- Message queues.

A communication mechanism should define:

- Sender and recipient.
- Message purpose.
- Input and output structure.
- Relevant task identifier.
- Expected response.
- Failure and timeout behavior.

### 4.4 Shared or Distributed Memory

Agents may use a shared memory system or maintain separate memory.

Shared memory allows agents to access common information.

Distributed memory allows agents to preserve specialized context independently.

The choice depends on the task, consistency requirements, and information boundaries.

### 4.5 Task Management

Multi-agent systems need to track the progress of individual tasks.

A task management mechanism may record:

- Task description.
- Assigned agent.
- Input information.
- Expected result.
- Dependencies.
- Execution status.
- Completion criteria.
- Errors.

Without task management, agents may duplicate work or lose track of dependencies.

## 5. Multi-Agent Collaboration Patterns

Different architectures organize collaboration in different ways.

### 5.1 Sequential Collaboration

Agents execute tasks one after another.

Each agent receives the previous agent's output.

```mermaid
flowchart LR
    A[Research Agent] --> B[Analysis Agent]
    B --> C[Verification Agent]
    C --> D[Reporting Agent]
    D --> E[Final Result]
```

Example:

1. Research Agent collects technical documentation.
2. Analysis Agent extracts important information.
3. Verification Agent checks factual accuracy.
4. Reporting Agent prepares the final document.

Advantages:

- Clear execution order.
- Easy to understand.
- Suitable for dependent tasks.

Limitations:

- Later agents must wait for earlier agents.
- A failure in one stage may delay the entire process.

### 5.2 Parallel Collaboration

Multiple agents work on independent subtasks simultaneously.

```mermaid
flowchart TD
    A[Coordinator] --> B[Research Agent A]
    A --> C[Research Agent B]
    A --> D[Research Agent C]

    B --> E[Result Aggregation]
    C --> E
    D --> E

    E --> F[Analysis Agent]
    F --> G[Final Result]
```

Example:

A product research system may assign separate agents to research three different products.

Advantages:

- Independent tasks can run simultaneously.
- May reduce overall execution time.
- Supports domain specialization.

Limitations:

- Requires result aggregation.
- Results may arrive at different times.
- Conflicting findings need resolution.
- Parallel execution may increase resource consumption.

### 5.3 Hierarchical Collaboration

Agents are organized into levels.

A manager agent assigns tasks to subordinate agents, which may further delegate work.

```mermaid
flowchart TD
    A[Manager Agent] --> B[Documentation Team]
    A --> C[Analysis Team]

    B --> D[Installation Research Agent]
    B --> E[Troubleshooting Research Agent]

    C --> F[Comparison Agent]
    C --> G[Verification Agent]

    D --> H[Manager]
    E --> H
    F --> H
    G --> H

    H --> I[Final Report]
```

Advantages:

- Supports large tasks.
- Provides clear management responsibilities.
- Allows specialization at multiple levels.

Limitations:

- Coordination becomes more complex.
- Errors may propagate across levels.
- Manager agents may become bottlenecks.

### 5.4 Collaborative or Peer-to-Peer Architecture

Agents communicate directly with one another without relying entirely on a central coordinator.

For example, an analysis agent may request additional evidence directly from a research agent.

Advantages:

- Flexible communication.
- Supports distributed collaboration.
- Reduces dependence on one central coordinator.

Limitations:

- Communication patterns may become difficult to manage.
- Conflicting decisions may occur.
- Shared state and task ownership become more complicated.

Peer-to-peer architectures require explicit communication and conflict-resolution rules.

## 6. Agent Communication and Message Passing

Agents need structured communication to collaborate reliably.

A message may contain:

| Field | Purpose |
| --- | --- |
| Sender | Identifies the originating agent |
| Recipient | Identifies the target agent |
| Task ID | Connects the message to a task |
| Message Type | Describes the message purpose |
| Content | Contains the information or result |
| Status | Indicates progress or completion |
| References | Identifies supporting evidence |

For example, a research agent may send the following information to an analysis agent:

- Task: Compare WAN configuration requirements.
- Product: WR5000.
- Result: Relevant documentation sections.
- Evidence: Document identifiers and section references.
- Status: Research completed.

Structured communication reduces ambiguity and makes it easier to validate the results exchanged between agents.

## 7. Task Delegation

Task delegation assigns work to the agent best suited to perform it.

A coordinator should consider:

- Agent capabilities.
- Available tools.
- Knowledge domain.
- Current workload.
- Permissions.
- Task dependencies.
- Expected output.

For example:

A request to compare product installation procedures may be divided into:

1. Retrieve the installation guide for each model.
2. Extract installation steps.
3. Normalize the extracted information.
4. Compare the procedures.
5. Verify the differences.
6. Generate a report.

The coordinator can assign these tasks to specialized agents.

### Delegation Challenges

**Unclear Responsibilities**

Two agents may perform the same task or assume that the other agent is responsible.

**Incomplete Inputs**

An agent may receive insufficient information to complete its task.

**Incompatible Outputs**

Different agents may return results in different formats.

**Dependency Problems**

An agent may begin before required information is available.

**Duplicate Work**

Multiple agents may independently perform the same operation.

Clear task definitions and structured output contracts help address these problems.

## 8. Coordination and Conflict Resolution

Agents may produce inconsistent or conflicting results.

For example:

- One agent identifies a firmware version as compatible.
- Another agent reports that the version is unavailable for the product model.
- A third agent retrieves documentation containing different information.

The system needs a conflict-resolution strategy.

Possible approaches include:

### Source-Based Resolution

Prefer information from authoritative and current sources.

### Rule-Based Resolution

Apply predefined business rules or technical constraints.

### Verification Agent

Assign a specialized agent to investigate conflicting results.

### Human Review

Escalate decisions that cannot be resolved reliably through automated mechanisms.

### Explicit Uncertainty

If the conflict remains unresolved, report the disagreement rather than inventing a definitive answer.

## 9. Shared Memory vs. Separate Memory

Multi-agent systems must decide how information is shared.

### Shared Memory

All agents access a common information store.

Advantages:

- Easier information sharing.
- Less duplication.
- Shared task visibility.

Limitations:

- Possible information conflicts.
- More complicated access control.
- Risk of unintended information exposure.

### Separate Memory

Each agent maintains its own context or memory.

Advantages:

- Clear responsibility boundaries.
- Better information isolation.
- Easier role-specific context management.

Limitations:

- Information may need to be transferred explicitly.
- Agents may have incomplete context.
- Duplicate storage may increase costs.

### Hybrid Memory

A hybrid architecture combines shared task state with agent-specific memory.

For example:

- Shared memory contains the overall objective and task status.
- Research Agent memory contains retrieved document details.
- Verification Agent memory contains evidence-checking results.
- Reporting Agent memory contains the report structure.

This approach balances collaboration and separation of responsibilities.

## 10. When Should You Use Multiple Agents?

Multi-agent architecture may be appropriate when:

- The task contains clearly separable responsibilities.
- Different subtasks require different expertise or tools.
- Independent tasks can run in parallel.
- Specialized evaluation is required.
- The system needs distinct permission boundaries.

A single-agent or workflow architecture may be preferable when:

- The task is relatively simple.
- The execution sequence is predictable.
- Agents would perform overlapping work.
- Communication overhead exceeds the benefits.
- The system requires strict and simple execution control.

The decision should be based on measurable improvements in quality, reliability, maintainability, or execution time.

## 11. Common Multi-Agent Problems

### Coordination Overhead

Agents spend too much time communicating and managing tasks.

### Conflicting Results

Agents produce incompatible conclusions.

### Task Duplication

Multiple agents repeat the same work.

### Communication Failure

Messages are lost, incomplete, delayed, or misunderstood.

### Context Fragmentation

Agents do not have access to the information required for their tasks.

### Cascading Errors

An incorrect result from one agent becomes the input for several other agents.

### Uncontrolled Delegation

Agents create additional subtasks or delegate work without appropriate limits.

### Excessive Cost

Multiple agents may generate more model calls and tool operations than a single-agent system.

## 12. Design Principles

- Use multiple agents only when specialization provides a clear benefit.
- Define each agent's role and responsibility.
- Use structured task and message formats.
- Make dependencies explicit.
- Establish clear ownership of each task.
- Control delegation depth and execution limits.
- Define conflict-resolution procedures.
- Track individual and overall task status.
- Apply appropriate permissions to each agent.
- Evaluate the complete system, not just individual agents.

## 13. Key Takeaways

- A multi-agent system distributes work across multiple collaborating agents.
- Specialized agents can focus on different responsibilities.
- Coordinators manage task assignment and overall execution.
- Sequential, parallel, hierarchical, and peer-to-peer patterns support different collaboration needs.
- Structured communication reduces ambiguity.
- Shared and separate memory have different advantages.
- Coordination, conflict resolution, and error propagation are major design challenges.
- Multi-agent architecture is useful only when its benefits justify the additional complexity.

## Further Reading

- [Microsoft AutoGen](https://microsoft.github.io/autogen/)
- [CrewAI Documentation](https://docs.crewai.com/)
- [LangGraph Multi-Agent Systems](https://docs.langchain.com/oss/python/langgraph/multi-agent)
- [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)

## Next Lesson

[Agent Safety and Control](./agent-safety-and-control.md)
