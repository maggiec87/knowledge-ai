---
title: Data Cleaning, Normalization and Transformation
sidebar_position: 3
---

# Data Cleaning, Normalization and Transformation

## 1. Overview

Data Cleaning, Normalization, and Transformation are essential processes for converting extracted content into consistent, reliable, and usable data.

Raw data collected from different sources often contains problems such as:

- Missing values.
- Duplicate records.
- Inconsistent formats.
- Irrelevant content.
- Encoding errors.
- Unnecessary whitespace.
- Conflicting field names.
- Inconsistent terminology.

If these problems are not addressed, they can affect knowledge extraction, indexing, retrieval, and ultimately the quality of AI-generated answers.

These three operations are related but serve different purposes:

- **Data Cleaning:** Identifies and corrects data quality problems.
- **Data Normalization:** Standardizes data formats, values, and representations.
- **Data Transformation:** Converts data into a structure or format suitable for downstream applications.

Together, they prepare raw content for knowledge extraction and structuring.

## 2. Learning Objectives

After completing this lesson, you should be able to:

- Explain data cleaning, normalization, and transformation.
- Identify common data quality problems.
- Understand different normalization techniques.
- Distinguish cleaning, normalization, and transformation.
- Apply basic data processing techniques using Python.
- Design a preprocessing workflow for a knowledge base.

## 3. Prerequisites

You should understand:

- Data ingestion and source connectors.
- Document parsing and content extraction.
- Structured and unstructured data.

Basic Python knowledge is helpful for the practical examples.

## 4. Core Concepts

### 4.1 What Is Data Cleaning?

Data cleaning is the process of identifying and addressing inaccurate, incomplete, inconsistent, duplicated, or irrelevant data.

The objective is to improve data quality before the information enters downstream processing stages.

Common data cleaning operations include:

- Removing duplicate records.
- Handling missing values.
- Correcting invalid values.
- Removing irrelevant content.
- Fixing encoding problems.
- Removing unnecessary whitespace.
- Detecting corrupted records.

Example:

**Raw data:**

| Product ID | Model | Wi-Fi Standard | Speed |
|---|---|---|---|
| 001 | AX3000 | WiFi 6 | 3000 Mbps |
| 002 | AX5400 | Wi-Fi 6 | 5400 Mbps |
| 001 | AX3000 | WiFi 6 | 3000 Mbps |
| 003 | AX1800 | NULL | 1800 Mbps |

Problems:

- Product 001 appears twice.
- Product 003 has a missing Wi-Fi standard.
- The Wi-Fi standard is written inconsistently.

A cleaning process may remove the duplicate record and flag the missing value for further review.

Importantly, cleaning should not automatically delete information simply because it looks unusual. The system should distinguish between genuinely invalid data and meaningful exceptions.

### 4.2 What Is Data Normalization?

Data normalization is the process of converting data into consistent representations so that information from different sources can be compared, combined, and processed reliably.

In Knowledge Engineering, normalization commonly includes:

- Standardizing text formats.
- Standardizing date and time formats.
- Normalizing units of measurement.
- Standardizing terminology.
- Mapping field names.
- Harmonizing categorical values.

Example:

**Before normalization:**

| Source | Product Standard |
|---|---|
| Document A | WiFi 6 |
| Document B | Wi-Fi 6 |
| Document C | WIFI6 |
| Document D | 802.11ax |

These values may refer to the same wireless standard.

**After normalization:**

| Source | Normalized Standard |
|---|---|
| Document A | Wi-Fi 6 |
| Document B | Wi-Fi 6 |
| Document C | Wi-Fi 6 |
| Document D | Wi-Fi 6 |

Normalization creates consistency without necessarily changing the underlying meaning.

#### Common Normalization Techniques

**Text Normalization**

- Remove unnecessary whitespace.
- Standardize capitalization when appropriate.
- Normalize Unicode characters.
- Standardize punctuation.
- Apply consistent terminology.

**Date Normalization**

Different sources may use different date formats.

Examples:

- 12/01/2026
- 2026-12-01
- December 1, 2026

A standardized representation could be:

```text
2026-12-01
```

When interpreting ambiguous dates, the source locale and date convention must be considered.

**Unit Normalization**

Different sources may express measurements using different units.

Examples:

- 1000 Mbps.
- 1 Gbps.
- 1,000,000 Kbps.

