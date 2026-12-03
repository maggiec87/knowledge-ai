---
title: Advanced RAG Architectures
sidebar_position: 9
---

# Advanced RAG Architectures

## 1. Overview

Basic RAG follows a relatively straightforward process:

1. Convert the user's question into an embedding.
2. Retrieve relevant document chunks.
3. Add the retrieved content to the LLM prompt.
4. Generate an answer.

This architecture works well for many question-answering applications.

However, more complex applications may require additional retrieval capabilities.

For example:

- A question may require information from several documents.
- A small chunk may not contain enough surrounding context.
- The initial retrieval may return irrelevant information.
- A question may require multiple search operations.
- Information may be distributed across documents and structured relationships.
- The system may need to decide whether another retrieval attempt is necessary.

Advanced RAG architectures introduce additional components and workflows to address these challenges.

This lesson explores several important patterns and explains when they are useful.

## 2. Learning Objectives

By the end of this lesson, you should be able to:

- Explain why advanced RAG architectures are needed.
- Understand parent-child retrieval.
- Explain multi-query and multi-hop retrieval.
- Understand corrective and self-reflective RAG.
- Describe graph-based RAG.
- Explain agentic RAG.
- Compare common advanced RAG patterns.
- Select an appropriate architecture for a knowledge-intensive application.

## 3. Why Do We Need Advanced RAG?

Basic RAG assumes that a single retrieval operation can find the information needed to answer a question.

This assumption is not always valid.

Consider the following question:

```text
Does the WR3000 support VPN, and how do I configure it?
```

Answering this question may require:

1. Finding the product's VPN capability information.
2. Retrieving the relevant configuration procedure.
3. Checking supported VPN protocols.
4. Combining information from multiple sections.
5. Confirming that all retrieved information belongs to the WR3000.

A single vector search may not retrieve all the required evidence.

Advanced RAG architectures introduce additional retrieval and reasoning steps to handle these situations.

## 4. Parent-Child Retrieval

### 4.1 What Is Parent-Child Retrieval?

Parent-child retrieval organizes documents into hierarchical units.

A parent contains a larger section of information, while its children contain smaller chunks.

Example:

```text
Parent Document:
WR3000 User Guide

    Parent Section:
    Network Configuration

        Child Chunk 1:
        WAN Configuration

        Child Chunk 2:
        LAN Configuration

        Child Chunk 3:
        VLAN Configuration

        Child Chunk 4:
        VPN Configuration
```

The system indexes smaller child chunks for precise retrieval.

When a child is retrieved, the application can also retrieve its parent section to provide additional context.

### 4.2 Architecture

```mermaid
flowchart TD
    A[Original Document] --> B[Create Parent Sections]
    B --> C[Split into Child Chunks]
    C --> D[Embed Child Chunks]
    D --> E[(Vector Index)]

    F[User Query] --> G[Search Child Chunks]
    E --> G
    G --> H[Relevant Child Chunk]
    H --> I[Retrieve Parent Context]
    I --> J[LLM]
    J --> K[Generated Answer]
```

### 4.3 Example

The user asks:

```text
How do I enable AP mode?
```

The retriever finds this child chunk:

```text
Select AP Mode from the Operation Mode menu.
```

However, the child does not include all the steps.

The application retrieves the parent section:

```text
Change the Operation Mode

1. Log in to the web interface.
2. Open System Settings.
3. Select Operation Mode.
4. Choose AP Mode.
5. Save the settings.
```

The LLM receives the larger context and can generate a more complete answer.

### 4.4 Advantages

- Combines precise retrieval with broader context.
- Preserves document hierarchy.
- Reduces the need to embed very large sections as individual records.
- Works well with structured documentation.

### 4.5 Limitations

- Requires parent-child relationship management.
- Parent sections may contain irrelevant information.
- Additional retrieval operations may increase latency.
- Incorrect hierarchy extraction can produce poor context.

### 4.6 When to Use It

Parent-child retrieval is useful for:

- User Guides.
- Technical manuals.
- Long troubleshooting procedures.
- Policy documents.
- Documents with clear heading hierarchies.

## 5. Multi-Query Retrieval

### 5.1 What Is Multi-Query Retrieval?

