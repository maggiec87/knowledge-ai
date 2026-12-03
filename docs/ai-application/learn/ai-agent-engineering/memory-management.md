---
title: Memory Management
sidebar_position: 6
---

# Memory Management

## 1. Overview

An LLM processes information within a context window. However, an AI agent may need to handle tasks that involve multiple interactions, long execution sequences, or information collected across different sessions.

Memory management provides mechanisms for preserving and retrieving relevant information.

For example, consider a technical support agent helping a user troubleshoot a router.

During the interaction, the agent may need to remember:

- The router model.
- The firmware version.
- The symptoms reported by the user.
- The troubleshooting steps already attempted.
- The results of previous diagnostic actions.
- The unresolved issues.

Without appropriate memory, the agent may repeatedly ask the same questions or recommend steps that have already been completed.

Memory management helps maintain continuity and avoid unnecessary repetition.

## 2. What Is Memory in an AI Agent?

Memory is a mechanism that allows an agent system to retain information and make it available for future processing.

It may preserve:

- Current task information.
- Conversation history.
- User preferences.
- Previous interactions.
- Retrieved knowledge.
- Task execution results.
- Important events and decisions.

Memory is not necessarily stored inside the LLM itself.

In most application architectures, memory is managed by external components such as databases, conversation stores, vector databases, or structured state systems.

The application retrieves relevant information and includes it in the model's context when needed.

## 3. Memory Architecture

A typical agent memory architecture separates information according to its purpose and lifetime.

```mermaid
flowchart TD
    A[User Interaction] --> B[Memory Manager]

    B --> C[Working Memory]
    B --> D[Short-Term Memory]
    B --> E[Long-Term Memory]

    C --> F[Current Task State]
    D --> G[Recent Conversation]
    E --> H[Persistent Information]

    H --> I[Semantic Memory]
    H --> J[Episodic Memory]

    F --> K[Context Construction]
    G --> K
    I --> K
    J --> K

    K --> L[LLM]
    L --> M[Agent Decision]
```

The memory manager determines what information should be retained, where it should be stored, and what information should be retrieved for a particular task.

## 4. Types of Agent Memory

Memory can be classified according to its purpose, scope, and duration.

These categories are conceptual and may overlap in real implementations.

### 4.1 Working Memory

Working memory contains information currently needed to perform a task.

It may include:

- The current objective.
- The active execution step.
- Intermediate results.
- Pending actions.
- Relevant constraints.
- Temporary observations.

Example:

A research agent is comparing three router models. Its working memory may contain the current model being analyzed, the attributes already collected, and the remaining comparison tasks.

Working memory is closely related to execution state.

It is generally temporary and may be discarded after the task is completed.

### 4.2 Short-Term Memory

Short-term memory preserves recent information within an active interaction or session.

It commonly includes conversation history and recent task context.

Example:

A user says:

"My router is a WR5000."

Later, the user asks:

"Where can I find the WAN settings?"

The agent can use the recent conversation context to understand which product the user means.

Short-term memory reduces the need for users to repeat information during an ongoing interaction.

### 4.3 Long-Term Memory

Long-term memory stores information that may remain useful across multiple sessions.

Examples include:

- User preferences.
- Frequently used product information.
- Persistent project context.
- Important interaction history.
- Previously established facts.

Long-term memory should be selective.

Storing every conversation indefinitely can create unnecessary storage costs, privacy risks, and retrieval noise.

A good memory system preserves information that is likely to be useful in future interactions.

### 4.4 Episodic Memory

Episodic memory stores records of specific events or experiences.

Examples:

- A previous troubleshooting session.
- A completed research task.
- A past system failure.
- A user-approved configuration change.
- A sequence of actions and their outcomes.

Episodic memory helps an agent use information about what happened previously.

For example, a support agent may retrieve a previous troubleshooting record to determine which diagnostic steps have already been attempted.

### 4.5 Semantic Memory

Semantic memory stores generalized facts, concepts, and relationships.

Examples:

- Product specifications.
- Technical definitions.
- Organizational knowledge.
- User preferences represented as structured facts.
- Relationships between product models and compatible accessories.

Unlike episodic memory, semantic memory focuses on what is known rather than the specific event through which it was learned.

### Memory Type Comparison

| Memory Type | Main Purpose | Typical Lifetime | Example |
| --- | --- | --- | --- |
| Working | Support current execution | Current task | Pending task steps |
| Short-Term | Preserve recent context | Current session | Recent conversation |
| Long-Term | Retain persistent information | Multiple sessions | User preferences |
| Episodic | Record specific events | Persistent or historical | Previous support case |
| Semantic | Store generalized knowledge | Persistent | Product specifications |

## 5. Conversation History and Context Management

Conversation history is one of the most common forms of short-term memory.

A simple conversational system may include previous messages in every model request.

However, long conversations create a context management problem.

As the conversation grows:

- The amount of input increases.
- More tokens are consumed.
- Irrelevant information may distract the model.
- Important details may be pushed out of the available context.
- Processing cost and latency may increase.

Therefore, an agent should not necessarily include the entire conversation history in every request.

### Context Construction

Context construction determines which information should be included in the model's current input.

```mermaid
flowchart TD
    A[Current User Request] --> D[Context Manager]
    B[Recent Conversation] --> D
    C[Retrieved Long-Term Memory] --> D
    E[Current Task State] --> D
    F[Relevant Documents] --> D

    D --> G[Select and Organize Context]
    G --> H[LLM Input]
    H --> I[Agent Decision]
```

The context manager may:

- Retain recent messages.
- Summarize older conversation history.
- Retrieve relevant long-term memories.
- Remove irrelevant information.
- Prioritize task-critical details.
- Apply token limits.

The goal is to provide sufficient information without overwhelming the model.

