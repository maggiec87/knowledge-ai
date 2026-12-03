---
title: Knowledge Sources and Data Types
sidebar_position: 2
---

# Knowledge Sources and Data Types

## 1. Overview

Every Knowledge Engineering system starts with knowledge sources.

A knowledge source is any system, document, dataset, or resource that provides information for building a knowledge base.

Organizations generate and store knowledge in many different forms, including documents, databases, websites, business applications, and communication records.

Before building a knowledge pipeline, engineers must understand where knowledge comes from, what types of data are available, and how different sources should be processed.

The characteristics of the source data directly influence document parsing, information extraction, knowledge representation, storage, and retrieval.

## 2. Learning Objectives

After completing this lesson, you should be able to:

- Identify common knowledge sources.
- Distinguish structured, semi-structured, and unstructured data.
- Understand the differences between text, tabular, image, audio, and video data.
- Evaluate knowledge sources based on quality and usability.
- Select appropriate processing strategies for different data types.

## 3. Prerequisites

You should understand the basic concepts of Knowledge Engineering introduced in Lesson 1.

Basic familiarity with documents, databases, and digital media is helpful.

## 4. Core Concepts

### 4.1 What Are Knowledge Sources?

Knowledge sources are the original resources from which a system acquires information.

Common sources include:

| Source | Examples | Typical Content |
|---|---|---|
| Documents | PDF, DOCX, TXT | Manuals, reports, policies |
| Websites | HTML, web pages | Articles, product information |
| Databases | MySQL, PostgreSQL | Customer and business records |
| Spreadsheets | XLSX, CSV | Product specifications, inventories |
| APIs | REST, GraphQL | External and application data |
| Communication systems | Emails, chat logs | Discussions and decisions |
| Media files | Images, audio, video | Visual and spoken information |
| Enterprise systems | CRM, ERP, CMS | Operational and business knowledge |

Different sources require different ingestion and processing methods.

### 4.2 Structured Data

Structured data follows a predefined schema, usually organized into tables with rows and columns.

Examples include:

- Customer databases.
- Product catalogs.
- Inventory records.
- Transaction tables.

Example:

| Product ID | Model | WAN Port | Wi-Fi |
|---|---|---|---|
| 001 | AX3000 | 1 Gbps | Wi-Fi 6 |
| 002 | AX5400 | 2.5 Gbps | Wi-Fi 6 |

Characteristics:

- Clearly defined fields.
- Consistent data types.
- Easy to filter and query.
- Suitable for relational databases.

Structured data is generally easier to validate and process automatically.

### 4.3 Semi-Structured Data

Semi-structured data does not follow a rigid tabular schema but contains identifiable organizational elements.

Examples include:

- JSON.
- XML.
- HTML.
- YAML.
- Email messages.

Example:

```json
{
  "model": "AX3000",
  "wireless": {
    "standard": "Wi-Fi 6",
    "bands": ["2.4 GHz", "5 GHz"]
  },
  "ports": [
    {
      "type": "WAN",
      "speed": "1 Gbps"
    }
  ]
}
```

Characteristics:

- Uses tags, keys, or attributes.
- Contains hierarchical relationships.
- Can be parsed programmatically.
- Allows flexible data structures.

Semi-structured data is common in web applications and API integrations.

### 4.4 Unstructured Data

Unstructured data does not have a predefined schema that clearly organizes all its content.

Examples include:

- PDF documents.
- Word documents.
- Images.
- Audio recordings.
- Videos.
- Free-form text.

Characteristics:

- Flexible content structure.
- May contain valuable information in different formats.
- Often requires parsing, OCR, transcription, or AI-based extraction.
- More difficult to query directly.

For example, a product manual may contain paragraphs, tables, diagrams, screenshots, and installation illustrations.

Extracting useful knowledge requires more than simply reading the file as plain text.

### 4.5 Common Content Data Types

Beyond structural categories, knowledge sources can contain different media types.

**Text Data**

Includes paragraphs, headings, descriptions, and articles.

Processing methods:

- Text extraction.
- Language detection.
- Text cleaning.
- Entity extraction.

**Tabular Data**

Includes rows and columns containing related values.

Processing methods:

- Table extraction.
- Schema mapping.
- Data validation.
- Field normalization.

**Image Data**

Includes photographs, screenshots, charts, and diagrams.

Processing methods:

- Optical Character Recognition (OCR).
- Image classification.
- Object detection.
- Vision-language models.

**Audio Data**

Includes recordings, interviews, and voice messages.

Processing methods:

- Speech-to-text.
- Speaker identification.
- Audio classification.
- Transcript segmentation.

**Video Data**

Includes demonstrations, training videos, and recorded presentations.

Processing methods:

- Scene detection.
- Frame extraction.
- Speech transcription.
- Subtitle extraction.