Multi-query retrieval generates multiple search queries from one user question.

The system retrieves results for each query and combines them.

This approach can improve recall when one question can be expressed in several ways.

### 5.2 Example

Original question:

```text
How do I restore my router to factory settings?
```

Generated search queries:

```text
Query 1:
How do I reset the router?

Query 2:
How can I restore the default configuration?

Query 3:
Where is the Reset button?

Query 4:
What is the factory reset procedure?
```

Each query may retrieve different but related content.

The system combines the results, removes duplicates, and ranks the candidates.

### 5.3 Architecture

```mermaid
flowchart TD
    A[Original Question] --> B[Query Generation]

    B --> C[Query 1]
    B --> D[Query 2]
    B --> E[Query 3]

    C --> F[Retriever]
    D --> F
    E --> F

    F --> G[Combined Results]
    G --> H[Deduplication]
    H --> I[Reranking]
    I --> J[Relevant Context]
```

### 5.4 Advantages

- Improves retrieval coverage.
- Handles alternative terminology.
- Can retrieve information missed by the original wording.

### 5.5 Limitations

- Requires additional model or processing calls.
- Can increase retrieval latency.
- May generate redundant or unrelated queries.
- Requires result deduplication and ranking.

### 5.6 When to Use It

Multi-query retrieval is useful when:

- Users use inconsistent terminology.
- Documentation contains multiple naming conventions.
- A question has several possible interpretations.
- Initial retrieval frequently misses relevant passages.

It is not necessary for every query. Simple questions may be handled more efficiently with one retrieval operation.

## 6. Multi-Hop Retrieval

### 6.1 What Is Multi-Hop Retrieval?

Multi-hop retrieval answers a question by performing multiple retrieval steps.

The first retrieval provides information needed to construct the next query.

This is useful when the required answer depends on several connected pieces of information.

### 6.2 Example

Consider the question:

```text
Which VPN protocols does the WR3000 support,
and where can I configure each protocol?
```

The application may need to perform two retrieval steps.

**Hop 1: Identify supported protocols**

Retrieve the product specifications or VPN overview.

**Hop 2: Retrieve configuration procedures**

Use the identified protocols to search for their configuration instructions.

### 6.3 Architecture

```mermaid
flowchart TD
    A[User Question] --> B[First Retrieval]
    B --> C[Identify Supported Protocols]
    C --> D[Generate Follow-up Queries]
    D --> E[Second Retrieval]
    E --> F[Collect Configuration Instructions]
    F --> G[Combine Evidence]
    G --> H[LLM]
    H --> I[Final Answer]
```

### 6.4 Advantages

- Handles questions requiring multiple pieces of evidence.
- Supports sequential information discovery.
- Can answer more complex questions than a single retrieval step.

### 6.5 Limitations

- More complex execution logic.
- Higher latency.
- Errors in an early retrieval step can affect later steps.
- Requires clear stopping conditions.

### 6.6 When to Use It

Multi-hop retrieval is useful for:

- Cross-document questions.
- Product comparison.
- Technical dependency analysis.
- Questions requiring specifications and procedures.
- Research across related documents.

## 7. Corrective RAG

### 7.1 What Is Corrective RAG?

Corrective RAG introduces an evaluation step after initial retrieval.

Instead of immediately passing retrieved content to the LLM, the system checks whether the retrieved information is sufficiently relevant.

Depending on the result, it may:

- Use the retrieved content.
- Perform another search.
- Rewrite the query.
- Search another knowledge source.
- Report that sufficient information is unavailable.

The key idea is to evaluate retrieval quality before generation.

### 7.2 Basic Architecture

```mermaid
flowchart TD
    A[User Question] --> B[Initial Retrieval]
    B --> C[Evaluate Retrieved Content]

    C -->|Relevant| D[Build Context]
    C -->|Partially Relevant| E[Improve Query]
    C -->|Irrelevant| F[Alternative Search]

    E --> G[Retrieve Again]
    F --> G

    G --> H[Evaluate New Results]
    H --> D
    D --> I[LLM]
    I --> J[Final Answer]
```

### 7.3 Example

User question:

```text
How do I configure VLAN on the WR3000?
```