These values can be converted into a common unit.

For example:

```text
1 Gbps = 1000 Mbps
```

The original unit and normalized value should be retained when traceability matters.

**Terminology Normalization**

Different terms may refer to the same concept.

Examples:

| Original Term | Canonical Term |
|---|---|
| WiFi | Wi-Fi |
| WLAN | Wireless LAN |
| LAN Port | Ethernet LAN Port |
| Firmware Upgrade | Firmware Update |

Terminology mapping should be domain-aware. Similar-looking terms should not be merged unless they have the same meaning.

### 4.3 What Is Data Transformation?

Data transformation converts data from one representation or structure into another that is more suitable for downstream applications.

Unlike cleaning, which focuses on quality problems, transformation focuses on changing how information is represented or organized.

Common transformations include:

- Converting PDF content into Markdown.
- Converting CSV records into JSON.
- Extracting tables into structured records.
- Splitting documents into sections.
- Mapping source fields to a unified schema.
- Combining multiple data sources.
- Generating derived fields.
- Converting extracted content into a standardized document format.

Example:

**Original CSV:**

```csv
product_id,model,wan_speed
001,AX3000,1000 Mbps
002,AX5400,2500 Mbps
```

**Transformed JSON:**

```json
[
  {
    "product_id": "001",
    "model": "AX3000",
    "wan_speed": {
      "value": 1000,
      "unit": "Mbps"
    }
  },
  {
    "product_id": "002",
    "model": "AX5400",
    "wan_speed": {
      "value": 2500,
      "unit": "Mbps"
    }
  }
]
```

The transformed representation makes the speed value and its unit explicit.

### 4.4 Cleaning vs. Normalization vs. Transformation

These operations are often performed together, but their objectives are different.

| Aspect | Data Cleaning | Data Normalization | Data Transformation |
|---|---|---|---|
| Main purpose | Improve data quality | Ensure consistency | Change representation |
| Main focus | Errors and unwanted data | Formats and values | Structure and format |
| Typical operation | Remove duplicates | Standardize dates | Convert CSV to JSON |
| Typical output | Cleaner data | Consistent data | Transformed data |

Consider a source record:

```json
{
  "product": " AX3000 ",
  "standard": "WiFi 6",
  "speed": "1 Gbps",
  "updated": "12/01/2026"
}
```

A processing workflow might:

1. **Clean:** Remove unnecessary whitespace around the product name.
2. **Normalize:** Convert `WiFi 6` to `Wi-Fi 6` and standardize the date.
3. **Transform:** Convert the record into a predefined product schema.

Result:

```json
{
  "product_model": "AX3000",
  "wireless_standard": "Wi-Fi 6",
  "wan_speed": {
    "value": 1000,
    "unit": "Mbps"
  },
  "updated_at": "2026-12-01"
}
```

### 4.5 Data Quality Dimensions

Data quality can be evaluated using several dimensions.

| Dimension | Description | Example |
|---|---|---|
| Accuracy | Whether data reflects reality | Correct product specifications |
| Completeness | Whether required information is present | No missing product IDs |
| Consistency | Whether values follow the same conventions | Standardized model names |
| Validity | Whether data follows defined rules | Valid date formats |
| Uniqueness | Whether duplicate records are avoided | Unique document IDs |
| Timeliness | Whether information is up to date | Latest firmware instructions |

These dimensions help establish measurable quality requirements for knowledge pipelines.

### 4.6 Canonical Data Models

A canonical data model is a common structure used to represent information from different sources.

Instead of allowing every source to maintain its own field names and formats throughout the pipeline, data is mapped into a shared schema.

For example:

**Source A:**

```json
{
  "model_name": "AX3000",
  "wan": "1000 Mbps"
}
```

**Source B:**

```json
{
  "product": "AX3000",
  "wan_speed": "1 Gbps"
}
```

**Canonical representation:**

```json
{
  "product_model": "AX3000",
  "wan_speed": {
    "value": 1000,
    "unit": "Mbps"
  }
}
```

Canonical models provide several benefits:

- Consistent downstream processing.
- Easier integration of multiple sources.
- Simplified validation.
- Better interoperability.
- Reduced dependency on source-specific formats.

A canonical model should be designed around the needs of the target application rather than attempting to preserve every source-specific field in the same structure.

### 4.7 Data Lineage and Traceability

