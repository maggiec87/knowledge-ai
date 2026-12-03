---
sidebar_position: 2
title: 02. Data, Information, Knowledge and Wisdom
---

# Data, Information, Knowledge and Wisdom

## Overview

Organizations work with many forms of content: measurements, transaction
records, reports, procedures, expert judgment, and strategic decisions.
These are often discussed as if they were the same thing. However,
distinguishing **data, information, knowledge, and wisdom** helps us
understand how raw observations become useful context and informed
action.

This lesson introduces the DIKW model, examines different types of
knowledge, and explains why the distinctions matter when designing
enterprise knowledge systems.

## Learning Objectives

After completing this lesson, you should be able to:

-   Explain the differences between data, information, knowledge, and
    wisdom.
-   Describe the DIKW model and its limitations.
-   Distinguish structured, semi-structured, and unstructured data.
-   Explain explicit and tacit knowledge.
-   Distinguish declarative and procedural knowledge.
-   Classify examples from a real business context.

## 1. The Four Concepts

### 1.1 Data

**Data** consists of recorded observations, measurements, symbols, or
values. In isolation, data may have little meaning.

Examples:

-   `37`
-   `2026-11-30`
-   `192.168.1.1`
-   `2.3.1`
-   `WAN disconnected`

A value becomes useful only when we know what it represents, where it
came from, and how it should be interpreted.

### 1.2 Information

**Information** is data organized or interpreted in a context that makes
it meaningful.

For example:

-   Data: `37`
-   Information: `The router temperature is 37°C.`
-   Additional context:
    `The temperature was measured at 10:00 AM while the device was operating under normal load.`

Information answers questions such as what, when, where, and who.

### 1.3 Knowledge

**Knowledge** is the understanding, experience, procedures, and
connected information that enable a person or system to interpret a
situation and act appropriately.

For example:

> A router's operating temperature should be interpreted against its
> specified operating range and environmental conditions. If the
> temperature exceeds the supported range, the operator should
> investigate ventilation, ambient temperature, and device load.

Knowledge connects facts with meaning, conditions, experience, and
possible actions.

### 1.4 Wisdom

**Wisdom** refers to sound judgment about what should be done, taking
broader goals, consequences, values, and trade-offs into account.

For example:

A company may decide to redesign device ventilation rather than simply
instruct customers to move the router. That decision considers product
reliability, customer experience, cost, and long-term strategy.

Wisdom is difficult to automate or measure because it involves judgment
and context beyond factual knowledge.

## 2. The DIKW Model

The DIKW model describes a conceptual progression from Data to
Information to Knowledge to Wisdom.

-   Data provides observations.
-   Information gives observations context.
-   Knowledge explains patterns, relationships, and actions.
-   Wisdom applies judgment to decide what should be done.

The model is often drawn as a pyramid, but it should not be interpreted
as a universal processing pipeline. Real systems may move between levels
in different directions. New knowledge can change how data is collected,
and decisions can generate new data.

### A worked example

Suppose a support team investigates repeated connectivity complaints.

  -----------------------------------------------------------------------
  Level                               Example
  ----------------------------------- -----------------------------------
  Data                                120 support tickets were recorded
                                      this week.

  Information                         85 tickets relate to Wi-Fi
                                      disconnections, mostly on one
                                      product model.

  Knowledge                           The issue is associated with a
                                      particular firmware release and a
                                      specific configuration.

  Wisdom                              The organization prioritizes a
                                      firmware correction, updates the
                                      support guidance, and monitors the
                                      result.
  -----------------------------------------------------------------------

The example shows that useful understanding requires more than counting
records. Data must be contextualized, connected, and interpreted.

## 3. Knowledge Is More Than Stored Information

A document may contain information, but the existence of a document does
not guarantee that an organization has usable knowledge.

Consider an installation guide. It may contain a sequence of steps,
warnings, diagrams, and configuration values. To use it reliably, a
reader also needs to know:

-   Which product models the guide applies to.
-   Which hardware or firmware versions are supported.
-   Whether the guide is current.
-   Whether a step is optional or mandatory.
-   What to do if the expected result does not occur.

This context may be distributed across metadata, related documents,
product records, and expert experience.

A knowledge architecture makes these connections explicit.

## 4. Types of Data by Structure

The structure of a resource affects how it can be stored, processed,
searched, and interpreted.

### 4.1 Structured Data

Structured data follows a defined schema, often with fields, types, and
constraints.

Examples:

-   Relational database tables
-   Product catalogs
-   Inventory records
-   Customer records

Example:

  Model     Category   Wi-Fi standard   Firmware
  --------- ---------- ---------------- ----------
  WR3000    Router     Wi-Fi 6          2.3.1
  GS1024E   Switch     N/A              1.0.8

Structured data is generally easier to validate and query when the
schema is well designed.

### 4.2 Semi-structured Data

Semi-structured data does not necessarily follow a fixed table schema,
but it contains markers, keys, tags, or other organizational elements.

Examples:

-   JSON
-   XML
-   YAML
-   HTML
-   Email headers

Example:

``` json
{
  "model": "WR3000",
  "category": "router",
  "features": ["Wi-Fi 6", "Mesh"],
  "firmware": {
    "version": "2.3.1"
  }
}
```

The structure is flexible, but fields and relationships can still be
identified.

### 4.3 Unstructured Data

Unstructured data does not follow a consistent, predefined data model.

Examples:

-   PDF manuals
-   Word documents
-   Images
-   Audio recordings
-   Videos
-   Free-form support conversations

Unstructured does not mean meaningless or impossible to process. It
means that useful structure may need to be identified or extracted.