Initial retrieval returns:

```text
WR1200 VLAN Configuration Guide
```

A retrieval evaluator identifies that the product model does not match.

The system then:

1. Rejects the unsuitable result.
2. Applies a WR3000 metadata filter.
3. Performs another search.
4. Checks whether the new results are relevant.
5. Generates an answer only when sufficient evidence is available.

### 7.4 Advantages

- Reduces the use of irrelevant retrieved content.
- Provides a recovery mechanism for retrieval failures.
- Can improve answer grounding.
- Supports alternative retrieval strategies.

### 7.5 Limitations

- Adds evaluation and retry operations.
- Can increase latency and cost.
- The evaluator may incorrectly accept or reject results.
- Requires retry limits and fallback behavior.

### 7.6 When to Use It

Corrective retrieval is useful when:

- Retrieval quality varies significantly.
- The knowledge base contains many similar products.
- Incorrect answers have a high business impact.
- Multiple knowledge sources are available.

Corrective RAG does not guarantee correct answers. The evaluation step itself must be tested.

## 8. Self-Reflective RAG

### 8.1 What Is Self-Reflective RAG?

Self-reflective RAG introduces evaluation and decision-making into the retrieval and generation process.

The system evaluates questions, retrieved evidence, or generated answers and decides whether additional actions are needed.

Possible decisions include:

- Retrieve more information.
- Rewrite the query.
- Generate an answer.
- Revise an answer.
- Return an uncertainty response.

### 8.2 Example Workflow

```mermaid
flowchart TD
    A[User Question] --> B[Retrieve Documents]
    B --> C[Evaluate Evidence]
    C -->|Insufficient| D[Rewrite Query]
    D --> B
    C -->|Sufficient| E[Generate Answer]
    E --> F[Evaluate Answer]
    F -->|Unsupported| G[Revise or Retrieve More]
    G --> B
    F -->|Acceptable| H[Return Answer]
```

### 8.3 Advantages

- Supports iterative retrieval.
- Can detect incomplete evidence.
- Adds opportunities to identify unsupported answers.
- Useful for complex knowledge tasks.

### 8.4 Limitations

- More execution steps.
- Higher token and inference costs.
- Evaluation decisions may be unreliable.
- Requires limits to prevent repeated retrieval loops.

### 8.5 When to Use It

Self-reflective workflows are useful when answers require careful evidence checking, multiple documents, or more complex reasoning.

For simple FAQ applications, the additional complexity may not be justified.

## 9. Graph-Based RAG

### 9.1 What Is Graph-Based RAG?

Graph-based RAG uses a knowledge graph to represent entities and their relationships.

A knowledge graph contains:

- Entities: people, products, devices, concepts, organizations.
- Relationships: connections between entities.
- Attributes: properties associated with entities.

Example:

```text
WR3000
    |
    | supports
    v
VPN
    |
    | includes
    v
WireGuard
```

A graph can represent relationships that may be difficult to retrieve from isolated text chunks.

### 9.2 What Is a Knowledge Graph?

A knowledge graph commonly represents information as triples:

```text
Subject — Predicate — Object
```

Example:

```text
WR3000 — supports — VPN
WR3000 — has_feature — VLAN
WR3000 — uses_interface — WAN
```

These relationships can be stored in a graph database or another graph representation.

### 9.3 Graph-Based RAG Architecture

```mermaid
flowchart TD
    A[Source Documents] --> B[Entity and Relationship Extraction]
    B --> C[Knowledge Graph]
    A --> D[Text Chunking]
    D --> E[Vector Index]

    F[User Question] --> G[Query Understanding]
    G --> H[Graph Retrieval]
    G --> I[Vector Retrieval]

    C --> H
    E --> I

    H --> J[Combine Evidence]
    I --> J
    J --> K[LLM]
    K --> L[Generated Answer]
```

Graph retrieval and vector retrieval can complement each other.

Vector retrieval finds semantically relevant passages. Graph retrieval follows explicit relationships between entities.

### 9.4 Example

User question:

```text
Which products support VPN, and what configuration guides are available?
```

A graph-based system may:

1. Identify the entity `VPN`.
2. Find products connected to VPN through a `supports` relationship.
3. Identify the corresponding product entities.
4. Retrieve documentation associated with those products.
5. Generate a comparison based on the retrieved evidence.

### 9.5 Graph-Based RAG Approaches

Two common approaches are:

**Knowledge Graph Retrieval**

The system uses a graph database to retrieve entities and their relationships.

**GraphRAG**

GraphRAG is an approach that combines knowledge graph construction and graph-based information retrieval with LLM generation.

One implementation is Microsoft's GraphRAG project, which can build entity and relationship structures from a collection of text documents and support broader corpus-level question answering.

See the official project documentation for its architecture and implementation details.

### 9.6 Advantages

- Represents explicit relationships.
- Supports multi-hop relationship queries.
- Helps connect information across documents.
- Can support entity-centric and corpus-level analysis.

### 9.7 Limitations

- Requires entity and relationship extraction.
- Graph construction can be expensive.
- Extracted relationships may contain errors.
- Graph maintenance becomes important when source documents change.
- More infrastructure is required than basic vector RAG.

### 9.8 When to Use It

Graph-based RAG is useful for:

- Complex enterprise knowledge.
- Product dependency relationships.
- Research across connected entities.
- Organizational knowledge graphs.
- Questions requiring multiple relationship traversals.

## 10. Agentic RAG

### 10.1 What Is Agentic RAG?

Agentic RAG uses an AI agent to control retrieval operations.

Instead of following one fixed retrieval sequence, the agent can decide which tools or knowledge sources to use.

For example, an agent may:

- Search product documentation.
- Search an FAQ database.
- Rewrite a question.
- Retrieve additional evidence.
- Compare results.
- Decide whether enough information has been found.
- Generate a final answer.

The agent uses an execution loop to select and invoke tools based on the current task.

### 10.2 Basic Agentic RAG Architecture

```mermaid
flowchart TD
    A[User Question] --> B[AI Agent]
    B --> C{Choose an Action}

    C -->|Search Product Guide| D[Documentation Retriever]
    C -->|Search FAQ| E[FAQ Retriever]
    C -->|Search Release Notes| F[Release Notes Retriever]

    D --> G[Observe Results]
    E --> G
    F --> G

    G --> H{Enough Evidence?}
    H -->|No| B
    H -->|Yes| I[Generate Final Answer]
    I --> J[Return Answer with Sources]
```

### 10.3 Example

User question:

```text
Does the WR3000 support the latest firmware feature,
and how do I configure it?
```

The agent may decide to:

1. Search the firmware release notes.
2. Identify whether the feature is supported.
3. Search the User Guide for configuration instructions.
4. Compare the document versions.
5. Check whether the instructions apply to the specified model.
6. Generate an answer with citations.

This is more flexible than a fixed single-retrieval workflow.

### 10.4 Agentic RAG vs. Basic RAG

| Dimension | Basic RAG | Agentic RAG |
|---|---|---|
| Retrieval flow | Usually fixed | Dynamically selected |
| Search operations | Usually one main retrieval step | Can perform multiple searches |
| Decision-making | Mostly predefined | Agent selects actions |
| Complexity | Lower | Higher |
| Latency | Usually more predictable | Can vary with execution |
| Best use | Straightforward knowledge questions | Complex multi-step information tasks |

### 10.5 Advantages

- Supports dynamic retrieval strategies.
- Can search multiple knowledge sources.
- Handles complex questions.
- Can perform iterative evidence gathering.

### 10.6 Limitations

- More difficult to test and debug.
- Higher inference and tool-execution costs.
- May repeat searches unnecessarily.
- Requires clear execution limits.
- Agent decisions may be incorrect.

### 10.7 Agentic RAG Safety Considerations

A production agent should have explicit boundaries.

Important controls include:

- Allowed retrieval tools.
- User-level access permissions.
- Maximum search iterations.
- Maximum execution time.
- Token and cost budgets.
- Source validation.
- Logging and traceability.
- Human approval for sensitive actions.

An agent should not be allowed to access arbitrary documents or perform unrestricted operations simply because it can call tools.

## 11. Comparing Advanced RAG Architectures