Data lineage describes where data originated and how it changed throughout the processing pipeline.

For knowledge systems, lineage is important because users and administrators may need to determine:

- Which document provided a particular fact?
- When was the information collected?
- Which transformation rules were applied?
- Which source version was used?
- When was the knowledge item last updated?

Example metadata:

```json
{
  "document_id": "DOC-001",
  "source_file": "router_guide.pdf",
  "source_page": 12,
  "processing_version": "1.0",
  "ingested_at": "2026-12-01T08:00:00Z",
  "checksum": "a1b2c3d4"
}
```

Maintaining lineage makes knowledge systems easier to audit, debug, and update.

## 5. How It Works

A typical preprocessing workflow contains six stages.

### Step 1: Inspect Raw Data

Analyze the extracted content and identify potential quality problems.

### Step 2: Apply Cleaning Rules

Remove duplicates, correct obvious errors, and identify missing or invalid values.

### Step 3: Normalize Data

Standardize terminology, dates, units, field names, and text representations.

### Step 4: Transform Data

Convert content into the target schema or intermediate representation.

### Step 5: Validate Results

Check whether the processed data satisfies defined quality rules.

### Step 6: Preserve Lineage

Record the original source, processing rules, and transformation metadata.

## 6. Architecture & Diagrams

### 6.1 Data Preprocessing Pipeline

```mermaid
flowchart TD
    A[Raw Extracted Data] --> B[Data Inspection]
    B --> C[Data Cleaning]
    C --> D[Data Normalization]
    D --> E[Data Transformation]
    E --> F[Data Validation]

    F --> G{Valid?}
    G -->|Yes| H[Standardized Data]
    G -->|No| I[Error Handling or Manual Review]

    I --> B
    H --> J[Knowledge Extraction]
```

### 6.2 Data Quality Management

```mermaid
flowchart TD
    A[Incoming Data] --> B[Quality Assessment]

    B --> C[Accuracy Check]
    B --> D[Completeness Check]
    B --> E[Consistency Check]
    B --> F[Validity Check]
    B --> G[Uniqueness Check]

    C --> H[Quality Evaluation]
    D --> H
    E --> H
    F --> H
    G --> H

    H --> I{Pass Quality Rules?}

    I -->|Yes| J[Accept Data]
    I -->|No| K[Correct or Quarantine]
```

### 6.3 Canonical Data Transformation

```mermaid
flowchart TD
    A[Source A] --> D[Source Mapping]
    B[Source B] --> D
    C[Source C] --> D

    D --> E[Field Mapping]
    E --> F[Value Normalization]
    F --> G[Canonical Data Model]
    G --> H[Downstream Processing]
```

## 7. Practical Examples

### Example 1: Cleaning and Normalizing Data with Python

The following example uses pandas to remove duplicates, standardize text, and handle missing values.

Installation:

```bash
pip install pandas
```

Input file: `products.csv`

```csv
product_id,model,wireless_standard,speed
001, AX3000 ,WiFi 6,1000 Mbps
002,AX5400,Wi-Fi 6,2500 Mbps
001, AX3000 ,WiFi 6,1000 Mbps
003,AX1800,,1000 Mbps
```

Python implementation:

```python
import pandas as pd

df = pd.read_csv("products.csv")

# Remove duplicate records
df = df.drop_duplicates(subset=["product_id"])

# Clean whitespace
df["model"] = df["model"].str.strip()

# Normalize terminology
standard_mapping = {
    "WiFi 6": "Wi-Fi 6",
    "WIFI6": "Wi-Fi 6"
}

df["wireless_standard"] = (
    df["wireless_standard"]
    .replace(standard_mapping)
)

# Identify missing values
df["wireless_standard"] = (
    df["wireless_standard"]
    .fillna("Unknown")
)

# Export cleaned data
df.to_csv("cleaned_products.csv", index=False)

print(df)
```

This example demonstrates:

- Duplicate removal.
- Whitespace normalization.
- Terminology standardization.
- Missing-value handling.
- Exporting cleaned data.

In production systems, missing values should not automatically be replaced with a default value unless that behavior is appropriate for the specific field.

### Example 2: Transforming CSV Data into JSON

