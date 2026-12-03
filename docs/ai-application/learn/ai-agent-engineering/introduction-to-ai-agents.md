---
title: Introduction to AI Agents
sidebar_position: 2
---

# Introduction to AI Agents

## 1. Overview

Large Language Models have made it possible for software applications to understand natural language, generate content, summarize information, and answer complex questions.

However, generating a response is not the same as completing a task.

Consider the following request:

"Find the installation procedure for a router, check whether the firmware is up to date, and prepare a troubleshooting recommendation."

A basic LLM application may explain how to perform these tasks. An AI agent, when equipped with appropriate tools and permissions, may be able to:

1. Identify the information required.
2. Search product documentation.
3. Retrieve the relevant installation procedure.
4. Check the firmware version through an authorized system.
5. Compare the installed version with available release information.
6. Prepare a recommendation based on the collected evidence.

The key difference is that an agent can coordinate multiple steps and take actions toward a goal.

AI Agent Engineering studies how to design, coordinate, and control these systems.

## 2. What Is an AI Agent?

An AI agent is a software system that uses an AI model to interpret goals, make decisions, interact with an environment, and perform actions to achieve an objective.

An agent typically combines:

- An AI model for language understanding and decision-making.
- Instructions that define its role and objectives.
- Tools that provide access to external systems.
- Memory or context that preserves relevant information.
- An execution mechanism that coordinates actions.
- Control mechanisms that enforce operational boundaries.

An agent may operate independently within a limited scope, but it does not necessarily have unrestricted authority.

### A Basic Agent Model

```mermaid
flowchart TD
    A[Goal or Request] --> B[Agent]
    B --> C[Interpret the Goal]
    C --> D[Select an Action]
    D --> E[Interact with Environment]
    E --> F[Observe the Result]
    F --> G{Goal Achieved?}
    G -- No --> B
    G -- Yes --> H[Return Result]
```

This model illustrates the iterative nature of agent behavior. The agent does not always need to complete a task in a single model response. It can use observations from one action to determine what to do next.

## 3. Key Characteristics of AI Agents

### 3.1 Goal-Oriented Behavior

An agent works toward a defined objective rather than simply generating an isolated response.

For example, a research agent may be asked to prepare a comparison of several products. Its goal is not merely to explain what product comparison means. It must gather information, organize evidence, and produce the requested result.

A well-defined goal should specify:

- The desired outcome.
- Relevant constraints.
- Available resources.
- Expected output.
- Conditions for task completion.

### 3.2 Autonomy

Autonomy refers to an agent's ability to select actions and determine the next step within a defined scope.

Autonomy does not mean unlimited independence.

For example:

- A low-autonomy agent follows a fixed sequence of instructions.
- A bounded agent can choose between several approved tools.
- A more autonomous agent can plan multiple steps and adjust its approach based on results.

The appropriate level depends on the task, risk, and required reliability.

### 3.3 Tool Interaction

Agents can use external tools to obtain information or perform operations.

Common tools include:

- Search engines.
- Document retrieval systems.
- Databases.
- APIs.
- File systems.
- Business applications.
- Communication services.

Without tools, an agent is generally limited to the information available in its model context.

### 3.4 Environmental Awareness

An agent receives observations from its environment.

An environment can be:

- A database.
- A document repository.
- A web application.
- A software development environment.
- A business process.
- A physical system connected through sensors or APIs.

The agent uses observations to understand the current state and decide what to do next.

### 3.5 Iterative Execution

Complex tasks often require multiple actions.

An agent may:

1. Interpret the request.
2. Search for information.
3. Examine the results.
4. Identify missing information.
5. Perform another action.
6. Evaluate whether the objective has been achieved.

This iterative process distinguishes many agent systems from simple request-response applications.

## 4. LLM vs. LLM Application vs. Workflow vs. AI Agent

These terms are related but describe different levels of system design.

| Concept | Main Function | Decision-Making | Typical Behavior |
| --- | --- | --- | --- |
| LLM | Generates and interprets language | Within a model response | Responds to a prompt |
| LLM Application | Integrates an LLM into software | Usually application-defined | Processes user requests |
| Workflow | Executes predefined steps | Mostly predefined | Follows a known sequence |
| AI Agent | Pursues a goal through selected actions | Can dynamically select actions | Adapts based on observations |

### 4.1 LLM

An LLM is a model trained to process and generate language.

It does not automatically have access to databases, files, or external applications. Such capabilities must be provided through an application or tool integration.

### 4.2 LLM Application

An LLM application connects a model to a user interface, backend services, and other software components.

For example, a technical support chatbot may:

- Accept a user question.
- Retrieve relevant product information.
- Send the information to an LLM.
- Display the generated answer.

The application controls the overall process.

### 4.3 Workflow

A workflow is a predefined sequence of operations.

For example:

```mermaid
flowchart TD
    A[Receive Question] --> B[Search Documentation]
    B --> C[Retrieve Top Results]
    C --> D[Generate Answer]
    D --> E[Validate Output]
    E --> F[Return Answer]
```

The workflow follows a known path. Its steps and transitions are generally defined by developers.

A workflow may contain LLM calls, but it does not necessarily make dynamic decisions about what to do next.

### 4.4 AI Agent

An agent can select actions based on the current task and observations.

For example, a technical support agent may decide whether it needs to:

- Search a user guide.
- Search a firmware release note.
- Retrieve a troubleshooting procedure.
- Ask the user for the router model.
- Stop because the available evidence is insufficient.