| Architecture | Main Idea | Best Suited For | Main Trade-off |
|---|---|---|---|
| Parent-Child RAG | Retrieve small chunks with larger context | Structured documents | Hierarchy management |
| Multi-Query RAG | Search using multiple query variations | Terminology differences | More retrieval operations |
| Multi-Hop RAG | Retrieve information in sequential steps | Complex questions | Higher latency |
| Corrective RAG | Evaluate and retry retrieval | Unreliable initial retrieval | Additional evaluation |
| Self-Reflective RAG | Evaluate retrieval and generation iteratively | Evidence-sensitive tasks | More complex control flow |
| Graph-Based RAG | Retrieve entities and relationships | Connected knowledge | Graph construction and maintenance |
| Agentic RAG | Agent dynamically controls retrieval | Multi-source, multi-step tasks | Cost, latency, and control complexity |

These architectures are not mutually exclusive.

A system may combine several patterns.

For example, a technical support assistant may use:

- Parent-child retrieval for long product guides.
- Hybrid search for exact model numbers and natural-language questions.
- Reranking for improved candidate ordering.
- Corrective retrieval when the initial results are insufficient.
- An agent for complex questions requiring several knowledge sources.

## 12. Designing an Advanced RAG Architecture

Before selecting an advanced architecture, identify the actual problem.

| Problem | Potential Solution |
|---|---|
| Retrieved chunk lacks surrounding context | Parent-child retrieval |
| Users use different terminology | Multi-query retrieval |
| Question requires several documents | Multi-hop retrieval |
| Initial results are frequently irrelevant | Corrective RAG |
| Generated answer needs additional evidence checks | Self-reflective workflow |
| Knowledge contains complex relationships | Graph-based RAG |
| Different tools and sources must be selected dynamically | Agentic RAG |

Avoid adding advanced components simply because they are available.

Every additional component introduces complexity and should solve a measurable problem.

## 13. Capstone Architecture: AI Technical Knowledge Assistant

The following architecture combines the concepts introduced throughout Module 4.

It is a proposed learning architecture, not a requirement to implement every component immediately.

### 13.1 Knowledge Sources

```text
Product Knowledge Base
├── User Guides
├── Quick Installation Guides
├── FAQs
├── Troubleshooting Articles
└── Firmware Release Notes
```

### 13.2 Ingestion Pipeline

```mermaid
flowchart TD
    A[Product Documents] --> B[Document Loaders]
    B --> C[Parsing and Structure Extraction]
    C --> D[Document Cleaning]
    D --> E[Structure-Aware Chunking]
    E --> F[Metadata Assignment]
    F --> G[Embedding Generation]
    G --> H[(Vector Database)]
    F --> I[(Keyword Index)]
```

### 13.3 Query Pipeline

```mermaid
flowchart TD
    A[User Question] --> B[Query Understanding]
    B --> C[Identify Product and Intent]
    C --> D[Query Rewriting]
    D --> E[Hybrid Retrieval]
    E --> F[Candidate Chunks]
    F --> G[Reranking]
    G --> H[Context Optimization]
    H --> I[LLM Generation]
    I --> J[Answer and Citations]
    J --> K[Evaluation and Feedback]
```

### 13.4 Advanced Extensions

After the basic system works, additional capabilities can be introduced:

- Parent-child retrieval for long manuals.
- Multi-hop retrieval for cross-document questions.
- Corrective retrieval for weak search results.
- Knowledge graphs for product-feature relationships.
- Agentic retrieval for multi-source research.

### 13.5 Suggested Development Sequence

| Stage | Capability | Main Objective |
|---|---|---|
| 1 | Basic vector RAG | Build an end-to-end working application |
| 2 | Metadata filtering | Improve product-specific retrieval |
| 3 | Hybrid search | Improve exact-term and semantic retrieval |
| 4 | Reranking | Improve relevance of top results |
| 5 | Evaluation | Measure retrieval and answer quality |
| 6 | Parent-child retrieval | Improve context completeness |
| 7 | Corrective retrieval | Handle insufficient or irrelevant results |
| 8 | Agentic RAG | Support complex multi-step questions |

This sequence keeps the architecture manageable while allowing it to evolve based on evaluation results.

## 14. Common Advanced RAG Mistakes