```python
import pandas as pd
import json

df = pd.read_csv("cleaned_products.csv")

records = []

for _, row in df.iterrows():
    records.append({
        "product_id": str(row["product_id"]),
        "product_model": row["model"],
        "wireless_standard": row["wireless_standard"],
        "wan_speed": {
            "value": int(row["speed"].split()[0]),
            "unit": row["speed"].split()[1]
        }
    })

with open(
    "products.json",
    "w",
    encoding="utf-8"
) as file:
    json.dump(records, file, indent=2, ensure_ascii=False)

print("Transformation completed.")
```

This example converts tabular data into a structured JSON representation.

### Example 3: Normalizing Extracted Document Text

Text extracted from documents often contains inconsistent whitespace and line breaks.

Example:

```python
import re
import unicodedata


def normalize_text(text):
    # Normalize Unicode characters
    text = unicodedata.normalize("NFKC", text)

    # Normalize line endings
    text = text.replace("\r\n", "\n")
    text = text.replace("\r", "\n")

    # Remove excessive horizontal whitespace
    text = re.sub(r"[ \t]+", " ", text)

    # Reduce excessive blank lines
    text = re.sub(r"\n{3,}", "\n\n", text)

    return text.strip()


raw_text = """
  Router Installation


Connect   the router to your modem.


  Open the web interface.
"""

cleaned_text = normalize_text(raw_text)

print(cleaned_text)
```

This is a basic text normalization example. More advanced processing may need to preserve paragraph boundaries, code blocks, tables, and document-specific formatting.

### Example 4: Validating Data with a Schema

Data validation checks whether transformed records follow predefined rules.

For example, a product record may require:

- A non-empty product ID.
- A valid model name.
- A positive WAN speed.
- A supported wireless standard.

A schema validation library such as Pydantic can enforce these requirements.

Installation:

```bash
pip install pydantic
```

Example:

```python
from pydantic import BaseModel, Field


class Product(BaseModel):
    product_id: str
    product_model: str
    wireless_standard: str
    wan_speed_mbps: int = Field(gt=0)


product = Product(
    product_id="001",
    product_model="AX3000",
    wireless_standard="Wi-Fi 6",
    wan_speed_mbps=1000
)

print(product.model_dump())
```

If the input does not satisfy the schema, Pydantic raises a validation error.

Schema validation is useful for preventing malformed records from entering downstream systems.

## 8. Common Challenges

### 8.1 Over-Cleaning Data

Aggressive cleaning may remove useful information, especially in technical documents.

**Solution:** Use context-aware cleaning rules and preserve the original source content.

### 8.2 Incorrect Terminology Mapping

Different terms may look similar but have different technical meanings.

**Solution:** Maintain controlled vocabularies and domain-specific mapping rules.

### 8.3 Missing Values

Some fields may be incomplete or unavailable.

**Solution:** Define field-specific handling strategies, including defaults, manual review, or quarantine.

### 8.4 Unit Conversion Errors

Incorrect unit conversions can introduce inaccurate technical specifications.

**Solution:** Use explicit conversion rules, retain original units, and validate converted values.

### 8.5 Loss of Document Structure

Cleaning and transformation may accidentally remove headings, table relationships, or paragraph boundaries.

**Solution:** Use structure-aware processing and validate the output against the original document.

### 8.6 Schema Incompatibility

Different source systems may use incompatible field names and data structures.

**Solution:** Define canonical data models and maintain explicit source-to-target mappings.

## 9. Key Takeaways

- Data cleaning improves quality by identifying and addressing errors, duplicates, and missing values.
- Data normalization establishes consistent representations across different sources.
- Data transformation converts information into structures suitable for downstream applications.
- Canonical data models simplify integration and standardize processing.
- Data quality should be evaluated using accuracy, completeness, consistency, validity, uniqueness, and timeliness.
- Data lineage provides traceability throughout the processing pipeline.
- Original source content should be preserved so that transformations can be audited and repeated.

## 10. Further Reading

- [Pandas Documentation](https://pandas.pydata.org/docs/)
- [Pydantic Documentation](https://docs.pydantic.dev/)
- [Great Expectations](https://docs.greatexpectations.io/)
- [Pandera](https://pandera.readthedocs.io/)
- [Apache Spark – DataFrames](https://spark.apache.org/docs/latest/sql-programming-guide.html)
- [Unicode Standard](https://www.unicode.org/standard/standard.html)
- [OpenLineage](https://openlineage.io/)

