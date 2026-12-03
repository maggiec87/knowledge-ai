---
title: Taxonomy and Classification Systems
sidebar_position: 2
description: Design controlled hierarchies and classification schemes for consistent discovery.
---

# Taxonomy and Classification Systems

## Overview

A taxonomy is a structured set of terms used to classify and organize concepts. Most taxonomies use broader-to-narrower relationships, creating a hierarchy that supports browsing, navigation, filtering, and consistent tagging.

A classification system is the broader set of categories, rules, and processes used to assign items to groups. Taxonomies are one important form of classification system.

A good taxonomy reflects the domain and the language of its users. It should be understandable, consistently applied, and stable enough to support long-term retrieval.

## Learning Objectives

By the end of this lesson, you should be able to:

1. Define taxonomy and explain its relationship to classification.
2. Identify broader, narrower, and related-term relationships.
3. Design a practical taxonomy hierarchy.
4. Apply principles for term selection and hierarchy depth.
5. Govern taxonomy changes over time.

## Prerequisites

Read [Information Organization and Classification](../information-architecture/information-organization-and-classification) and [Fundamentals of Knowledge Modeling](./fundamentals-of-knowledge-modeling).

## Core Concepts

### 1. Taxonomy structure

A simple taxonomy organizes terms into levels:

```text
Technology
├── Networking
│   ├── Routing
│   ├── Switching
│   └── Wireless
└── Software
    ├── Applications
    └── Operating Systems
```

Each narrower term should be a kind of, or a clearly defined subdivision of, its broader term. If a relationship cannot be explained, the hierarchy may be mixing different classification principles.

### 2. Taxonomy relationships

Common relationships include:

- **Broader term (BT):** a more general concept.
- **Narrower term (NT):** a more specific concept.
- **Related term (RT):** a concept associated with another but not hierarchically subordinate.
- **Preferred label:** the term selected for consistent display.
- **Alternative label:** a synonym or variant that helps users find the preferred concept.

For example, “Wireless LAN” may be the preferred label, while “WLAN” and “Wi-Fi network” may be alternative labels depending on the domain.

### 3. Faceted taxonomies

A single hierarchy can become confusing when it mixes several dimensions. Faceted classification keeps dimensions separate.

For a knowledge article, facets might include:

- Subject: Connectivity
- Task: Configure
- Audience: Administrator
- Product: Model X
- Content type: Procedure

This avoids creating every possible combination as a separate branch.

### 4. Polyhierarchy

Some concepts naturally belong under more than one broader concept. For example, “Network security” may be relevant to both Networking and Cybersecurity.

A taxonomy can allow multiple broader terms, but polyhierarchy should be used deliberately. Excessive multiple placement can make navigation inconsistent and complicate maintenance.

### 5. Taxonomy quality principles

A useful taxonomy should be:

- **Clear:** each term has a definition.
- **Consistent:** sibling terms follow comparable logic.
- **Distinct:** categories have understandable boundaries.
- **Useful:** terms support real user tasks.
- **Maintainable:** the structure can evolve without uncontrolled duplication.

## How It Works

A taxonomy development process:

1. Define the scope and users.
2. Gather terms from content, search logs, support cases, and domain experts.
3. Normalize spelling, synonyms, acronyms, and preferred labels.
4. Group terms by meaning and identify broader/narrower relationships.
5. Write definitions and inclusion or exclusion notes.
6. Test the taxonomy against real content and user tasks.
7. Publish it in a format that supports tools and integrations.
8. Assign an owner and a change-review process.

### Taxonomy lifecycle

```mermaid
flowchart LR
    A[Collect terms] --> B[Normalize vocabulary]
    B --> C[Build hierarchy]
    C --> D[Define terms and rules]
    D --> E[Test with content and users]
    E --> F[Publish]
    F --> G[Monitor usage]
    G --> H[Review changes]
    H --> C
```

## Practical Example: A Support Taxonomy

A support organization wants consistent classification for articles and tickets.

```text
Support Knowledge
├── Account
│   ├── Access
│   └── Profile
├── Connectivity
│   ├── Wired
│   └── Wireless
├── Performance
│   ├── Throughput
│   └── Latency
└── Security
    ├── Authentication
    └── Firewall
```

The organization should define terms precisely. For example, “Connectivity” may cover whether a connection can be established, while “Performance” covers the quality of an established connection. This distinction helps contributors classify cases consistently.

A separate task facet can distinguish “Configure,” “Diagnose,” and “Repair.” This avoids mixing subject categories with user actions.

## Common Challenges

- **Inconsistent hierarchy logic:** categories are grouped by product in one branch and by task in another.
- **Synonym duplication:** equivalent terms become separate categories.
- **Unclear boundaries:** contributors cannot decide where an item belongs.
- **Excessive depth:** users must traverse too many levels.
- **Uncontrolled growth:** new categories are added without review.
- **Taxonomy treated as a one-time project:** terms become outdated as products and business processes change.

## Key Takeaways

- A taxonomy is a controlled structure of concepts and relationships.
- Broader, narrower, related, preferred, and alternative terms serve different purposes.
- Facets help represent independent dimensions without creating huge hierarchies.
- Definitions and assignment rules are essential for consistent classification.
- Taxonomies need ownership, testing, and lifecycle management.

## Further Reading

- W3C SKOS Simple Knowledge Organization System: https://www.w3.org/TR/skos-reference/
- ISO 25964 — Thesauri and interoperability with other vocabularies.
- Getty Vocabularies: https://www.getty.edu/research/tools/vocabularies/