## 6. Memory Storage and Retrieval

Memory systems commonly use several storage approaches.

### 6.1 Structured Storage

Structured databases store information in predefined fields and relationships.

Examples:

- User ID.
- Product model.
- Firmware version.
- Support case status.
- Task completion state.

Advantages:

- Predictable queries.
- Clear data structures.
- Strong consistency options.
- Suitable for exact information retrieval.

Limitations:

- Requires a predefined schema.
- Less flexible for unstructured information.
- May require additional design for semantic retrieval.

### 6.2 Document Storage

Documents or records can store conversation summaries, task histories, and other textual information.

Advantages:

- Suitable for detailed records.
- Easy to preserve original information.
- Supports historical review.

Limitations:

- Searching may require indexing.
- Large documents may contain irrelevant information.
- Information may need to be extracted before structured comparison.

### 6.3 Vector Storage

Vector databases store numerical representations of information, commonly called embeddings.

They support similarity-based retrieval.

An agent may use vector search to find memories related to a new request, even when the wording is different.

For example, a memory about "difficulty connecting a router to the internet" may be relevant to a later question about "WAN connection failure."

Vector retrieval is useful for semantic similarity, but similarity does not guarantee factual relevance.

### 6.4 Hybrid Memory Retrieval

A memory system may combine:

- Exact database queries.
- Keyword search.
- Vector similarity search.
- Metadata filtering.
- Time-based filtering.
- Relevance ranking.

The retrieval strategy should match the type of information being requested.

## 7. Memory Lifecycle

Memory management involves more than storing information.

A complete lifecycle may include:

```mermaid
flowchart TD
    A[New Information] --> B[Evaluate Information]
    B --> C{Worth Retaining?}
    C -- No --> D[Discard]
    C -- Yes --> E[Classify Memory]
    E --> F[Store Memory]
    F --> G[Retrieve When Relevant]
    G --> H[Use in Agent Context]
    H --> I[Review and Update]
    I --> J{Still Useful?}
    J -- Yes --> F
    J -- No --> K[Archive or Delete]
```

### Information Selection

Not every interaction should become persistent memory.

A system should consider:

- Future usefulness.
- Reliability.
- Sensitivity.
- Relevance.
- Storage requirements.
- User expectations.

### Memory Updating

Stored information may become outdated.

For example, a user's router model or firmware version may change.

The system should have rules for updating conflicting information rather than blindly retaining every new statement.

### Memory Expiration

Some information is useful only for a limited period.

Temporary execution state, one-time preferences, and time-sensitive information may require expiration policies.

### Memory Deletion

Users and administrators may need mechanisms to remove stored information.

Memory deletion should consider copies, derived summaries, indexes, and backups according to the application's retention policy.

## 8. Memory and RAG: What's the Difference?

Memory and Retrieval-Augmented Generation are related, but they serve different purposes.

| Dimension | Agent Memory | RAG |
| --- | --- | --- |
| Primary Purpose | Preserve useful information about interactions, tasks, or users | Retrieve external knowledge relevant to a query |
| Typical Content | Conversation context, task state, preferences, events | Documents, manuals, articles, knowledge bases |
| Time Scope | May persist across sessions | Usually based on indexed knowledge sources |
| Retrieval | Memory lookup and relevance selection | Document retrieval and ranking |
| Main Benefit | Continuity and personalization | Evidence-based knowledge access |

The two mechanisms can be combined.

For example, a technical knowledge assistant may use:

- RAG to retrieve product documentation.
- Short-term memory to retain the current troubleshooting conversation.
- Episodic memory to retrieve previous support sessions.
- Structured memory to preserve the current task state.

## 9. Memory Design Challenges

### Memory Overload

Storing too much information can make retrieval noisy and increase processing costs.

### Incorrect Memory

An agent may store incorrect information and use it in future interactions.

Memory should preserve source information and confidence where appropriate.

### Outdated Information

Previously correct information may become obsolete.

Time-sensitive data should include timestamps or validity information.

### Retrieval Failure

Relevant memories may not be retrieved because of poor indexing, ambiguous queries, or unsuitable retrieval strategies.

### Context Conflicts

Current user information may conflict with older memory.

The system needs explicit rules for prioritizing newer, authoritative, or user-confirmed information.

### Privacy Risks

Persistent memory may contain sensitive personal or business information.

Memory systems should apply data minimization, access control, retention policies, and appropriate user controls.

## 10. Memory Design Principles

- Store information according to its purpose.
- Separate temporary task state from persistent memory.
- Preserve important source and timestamp information.
- Retrieve only information relevant to the current task.
- Use structured storage for exact facts and vector retrieval for semantic similarity.
- Update or expire outdated information.
- Protect sensitive information.
- Provide appropriate mechanisms for reviewing and deleting stored data.

## 11. Key Takeaways

- Memory allows agents to maintain task continuity and reuse relevant information.
- Working memory supports current execution.
- Short-term memory preserves recent interaction context.
- Long-term memory stores information across sessions.
- Episodic memory records specific events.
- Semantic memory stores generalized facts and relationships.
- Context management determines what information enters the model's current context.
- Structured databases, document stores, and vector databases support different retrieval needs.
- Memory and RAG are complementary mechanisms.
- Memory requires careful management of accuracy, relevance, privacy, and retention.

## Further Reading

- [LangGraph: Persistence](https://docs.langchain.com/oss/python/langgraph/persistence)
- [LangGraph: Memory](https://docs.langchain.com/oss/python/langgraph/add-memory)
- [Mem0 Documentation](https://docs.mem0.ai/)
- [Microsoft AutoGen](https://microsoft.github.io/autogen/)

## Next Lesson

[Agent Execution Loops](./agent-execution-loops.md)