The decision process is not necessarily a fixed sequence.

### Workflow and Agent Comparison

```mermaid
flowchart TD
    subgraph W[Workflow]
        W1[Input] --> W2[Step 1]
        W2 --> W3[Step 2]
        W3 --> W4[Step 3]
        W4 --> W5[Output]
    end

    subgraph A[Agent]
        A1[Goal] --> A2[Decision]
        A2 --> A3[Select Action]
        A3 --> A4[Observe Result]
        A4 --> A5{Continue?}
        A5 -- Yes --> A2
        A5 -- No --> A6[Output]
    end
```

Neither approach is universally better.

Workflows are often more predictable and easier to test. Agents are useful when tasks involve uncertainty, changing conditions, or multiple possible approaches.

## 5. Types of AI Agents

Agent systems can be classified in several ways. The following categories describe common architectural patterns rather than mutually exclusive product types.

### 5.1 Reactive Agents

Reactive agents respond to current observations and select actions without maintaining a complex long-term plan.

They are suitable for relatively simple tasks with clear decision rules.

Example:

A customer support agent classifies a request and selects an appropriate response category.

### 5.2 Goal-Based Agents

Goal-based agents evaluate possible actions according to a target state.

Example:

A scheduling agent selects available time slots to satisfy a meeting request.

### 5.3 Planning Agents

Planning agents break complex goals into smaller steps and organize them into an execution plan.

Example:

A research agent divides a market research task into company identification, data collection, comparison, and report generation.

### 5.4 Tool-Using Agents

Tool-using agents interact with external systems through defined tools.

Example:

A knowledge assistant searches documentation, retrieves database records, and checks product information.

### 5.5 Multi-Agent Systems

A multi-agent system contains multiple agents that collaborate or coordinate to complete a larger task.

Example:

A research system may contain separate agents for information retrieval, analysis, fact checking, and report preparation.

## 6. Agentic RAG

Traditional RAG generally follows a retrieval pipeline:

1. Receive a query.
2. Retrieve relevant documents.
3. Generate an answer using the retrieved context.

Agentic RAG introduces agent-driven decisions into the retrieval process.

An agent may decide:

- Whether retrieval is necessary.
- Which knowledge source to search.
- Whether to rewrite the query.
- Whether multiple searches are required.
- Whether the retrieved evidence is sufficient.
- Whether another retrieval step is needed.

```mermaid
flowchart TD
    A[User Question] --> B[Agent]
    B --> C{Need External Knowledge?}
    C -- No --> H[Generate Response]
    C -- Yes --> D[Choose Knowledge Source]
    D --> E[Retrieve Documents]
    E --> F[Evaluate Evidence]
    F --> G{Sufficient?}
    G -- No --> B
    G -- Yes --> H
```

Agentic RAG is useful when a question requires multiple information sources, query refinement, or adaptive retrieval.

However, adding an agent also introduces additional latency, cost, and opportunities for incorrect decisions. A simple retrieval pipeline may be preferable for straightforward questions.

## 7. Common Application Scenarios

### Research and Analysis

Agents can gather information from multiple sources, compare findings, and prepare structured reports.

### Customer Support

Agents can retrieve product information, identify troubleshooting steps, and interact with authorized support systems.

### Software Development

Agents can inspect code, identify issues, propose changes, run approved tests, and summarize results.

### Business Process Automation

Agents can coordinate tasks across business applications, such as preparing records, validating information, and initiating approval workflows.

### Personal Productivity

Agents can help organize information, prepare schedules, summarize documents, and manage approved tasks.

### Knowledge Management

Agents can search enterprise knowledge bases, connect information across documents, and answer questions with supporting evidence.

## 8. When Should You Use an Agent?

An agent is useful when a task has one or more of the following characteristics:

- Multiple possible execution paths.
- Uncertain or changing conditions.
- A need to select between different tools.
- Multiple dependent subtasks.
- A need to evaluate intermediate results.
- A requirement to adapt the execution strategy.

A fixed workflow may be more appropriate when:

- The process is stable and predictable.
- Every step is known in advance.
- Strict repeatability is required.
- The cost of an incorrect action is high.
- Dynamic decision-making adds little value.

A useful engineering principle is to use the simplest architecture that reliably satisfies the task.

## 9. Key Design Considerations

Before designing an agent, define:

**Objective:** What should the agent accomplish?

**Scope:** What tasks are within its responsibility?

**Capabilities:** Which tools and information sources are available?

**Autonomy:** Which decisions can it make independently?

**Constraints:** Which actions are prohibited or require approval?

**Completion:** How does the system determine that the task is finished?

**Observability:** How can developers inspect the agent's decisions and actions?

## 10. Key Takeaways

- An AI agent is a goal-oriented system that combines an AI model with tools, context, and execution mechanisms.
- Agents can select actions and adapt their behavior based on observations.
- An LLM, an LLM application, a workflow, and an agent are different levels of system design.
- Workflows follow predefined paths, while agents can dynamically select actions.
- Agentic RAG introduces decision-making into the retrieval process.
- Greater autonomy is not automatically better.
- The architecture should match the complexity and risk of the task.

## Further Reading

- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
- [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)
- [LangGraph Overview](https://docs.langchain.com/oss/python/langgraph/overview)
- [Microsoft AutoGen](https://microsoft.github.io/autogen/)

## Next Lesson

[Agent Architecture and Components](./agent-architecture-and-components.md)