Multimodal knowledge systems combine multiple content types to represent more complete information.

### 4.6 Knowledge Source Quality

Not all available information is suitable for a knowledge base.

Important evaluation dimensions include:

| Dimension | Description |
|---|---|
| Accuracy | Is the information correct? |
| Authority | Is the source trustworthy? |
| Relevance | Does it support the intended application? |
| Completeness | Is important information missing? |
| Freshness | Is the information up to date? |
| Consistency | Does it conflict with other sources? |
| Accessibility | Can the system access and process it? |
| Permission | Is the data legally and appropriately usable? |

Source quality directly affects the quality of downstream AI applications.

## 5. How It Works

A knowledge source evaluation process can be divided into five steps.

### Step 1: Identify Sources

List all potential knowledge sources.

For example:

- Product documentation.
- Customer support records.
- Product databases.
- Internal websites.

### Step 2: Classify Data Types

Determine whether each source contains structured, semi-structured, or unstructured data.

### Step 3: Evaluate Quality

Check accuracy, authority, completeness, freshness, and access permissions.

### Step 4: Select Processing Methods

Choose the appropriate processing approach.

For example:

- CSV → table parsing.
- HTML → DOM extraction.
- PDF → document parsing and OCR when necessary.
- Audio → speech transcription.
- Images → OCR and visual analysis.

### Step 5: Define Source Priorities

Determine which sources should be considered authoritative when information conflicts.

For example, an approved product specification database may take priority over an old marketing document.

## 6. Architecture & Diagrams

### 6.1 Knowledge Source Classification

```mermaid
flowchart TD
    A[Knowledge Sources]
    A --> B[Structured Data]
    A --> C[Semi-Structured Data]
    A --> D[Unstructured Data]

    B --> E[SQL Databases]
    B --> F[CSV Tables]

    C --> G[JSON]
    C --> H[XML and HTML]

    D --> I[Documents]
    D --> J[Images]
    D --> K[Audio and Video]
```

### 6.2 Data-Type-Specific Processing

```mermaid
flowchart TD
    A[Knowledge Sources]
    A --> B[Structured Data]
    A --> C[Semi-Structured Data]
    A --> D[Unstructured Data]

    B --> E[Schema Validation]
    C --> F[Format Parsing]
    D --> G[Content Extraction]

    G --> H[OCR and Transcription]
    E --> I[Normalized Content]
    F --> I
    H --> I

    I --> J[Knowledge Processing]
```

## 7. Practical Examples

### Example: Building a Product Knowledge Base

Imagine a networking equipment company wants to build an AI assistant for its products.

Available knowledge sources:

| Source | Data Type | Processing Method |
|---|---|---|
| Product database | Structured | SQL queries |
| Product specifications | Semi-structured | JSON parsing |
| User Guides | Unstructured | PDF parsing |
| Support website | Semi-structured | HTML extraction |
| Product images | Unstructured | OCR and image analysis |
| Training videos | Unstructured | Transcription and frame extraction |

A practical processing strategy might be:

1. Retrieve product specifications from the database.
2. Parse technical documentation.
3. Extract tables and procedures from PDFs.
4. Collect relevant support articles.
5. Process images containing labels or diagrams.
6. Convert the extracted content into a consistent knowledge format.

The resulting knowledge base can support product search, technical Q&A, and customer support automation.

## 8. Common Challenges

### 8.1 Multiple Data Formats

Different sources use different formats and structures.

**Solution:** Build reusable connectors and format-specific processing components.

### 8.2 Incomplete or Missing Information

Some documents may contain missing fields or incomplete records.

**Solution:** Define completeness checks and source validation rules.

### 8.3 Conflicting Information

Different sources may describe the same subject differently.

**Solution:** Establish source authority and conflict-resolution rules.

### 8.4 Limited Access Permissions

Some information may contain confidential or restricted data.

**Solution:** Apply access controls, permission checks, and data governance policies.

### 8.5 Multimodal Processing Complexity

Images, audio, and video require specialized extraction methods.

**Solution:** Use OCR, speech recognition, and vision-language models when appropriate.

## 9. Key Takeaways

- Knowledge sources are the foundation of every Knowledge Engineering system.
- Data can be classified as structured, semi-structured, or unstructured.
- Text, tables, images, audio, and video require different processing methods.
- Source quality influences the accuracy and reliability of AI applications.
- Source authority, freshness, accessibility, and permissions should be evaluated before ingestion.

## 10. Further Reading

- [JSON – Official Documentation](https://www.json.org/json-en.html)
- [XML – W3C](https://www.w3.org/XML/)
- [HTML – MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [Apache Tika](https://tika.apache.org/)
- [OCR – Tesseract](https://github.com/tesseract-ocr/tesseract)

