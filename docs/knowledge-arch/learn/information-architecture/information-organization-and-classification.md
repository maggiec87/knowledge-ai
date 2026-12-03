---
title: Information Organization and Classification
sidebar_position: 2
description: Understand how to group, classify, and retrieve information consistently.
---

# Information Organization and Classification

## Overview

Information organization is the process of arranging information so that its structure is understandable and useful. Classification assigns information to defined categories according to explicit criteria.

These activities are essential when a knowledge environment contains many documents, records, products, processes, or data assets. Without a consistent approach, similar resources are scattered, categories overlap, and users cannot predict where information belongs.

Classification is not the same as adding arbitrary tags. A useful classification system defines what each category means, how categories relate, when an item qualifies, and how ambiguous cases are handled.

## Learning Objectives

By the end of this lesson, you should be able to:

1. Explain the difference between organization, classification, and tagging.
2. Compare hierarchical, faceted, and metadata-based approaches.
3. Define practical classification criteria.
4. Design a small classification scheme.
5. Identify risks such as overlapping categories and uncontrolled labels.

## Prerequisites

Read the lesson on [Principles of Information Architecture](./principles-of-information-architecture).

## Core Concepts

### 1. Classification

Classification places an item into one or more categories based on shared characteristics. For example, a support article may be classified by product family, user task, and issue type.

A classification scheme should define:

- **Scope:** what kinds of items are included?
- **Classes:** what categories are available?
- **Criteria:** what makes an item belong to a class?
- **Relationships:** are classes broader, narrower, or related?
- **Rules:** can an item belong to multiple classes?
- **Ownership:** who can create or change categories?

### 2. Taxonomy and classification scheme

A taxonomy is an organized set of terms, usually arranged hierarchically. A classification scheme may be broader: it can include a hierarchy, facets, codes, and assignment rules.

Example taxonomy:

```text
Support Content
├── Installation
├── Configuration
│   ├── Connectivity
│   └── Security
└── Troubleshooting
    ├── Performance
    └── Availability
```

The hierarchy provides a predictable browse path. However, a user may also want to find all articles for a specific product version. That is a different dimension and is better represented as a facet or metadata field.

### 3. Faceted classification

Faceted classification describes items through multiple independent dimensions. Instead of forcing every item into one deep hierarchy, users combine facets to narrow results.

Possible facets for a technical knowledge base:

- Product family
- Model
- Software version
- Task
- Audience
- Content type
- Language
- Publication status

An article might be classified as:

| Facet | Value |
|---|---|
| Product family | Wireless router |
| Task | Configure |
| Feature | Guest network |
| Audience | Administrator |
| Content type | Procedure |
| Version | 3.2 |

Facets are particularly useful when users have different ways of describing the same need.

### 4. Tags versus controlled categories

Tags are flexible labels that can support discovery. Uncontrolled tagging, however, often creates variants such as “Wi-Fi,” “WiFi,” and “wireless network.”

A controlled vocabulary defines preferred terms and may record synonyms. For example:

- Preferred term: Wireless network
- Synonyms: Wi-Fi, WLAN
- Related term: Wireless security

The system can accept a synonym in search while consistently displaying the preferred term.

### 5. Classification granularity

Granularity is the level of detail in a classification scheme. Categories that are too broad do not help users distinguish resources. Categories that are too narrow create maintenance overhead and many nearly empty categories.

The right granularity depends on content volume, user tasks, and the decisions users need to make.

## How It Works

A practical classification workflow:

1. Define the purpose and scope of the collection.
2. Inventory representative content.
3. Identify the attributes users use to distinguish items.
4. Choose a hierarchical, faceted, or hybrid model.
5. Define preferred terms, category meanings, and assignment rules.
6. Classify a representative sample.
7. Review ambiguous and uncategorized items.
8. Publish governance rules and maintain the scheme.

### Classification workflow

```mermaid
flowchart TD
    A[Define scope] --> B[Inventory items]
    B --> C[Identify distinguishing attributes]
    C --> D[Design categories and facets]
    D --> E[Write definitions and rules]
    E --> F[Classify sample items]
    F --> G{Consistent results?}
    G -->|No| D
    G -->|Yes| H[Apply at scale]
    H --> I[Review and maintain]
```

## Practical Example: Classifying Product Knowledge

Imagine a company has 600 support articles covering several product families. A single folder hierarchy based on product model would make cross-product topics difficult to find.

A hybrid approach works better:

- Use a shallow hierarchy for major knowledge domains.
- Use facets for model, version, audience, task, and content type.
- Use controlled terms for feature names and common symptoms.
- Preserve ownership and review date as governance metadata.

An article about updating firmware could appear under “Maintenance” while also being discoverable through a specific model, software version, and administrator audience.

## Common Challenges

- **Overlapping categories:** two categories describe the same concept without clear boundaries.
- **Inconsistent assignment:** different contributors classify similar items differently.
- **Excessive depth:** users must navigate many levels to reach useful content.
- **Tag proliferation:** synonyms and spelling variants fragment search results.
- **Category drift:** categories gradually change meaning as new content is added.
- **One structure for every purpose:** a single hierarchy is expected to support browsing, reporting, access control, and search equally well.

## Key Takeaways

- Classification requires explicit criteria, not just labels.
- Hierarchies support browsing; facets support multiple discovery paths.
- Controlled vocabularies reduce terminology variation.
- Granularity should reflect user tasks and collection size.
- Classification schemes need ownership, definitions, and periodic review.

## Further Reading

- ISO 25964 — Thesauri and interoperability with other vocabularies.
- W3C SKOS Reference — https://www.w3.org/TR/skos-reference/
- Information Architecture Institute — https://www.iainstitute.org/


