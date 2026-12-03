---
title: Knowledge Graph Fundamentals
sidebar_position: 2
description: Understand graph-based knowledge representation and how knowledge graphs connect entities.
---

# Knowledge Graph Fundamentals

## Overview

A knowledge graph represents entities and the relationships between them as a graph. It makes connections explicit and allows systems to navigate, query, and analyze how things are related.

A graph consists of nodes and edges. Nodes represent entities or concepts; edges represent relationships. Both may have properties that add context.

Knowledge graphs are used for entity integration, recommendation, fraud detection, product information, enterprise search, data integration, and AI applications. They are not automatically intelligent: their value depends on meaningful models, reliable data, identifiers, and governance.

## Learning Objectives

By the end of this lesson, you should be able to:

1. Explain nodes, edges, properties, and graph structure.
2. Distinguish property graphs from RDF graphs.
3. Describe common knowledge graph construction steps.
4. Understand graph queries and basic use cases.
5. Identify data quality and governance requirements.

## Prerequisites

Read the lessons on knowledge modeling, ontology, and metadata engineering.

## Core Concepts

### 1. Nodes and edges

A node represents an entity or concept, such as a person, product, organization, document, or event.

An edge represents a relationship, such as:

- `manufacturedBy`
- `worksFor`
- `appliesTo`
- `dependsOn`
- `references`

A relationship should have a precise meaning. A graph full of generic `relatedTo` edges may be connected but not very useful.

### 2. Properties

Nodes and edges can have properties. A product node might have a model identifier and release date. A compatibility edge might have a region, validity period, and evidence source.

Properties provide context without requiring every detail to become a separate node.

### 3. Property graphs and RDF graphs

| Aspect | Property graph | RDF graph |
|---|---|---|
| Basic structure | Nodes and relationships | Subject-predicate-object triples |
| Properties | Commonly attached to nodes and edges | Represented as additional triples |
| Typical ecosystem | Graph databases and traversal query languages | Semantic web standards and SPARQL |
| Common use | Operational graph applications | Interoperable semantic data |

The choice depends on requirements, ecosystem, data exchange, reasoning, and query patterns. Neither approach is universally superior.

### 4. Entity resolution

The same real-world entity may appear in multiple systems with different identifiers or names. Entity resolution determines whether records refer to the same thing.

For example, `Model-A`, `A-Series Router`, and internal product code `PA-100` may refer to one product model—or they may refer to different variants. Matching requires evidence and rules, not just similar text.

### 5. Graph traversal and queries

Graph queries follow relationships to answer questions that are difficult to express through isolated records.

Examples:

- Which support articles apply to a model?
- Which products depend on a component?
- Which customers are connected to a service outage?
- Which documents reference a policy?

## How It Works

A typical knowledge graph pipeline:

1. Define use cases and competency questions.
2. Design the graph schema or ontology.
3. Identify source systems and entity types.
4. Extract records and relationships.
5. Normalize terms and resolve entity identities.
6. Transform data into graph structures.
7. Validate relationships and provenance.
8. Load the graph and expose query services.
9. Monitor quality and refresh data.

```mermaid
flowchart TD
    A[Source systems] --> B[Extract data]
    B --> C[Normalize and map]
    C --> D[Resolve entities]
    D --> E[Create nodes and relationships]
    E --> F[Validate graph]
    F --> G[Knowledge graph]
    G --> H[Queries and applications]
    G --> I[Search and AI retrieval]
```

## Practical Example: Product Support Graph

A support knowledge graph may contain:

- Product model nodes.
- Firmware release nodes.
- Feature nodes.
- Known issue nodes.
- Support article nodes.

Relationships can connect a model to supported firmware, a known issue to affected releases, and an article to the issue it resolves.

A user asking “Why does this model lose connectivity after updating?” can be guided toward known issues and relevant troubleshooting articles linked to the model and release.

A graph is useful here because the answer depends on several relationships, not simply a keyword match.

## Common Challenges

- **Graph without a use case:** a large graph is built without defining the questions it must answer.
- **Poor entity resolution:** duplicate nodes represent the same entity, or different entities are incorrectly merged.
- **Vague relationships:** edges do not carry enough meaning.
- **Missing provenance:** users cannot determine where a fact came from.
- **Stale graph data:** source changes are not reflected in the graph.
- **Assuming graph equals AI:** a graph still requires retrieval, reasoning, application logic, and evaluation.

## Key Takeaways

- Knowledge graphs represent entities and meaningful relationships.
- Graph structure supports connected queries and data integration.
- Property graphs and RDF graphs have different models and ecosystems.
- Entity resolution and provenance are foundational.
- Start with questions and data quality, not graph technology alone.

## Further Reading

- W3C RDF 1.1 Concepts: https://www.w3.org/TR/rdf11-concepts/
- Neo4j Graph Data Science: https://neo4j.com/docs/graph-data-science/current/
- Apache Jena: https://jena.apache.org/


