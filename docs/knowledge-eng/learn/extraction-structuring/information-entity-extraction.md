---
title: Information and Entity Extraction
sidebar_position: 1
---

# Information and Entity Extraction

## 1. Overview

Information extraction is the process of identifying meaningful information from unstructured or semi-structured data and converting it into structured representations.

Documents often contain valuable information in the form of names, dates, product specifications, technical terms, events, and relationships. However, this information is usually embedded in paragraphs, tables, reports, emails, or other formats that are difficult for machines to interpret directly.

Knowledge engineering uses information extraction techniques to identify these elements and make them available for search, analysis, knowledge graphs, and AI applications.

For example, consider the following sentence:

> Cudy launched the WR5000 Wi-Fi 7 router in 2025. The device supports 2.5 Gbps Ethernet and EasyMesh technology.

An extraction system might produce:

```json
{
  "entities": [
    {
      "text": "Cudy",
      "type": "Organization"
    },
    {
      "text": "WR5000",
      "type": "Product"
    },
    {
      "text": "2025",
      "type": "Date"
    },
    {
      "text": "2.5 Gbps",
      "type": "Network Speed"
    },
    {
      "text": "EasyMesh",
      "type": "Technology"
    }
  ],
  "relationships": [
    {
      "subject": "Cudy",
      "relation": "launched",
      "object": "WR5000"
    },
    {
      "subject": "WR5000",
      "relation": "supports",
      "object": "2.5 Gbps Ethernet"
    },
    {
      "subject": "WR5000",
      "relation": "supports",
      "object": "EasyMesh"
    }
  ]
}
```

The extracted information is easier to validate, organize, query, and reuse than the original paragraph alone.

## 2. Learning Objectives

By the end of this lesson, you should be able to:

- Explain information extraction and its role in knowledge engineering.
- Identify common types of information that can be extracted from documents.
- Understand named entity recognition and relation extraction.
- Compare rule-based, machine-learning, and LLM-based extraction.
- Design structured extraction outputs.
- Validate extracted information and preserve its source.

## 3. Core Concepts

### 3.1 Information Extraction

Information extraction (IE) converts unstructured or semi-structured content into structured data.

Typical extraction targets include:

| Extraction Target | Description | Example |
|---|---|---|
| Entities | People, organizations, products, locations, and concepts | WR5000, Cudy |
| Attributes | Properties describing an entity | Product name, release date |
| Relationships | Connections between entities | Product supports technology |
| Events | Actions or occurrences | Product launch, system update |
| Facts | Statements that can be independently represented | The router supports Wi-Fi 7 |
| Key values | Important numbers, dates, and identifiers | 2.5 Gbps, 2025 |

Information extraction is not simply keyword identification. It aims to identify what a piece of information represents and, where possible, how it relates to other information.

### 3.2 Entity Extraction

An entity is a recognizable object, concept, or real-world item mentioned in a document.

Common entity types include:

| Entity Type | Examples |
|---|---|
| Person | John Smith |
| Organization | OpenAI, Microsoft |
| Product | WR5000, iPhone |
| Location | Singapore, Shenzhen |
| Date and Time | December 2026 |
| Technology | Wi-Fi 7, IPv6 |
| Standard | IEEE 802.11be |
| Software | Python, PostgreSQL |
| Technical Parameter | 2.5 Gbps, 160 MHz |

Entity types depend on the application domain. A general-purpose NLP model may recognize people and organizations but fail to identify specialized technical entities such as WAN ports, VLAN IDs, or Wi-Fi standards.

Domain-specific extraction therefore often requires custom labels, dictionaries, rules, or additional model training.

### 3.3 Named Entity Recognition (NER)

Named Entity Recognition is an NLP task that identifies entity mentions in text and classifies them into predefined categories.

For example:

> OpenAI introduced a new model in December 2026.

A NER system might identify:

- OpenAI → Organization
- December 2026 → Date

A typical NER workflow:

```mermaid
flowchart TD
    A[Input Text] --> B[Text Preprocessing]
    B --> C[Entity Recognition Model]
    C --> D[Entity Classification]
    D --> E[Extracted Entities]
    E --> F[Validation and Normalization]
```

NER identifies entity mentions, but it does not automatically establish whether two mentions refer to the same real-world entity.

