---
title: Fundamentals of Knowledge Modeling
sidebar_position: 1
description: Learn how to represent domain concepts and their relationships in a structured model.
---

# Fundamentals of Knowledge Modeling

## Overview

Knowledge modeling is the process of representing the important concepts in a domain, their properties, and the relationships among them. A knowledge model makes domain meaning explicit so that people and systems can interpret information consistently.

A model is not merely a diagram. It is a structured description of what concepts exist, how they differ, what facts can be stated about them, and which rules or constraints apply.

Knowledge models support information integration, business analysis, search, workflow automation, data exchange, and AI applications. They are especially valuable when different systems use different names for the same concept or the same name for different concepts.

## Learning Objectives

By the end of this lesson, you should be able to:

1. Explain what a knowledge model represents.
2. Distinguish concepts, entities, attributes, relationships, and constraints.
3. Compare conceptual, logical, and implementation models.
4. Build a small domain model.
5. Recognize common modeling errors.

## Prerequisites

Complete Module 1 and the lessons on information organization and enterprise knowledge architecture.

## Core Concepts

### 1. Concepts and entities

A **concept** is an idea or category used to describe a domain. An **entity** is an identifiable instance of something in that domain.

For example, “Network Device” is a concept. A specific device with serial number `SN-10025` is an entity.

The distinction depends on modeling purpose. A model may treat “Customer” as a class and an individual customer as an instance.

### 2. Attributes

Attributes describe properties of concepts or entities. A device may have a model name, serial number, firmware version, and status.

Attributes should have clear definitions and, where appropriate, data types, units, allowed values, and validation rules.

### 3. Relationships

Relationships describe how concepts connect. Examples include:

- A product model **has** a firmware version.
- A customer **owns** an account.
- A procedure **applies to** a product.
- A component **is part of** a device.

Relationships need clear names and direction. “Related to” is often too vague for a useful model.

### 4. Constraints and rules

Constraints define what is valid. For example:

- A serial number must identify one device.
- A firmware release must have a version identifier.
- A troubleshooting procedure must have at least one applicable symptom.
- A configuration value must fall within a defined range.

Rules make a model operational rather than merely descriptive.

### 5. Levels of abstraction

- **Conceptual model:** describes major domain concepts and relationships in language understandable to business stakeholders.
- **Logical model:** defines attributes, cardinalities, identifiers, and constraints in more detail.
- **Physical or implementation model:** maps the logical model to a specific database, schema, API, or technology.

These levels should remain aligned, but they serve different audiences and decisions.

## How It Works

A practical modeling workflow:

1. Define the domain and intended use.
2. Identify representative questions the model must answer.
3. Collect terms and definitions from domain experts and existing systems.
4. Identify concepts and distinguish them from instances.
5. Define attributes, identifiers, and relationships.
6. Specify cardinalities and constraints.
7. Validate the model against real examples and edge cases.
8. Document ownership, assumptions, and change rules.

A useful modeling technique is to start with competency questions: write down the questions the model must be able to answer. These questions keep the model focused on actual use.

## Architecture Diagram

```mermaid
classDiagram
    class ProductModel {
      modelId
      modelName
      productFamily
    }
    class Device {
      serialNumber
      firmwareVersion
      status
    }
    class FirmwareRelease {
      version
      releaseDate
    }
    class SupportArticle {
      articleId
      title
      status
    }
    ProductModel "1" --> "0..*" Device : identifies model
    Device "0..*" --> "1" FirmwareRelease : runs
    SupportArticle "0..*" --> "0..*" ProductModel : applies to
```

## Practical Example: Modeling a Product Support Domain

Suppose a support team needs to answer:

- Which devices use a particular firmware release?
- Which support articles apply to a product model?
- Which known issues affect a given release?

A small conceptual model may include `ProductModel`, `Device`, `FirmwareRelease`, `KnownIssue`, and `SupportArticle`.

The model should define whether an article applies to a product model, a firmware release, or both. It should also distinguish a planned release from a released version. Those distinctions prevent misleading search results and incorrect automated answers.

## Common Challenges

- **Modeling database tables instead of domain meaning:** the result reflects current software rather than the business concepts.
- **Ambiguous relationships:** relationship names do not explain the meaning of a connection.
- **Missing identifiers:** records cannot be reliably linked across systems.
- **Over-modeling:** details are added without supporting a defined question or use case.
- **Under-modeling:** important distinctions, constraints, and lifecycle states are omitted.
- **No validation:** the model works for ideal examples but fails on real cases.

## Key Takeaways

- A knowledge model makes domain meaning explicit.
- Concepts, entities, attributes, relationships, and constraints are its basic building blocks.
- Conceptual, logical, and implementation models serve different purposes.
- Competency questions help define the required scope.
- Validate models against real data, edge cases, and stakeholder language.

## Further Reading

- Object Management Group — UML: https://www.omg.org/spec/UML/
- W3C RDF 1.1 Concepts: https://www.w3.org/TR/rdf11-concepts/
- ISO/IEC 11179 — Metadata registries.