For AI knowledge systems, unstructured resources often require parsing,
segmentation, metadata extraction, and quality checks before they can be
reliably retrieved.

## 5. Types of Knowledge

### 5.1 Explicit Knowledge

Explicit knowledge can be articulated and recorded in a form that can be
shared.

Examples:

-   Policies
-   Product specifications
-   Standard operating procedures
-   Technical documentation
-   Training materials

Explicit knowledge is comparatively easy to store and distribute,
although it can still be incomplete, outdated, or difficult to
interpret.

### 5.2 Tacit Knowledge

Tacit knowledge is personal, experience-based understanding that is
difficult to fully express or formalize.

Examples:

-   An experienced technician's ability to recognize an unusual fault
    pattern.
-   A support specialist's judgment about which diagnostic question to
    ask next.
-   An engineer's intuition about likely causes of an intermittent
    failure.

Tacit knowledge is often transferred through observation, mentoring,
collaboration, and practice. Interviews and structured knowledge-capture
methods can make parts of it explicit, but not all expertise can be
reduced to documents.

### 5.3 Declarative Knowledge

Declarative knowledge describes facts, concepts, and states. It answers
questions such as "what is it?" or "what is true?"

Examples:

-   A router supports Wi-Fi 6.
-   A switch has 24 Ethernet ports.
-   A policy applies to all employees.

### 5.4 Procedural Knowledge

Procedural knowledge describes how to perform a task. It answers "how do
I do it?"

Examples:

-   How to configure a WAN connection.
-   How to replace a device.
-   How to diagnose a connectivity issue.

Declarative and procedural knowledge often need to be connected. A
procedure is more useful when its prerequisites, applicable products,
expected results, and exception paths are known.

## 6. A Unified Classification Example

A single business topic can contain several kinds of knowledge.

  -----------------------------------------------------------------------
  Resource          Structure         Knowledge type    Example
  ----------------- ----------------- ----------------- -----------------
  Product database  Structured        Explicit,         Model
  record                              declarative       specifications

  Installation      Unstructured or   Explicit,         Setup steps
  guide             semi-structured   procedural        

  Support           Unstructured      Explicit          Customer
  conversation                        statements and    describes a fault
                                      possible tacit    
                                      clues             

  Technician        Often             Tacit, procedural Recognizing a
  experience        undocumented                        failure pattern

  Troubleshooting   Structured or     Explicit,         If condition X,
  rule              text-based        declarative and   check Y
                                      procedural        
  -----------------------------------------------------------------------

This classification helps determine how each resource should be
captured, described, governed, and used.

## 7. Implications for Knowledge Architecture and AI

The distinctions in this lesson have practical consequences.

### 7.1 Do not treat every source as equivalent

A product database, an approved procedure, a customer comment, and an
engineer's informal note have different authority and reliability. A
knowledge system should preserve source type, owner, status, and
provenance.

### 7.2 Preserve context

A measurement without units, a procedure without product applicability,
or a statement without a date may be misleading.

### 7.3 Make tacit knowledge discoverable where possible

Expert interviews, incident reviews, decision logs, and mentoring
records can capture valuable experience. The resulting records should
identify who contributed the knowledge and when it was reviewed.

### 7.4 Separate facts from recommendations

AI applications should distinguish source facts, inferred explanations,
and recommended actions. This supports transparency and safer
decision-making.

### 7.5 Design for different content forms

Structured records may be queried directly. Documents may need parsing
and segmentation. Images may require visual interpretation.
Conversations may need summarization and attribution. The architecture
should describe these resources consistently even when their processing
methods differ.

## 8. Common Misunderstandings

-   **"Data is objective, so it is always correct."** Data can be
    incomplete, inaccurate, biased, or collected under unsuitable
    conditions.
-   **"A document is knowledge."** A document is a resource that may
    contain knowledge; it still needs context, validation, and
    interpretation.
-   **"All knowledge can be documented."** Some expertise is difficult
    to articulate and may require practice or human interaction.
-   **"Unstructured data has no structure at all."** It may have
    internal patterns, headings, metadata, or semantic structure even
    without a fixed schema.
-   **"The DIKW pyramid is a strict technical pipeline."** It is a
    conceptual model, not a required system architecture.
-   **"More data automatically creates more knowledge."** Without
    quality, context, interpretation, and validation, more data can
    increase noise.

## 9. Key Takeaways

-   Data consists of observations; information places data in context;
    knowledge supports understanding and action; wisdom applies
    judgment.
-   DIKW is a useful conceptual model, but not a universal linear
    process.
-   Structured, semi-structured, and unstructured describe forms of
    organization, not levels of value.
-   Explicit and tacit describe how knowledge is expressed and shared.
-   Declarative and procedural describe what knowledge communicates.
-   Enterprise knowledge systems should preserve context, source,
    applicability, quality, and ownership.

## Knowledge Check

1.  How would you distinguish a raw temperature value from information
    about a device's operating condition?
2.  Why is an installation guide not automatically sufficient as a
    complete knowledge resource?
3.  What is the difference between explicit and tacit knowledge?
4.  Can a JSON document be semi-structured? Why?
5.  Why should an AI system distinguish approved procedures from
    informal support comments?

## Further Reading

-   [The New Knowledge Management --- Mark
    McElroy](https://www.butterworth-heinemann.com/)
-   [The Knowledge-Creating Company --- Ikujiro
    Nonaka](https://hbr.org/2007/07/the-knowledge-creating-company)
-   [DIKW: A Review of the Literature and a Proposed Model --- Jennifer
    Rowley](https://doi.org/10.1108/00220410510632039)