For example, "OpenAI", "the company", and "it" may refer to the same organization. Resolving these references is a separate task known as coreference resolution or entity resolution, depending on the context.

### 3.4 Relation Extraction

Relation extraction identifies semantic connections between entities.

Consider:

> The WR5000 router supports EasyMesh.

The extracted entities are:

- WR5000 → Product
- EasyMesh → Technology

The relationship is:

- WR5000 → supports → EasyMesh

Relations can be represented as subject-predicate-object triples:

```text
Subject       Predicate       Object
WR5000        supports        EasyMesh
Cudy          manufactures    WR5000
WR5000        supports        Wi-Fi 7
```

These triples can later be used to build a knowledge graph.

Common relation types include:

| Relation | Example |
|---|---|
| manufactures | Company → Product |
| supports | Product → Technology |
| belongs_to | Product → Category |
| located_in | Organization → Location |
| developed_by | Software → Organization |
| compatible_with | Device → Device |
| released_on | Product → Date |

A relation should be supported by the source content. An extraction system must not infer a relationship merely because two entities appear in the same paragraph.

### 3.5 Event Extraction

Event extraction identifies actions or occurrences, including their participants, time, location, and other attributes.

For example:

> Cudy released the WR5000 router in Shenzhen in 2025.

An event representation could be:

```json
{
  "event_type": "Product Release",
  "actor": "Cudy",
  "object": "WR5000",
  "location": "Shenzhen",
  "date": "2025"
}
```

Event extraction is useful for applications involving:

- News and market intelligence.
- Product release tracking.
- Incident management.
- Business process analysis.
- Historical knowledge management.

### 3.6 Information Extraction Methods

There are three major approaches.

#### Rule-Based Extraction

Rule-based extraction uses predefined patterns, dictionaries, regular expressions, and domain rules.

Example:

```python
import re

text = "The router supports 2.5 Gbps Ethernet."

pattern = r"\d+(?:\.\d+)?\s?(?:Gbps|Mbps)"

matches = re.findall(pattern, text)

print(matches)
```

Output:

```text
['2.5 Gbps']
```

Advantages:

- Predictable behavior.
- Easy to inspect and debug.
- Effective for consistent formats.
- Does not require model training.

Limitations:

- Difficult to maintain across many document types.
- Sensitive to variations in wording.
- Limited ability to understand context.

#### Machine Learning and NLP Models

Machine-learning models learn patterns from labeled examples.

Common tasks include:

- Named entity recognition.
- Text classification.
- Relation extraction.
- Event detection.
- Coreference resolution.

For example, spaCy provides pretrained NLP pipelines and supports custom entity recognition.

```python
import spacy

nlp = spacy.load("en_core_web_sm")

text = "Microsoft announced a new product in Singapore."

doc = nlp(text)

for ent in doc.ents:
    print(ent.text, ent.label_)
```

Possible output:

```text
Microsoft ORG
Singapore GPE
```

The exact output depends on the model version and its training data.

Advantages:

- Better context awareness than simple patterns.
- Reusable pretrained models.
- Can be adapted to specialized domains.

Limitations:

- Performance depends on training data.
- Domain-specific entities may be missed.
- Model predictions require validation.

#### LLM-Based Extraction

Large Language Models can identify information and convert it into structured formats based on instructions and schemas.

For example, an extraction instruction might be:

```text
Extract the following information from the document:

1. Product name
2. Manufacturer
3. Supported technologies
4. Network speeds
5. Release date

Return the result as JSON.
Do not infer information that is not explicitly stated.
Use null for missing values.
```

An LLM can handle variations in wording and complex document structures more flexibly than simple rules.

However, LLM-based extraction introduces risks:

- Hallucinated facts.
- Inconsistent field values.
- Invalid JSON or schema violations.
- Confusion between explicit facts and inferred information.
- Inconsistent results across repeated requests.

A production system should validate model outputs against a predefined schema and, where accuracy matters, check the extracted values against their source text.

### 3.7 Comparing Extraction Methods

| Dimension | Rule-Based | NLP / ML | LLM-Based |
|---|---|---|---|
| Context understanding | Limited | Moderate to strong | Strong, but variable |
| Predictability | High | Model-dependent | Variable |
| Domain adaptation | Manual rules | Training or fine-tuning | Prompting, examples, or fine-tuning |
| Complex relationships | Limited | Task-dependent | Flexible |
| Output consistency | High for matched patterns | Model-dependent | Requires validation |
| Operational cost | Usually low | Depends on deployment | Depends on model and usage |