### Mistake 1: Using Advanced RAG Before Basic RAG Works

Adding agents, graphs, and multiple retrieval stages cannot compensate for fundamentally poor document processing.

**Better approach:** Establish a reliable ingestion and retrieval baseline first.

### Mistake 2: Assuming More Retrieval Steps Mean Better Answers

Additional searches may introduce irrelevant content and contradictions.

**Better approach:** Evaluate the value of each additional retrieval step.

### Mistake 3: Allowing Unlimited Agent Iterations

An agent may repeat searches or continue gathering evidence unnecessarily.

**Better approach:** Set iteration, latency, token, and cost limits.

### Mistake 4: Ignoring Source Conflicts

Different document versions may contain conflicting instructions.

**Better approach:** Preserve version metadata and define an explicit source-priority policy.

### Mistake 5: Treating Knowledge Graphs as Automatically Accurate

Entity extraction and relationship generation can introduce errors.

**Better approach:** Validate important relationships and maintain links to authoritative source documents.

### Mistake 6: Overengineering the Architecture

A complex architecture can become difficult to maintain and evaluate.

**Better approach:** Add advanced patterns only when evaluation identifies a specific limitation.

## 15. Key Takeaways

- Advanced RAG addresses limitations of simple one-step retrieval.
- Parent-child retrieval combines precise search with broader context.
- Multi-query retrieval searches using alternative query formulations.
- Multi-hop retrieval gathers information through sequential search steps.
- Corrective RAG evaluates initial retrieval and may perform another search.
- Self-reflective RAG introduces iterative evaluation of evidence and answers.
- Graph-based RAG uses entities and relationships to retrieve connected knowledge.
- Agentic RAG allows an agent to select and execute retrieval operations.
- Advanced patterns can be combined, but each introduces additional complexity.
- A reliable basic RAG system should be established before adding advanced components.

## 16. Practical Exercises

### Exercise 1: Select an Advanced RAG Pattern

For each scenario, select an appropriate architecture and explain why.

1. A user asks a question that requires information from three different manuals.
2. A retrieved chunk contains one configuration step but not the full procedure.
3. A search frequently returns documents for similar but different product models.
4. A user asks a question using terminology different from the documentation.
5. An application needs to explore relationships between products, features, and supported protocols.

### Exercise 2: Design a Multi-Hop Workflow

Design a retrieval workflow for this question:

```text
Which VPN protocols does the WR3000 support,
and where are their configuration instructions?
```

Identify the first retrieval operation, the follow-up query, and the evidence required for the final answer.

### Exercise 3: Design a Corrective Retrieval Workflow

Assume the initial search returns documents for the wrong product.

Define:

- How the system detects the problem.
- Which filters should be applied.
- How many retries are allowed.
- What happens if no suitable document is found.

### Exercise 4: Design an Agentic RAG System

Create an agent architecture that can search:

- User Guides.
- FAQs.
- Firmware Release Notes.

Define the available tools, execution limits, and source validation rules.

### Exercise 5: Plan the Capstone Project

Create a development plan for an AI Technical Knowledge Assistant.

Include:

- Knowledge sources.
- Ingestion pipeline.
- Vector database.
- Retrieval strategy.
- Answer generation.
- Citation handling.
- Evaluation dataset.
- Monitoring requirements.

## 17. Further Reading

- [Microsoft GraphRAG](https://github.com/microsoft/graphrag)
- [Corrective Retrieval-Augmented Generation](https://arxiv.org/abs/2401.15884)
- [Self-RAG: Learning to Retrieve, Generate, and Critique](https://arxiv.org/abs/2310.11511)
- [LangGraph Documentation](https://docs.langchain.com/oss/python/langgraph/overview)
- [LlamaIndex Documentation](https://docs.llamaindex.ai/)
- [LangChain Retrieval Documentation](https://docs.langchain.com/oss/python/langchain/retrieval)

## Module 4 Complete

You have completed the nine lessons in RAG Engineering.

The module has progressed from basic RAG concepts to advanced retrieval architectures.

The next module is:

**Module 5 — AI Agent Engineering**

You will learn how to build AI agents that can use tools, plan tasks, manage memory, execute multi-step workflows, and interact with external systems.