These methods are not mutually exclusive. A practical knowledge pipeline often combines them.

For example:

1. Use regular expressions to extract serial numbers and dates.
2. Use an NLP model to identify organizations and products.
3. Use an LLM to extract complex relationships.
4. Validate all results against a structured schema.

## 4. Designing Structured Extraction Outputs

Extracted information should follow a consistent data structure.

A simple entity schema might look like this:

```json
{
  "entity_id": "product_001",
  "entity_type": "Product",
  "name": "WR5000",
  "attributes": {
    "manufacturer": "Cudy",
    "wireless_standard": "Wi-Fi 7"
  },
  "source_document": "product_overview.pdf"
}
```

A relationship schema might look like this:

```json
{
  "subject": "product_001",
  "predicate": "supports",
  "object": "technology_001",
  "source_document": "product_overview.pdf"
}
```

A good extraction schema should define:

- Field names and data types.
- Required and optional fields.
- Allowed entity and relation types.
- Normalization rules.
- How missing values are represented.
- How source evidence is recorded.

### 4.1 Preserve Source Evidence

Every important extracted fact should be traceable to its original source.

A useful extraction record includes:

```json
{
  "fact": "WR5000 supports Wi-Fi 7",
  "source_document": "product_overview.pdf",
  "page": 3,
  "source_text": "The WR5000 supports the latest Wi-Fi 7 standard.",
  "extraction_method": "llm",
  "confidence": 0.96
}
```

The confidence value is illustrative. It should not be treated as a calibrated probability unless the extraction system has been evaluated and calibrated.

Source evidence makes it possible to:

- Verify extracted facts.
- Investigate incorrect results.
- Update knowledge when documents change.
- Explain where an answer originated.

## 5. Practical Extraction Workflow

A typical information extraction workflow looks like this:

```mermaid
flowchart TD
    A[Processed Documents] --> B[Identify Extraction Targets]
    B --> C[Select Extraction Method]
    C --> D[Extract Entities and Facts]
    D --> E[Extract Relationships and Events]
    E --> F[Normalize Values]
    F --> G[Validate Against Schema]
    G --> H{Validation Passed?}
    H -->|Yes| I[Store Structured Knowledge]
    H -->|No| J[Review or Reprocess]
    J --> C
```

A practical implementation should also retain document identifiers, source locations, extraction timestamps, and model or rule versions.

## 6. Common Challenges

### 6.1 Ambiguous Entities

The same name may refer to different entities.

For example, "Apple" could refer to a company or a fruit.

The extraction system needs contextual information to determine the intended meaning.

### 6.2 Entity Variations

A product may appear under several names:

- WR5000
- Cudy WR5000
- The WR5000 router

These mentions may need to be linked to one canonical entity.

### 6.3 Missing or Incorrect Relationships

A document may mention two products without stating that they are compatible.

Co-occurrence does not prove a relationship. Extracted relations should be supported by evidence.

### 6.4 Hallucination

LLMs may produce plausible but unsupported facts.

Use explicit extraction instructions, source evidence, schema validation, and human review for high-impact information.

### 6.5 Domain-Specific Terminology

General NLP models may not recognize specialized technical terms.

Build domain dictionaries, custom entity types, or domain-specific evaluation datasets when necessary.

## 7. Key Takeaways

- Information extraction converts unstructured content into structured knowledge.
- Entity extraction identifies important objects and concepts.
- NER classifies named entities, while relation extraction identifies connections between them.
- Event extraction captures actions and occurrences.
- Rule-based, NLP, and LLM-based methods have different strengths and limitations.
- Structured schemas improve consistency and downstream usability.
- Source evidence and validation are essential for trustworthy knowledge extraction.

## 8. Further Reading

- [spaCy: Named Entity Recognition](https://spacy.io/usage/linguistic-features#named-entities)
- [Hugging Face: Token Classification](https://huggingface.co/docs/transformers/tasks/token_classification)
- [Stanford NLP Group](https://nlp.stanford.edu/)
- [W3C: JSON-LD](https://www.w3.org/TR/json-ld11/)
- [OpenAI: Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs)


