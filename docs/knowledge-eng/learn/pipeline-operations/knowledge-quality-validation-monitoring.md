---
title: Knowledge Quality, Validation and Monitoring
sidebar_position: 2
---

# Knowledge Quality, Validation and Monitoring

## 1. Overview

A knowledge engineering pipeline may successfully ingest, process, and index thousands of documents. However, successful processing does not necessarily mean that the resulting knowledge is accurate, complete, consistent, or useful.

For example:

- A PDF parser may extract text but omit important table values.
- A chunking process may separate a heading from its explanation.
- An entity extraction model may identify the wrong product model.
- An embedding process may generate vectors from incomplete text.
- A search index may contain outdated or duplicate records.
- A retrieval system may return passages that are related to a query but do not answer it.

These problems affect the quality of the entire knowledge system.

Knowledge quality management establishes rules and processes for checking whether information is reliable and suitable for its intended use.

Validation checks whether data meets predefined requirements. Monitoring tracks quality and operational behavior over time.

Together, these practices help maintain a trustworthy knowledge base.

## 2. Learning Objectives

By the end of this lesson, you should be able to:

- Explain knowledge quality and its importance.
- Identify common dimensions of data and knowledge quality.
- Understand validation at different pipeline stages.
- Design basic data quality rules.
- Understand document, chunk, metadata, and retrieval validation.
- Explain data quality metrics and monitoring indicators.
- Understand anomaly detection and quality alerts.
- Design a knowledge quality monitoring framework.

## 3. What Is Knowledge Quality?

Knowledge quality refers to how well information meets the requirements of its intended use.

A high-quality knowledge base should contain information that is:

- Accurate.
- Complete.
- Consistent.
- Relevant.
- Current.
- Traceable.
- Accessible to authorized users.

Quality requirements depend on the application.

For example, a customer-support assistant needs accurate troubleshooting instructions. A product compatibility system needs reliable entity relationships. A regulatory knowledge system may require strict source traceability and version control.

There is no single quality metric that can represent all these requirements.

## 4. Dimensions of Knowledge Quality

### 4.1 Accuracy

Accuracy measures whether information correctly represents the source or the real-world fact it describes.

Example:

```text
Source:
The router supports up to 2.5 Gbps on its WAN port.

Extracted record:
WAN port speed: 2.5 Gbps
```

The extracted value is accurate if it matches the source.

A parser or extraction model that produces "25 Gbps" has introduced an accuracy error.

### 4.2 Completeness

Completeness measures whether all required information is present.

For example, a document record may require:

- Document ID.
- Title.
- Source.
- Version.
- Language.
- Publication date.

If the source field is missing, the record is incomplete even if its content is correct.

### 4.3 Consistency

Consistency measures whether information follows the same rules and representations across records.

For example:

```text
Record A: language = en
Record B: language = English
Record C: language = EN
```

These values may represent the same language but use inconsistent formats.

A normalization rule can standardize them:

```text
language = en
```

Consistency also applies to product names, date formats, units, categories, and entity identifiers.

### 4.4 Validity

Validity measures whether data conforms to predefined rules or constraints.

For example:

- A publication date must use a valid date format.
- A product version must follow the expected version pattern.
- A language field must use an accepted language code.
- A document status must belong to an approved set of values.

A value can be syntactically valid but factually inaccurate. Validation alone does not establish truth.

### 4.5 Timeliness

Timeliness measures whether information is sufficiently current for its intended purpose.

For example, an outdated firmware installation procedure may no longer apply to the latest product release.

A knowledge system should track:

- Source update time.
- Last ingestion time.
- Last processing time.
- Current document version.
- Index update time.

### 4.6 Relevance

Relevance measures whether information is useful for a particular task or query.

A document can be accurate but irrelevant to a user's question.

Retrieval evaluation helps measure whether the system returns appropriate content.

### 4.7 Traceability

Traceability means that processed knowledge can be linked back to its original source and processing history.

A chunk should ideally retain:

- Source document ID.
- Source version.
- Page or section reference.
- Chunk identifier.
- Processing timestamp.
- Parser or pipeline version.

Traceability supports auditing, troubleshooting, and source verification.

### 4.8 Accessibility and Permission Integrity

Knowledge quality also depends on whether users can access the correct information under the intended permission rules.

The system should ensure that:

- Authorized users can retrieve permitted content.
- Restricted information is not exposed to unauthorized users.
- Permission changes are reflected in searchable records.
- Deleted or revoked content is no longer retrievable.

## 5. Validation Across the Knowledge Pipeline

Quality checks should be implemented throughout the pipeline rather than only at the end.

```mermaid
flowchart TD
    A[Source Data] --> B[Source Validation]
    B --> C[Document Parsing]
    C --> D[Extraction Validation]
    D --> E[Cleaning and Transformation]
    E --> F[Schema Validation]
    F --> G[Chunking]
    G --> H[Chunk Quality Checks]
    H --> I[Metadata and Embedding]
    I --> J[Index Validation]
    J --> K[Retrieval Evaluation]
    K --> L[Production Monitoring]
```

Each stage should validate the properties relevant to its output.

| Pipeline Stage | Example Validation |
|---|---|
| Source ingestion | File type, size, source availability |
| Document parsing | Extracted text length, parsing errors |
| Content cleaning | Empty content, invalid characters |
| Entity extraction | Required entities, schema compliance |
| Chunking | Chunk size, empty chunks, source references |
| Metadata enrichment | Required fields, allowed values |
| Embedding generation | Vector dimensions, missing vectors |
| Indexing | Record counts, duplicate IDs |
| Retrieval | Relevance, recall, precision |
| Production | Latency, errors, freshness |

Early validation reduces the cost of fixing errors later.

## 6. Data Quality Rules

A data quality rule defines a condition that data must satisfy.

Rules may be implemented using:

- Required-field checks.
- Type validation.
- Range validation.
- Pattern matching.
- Referential integrity checks.
- Duplicate detection.
- Cross-field consistency checks.
- Business rules.

### 6.1 Required-Field Validation

Example:

```python
def validate_document(document):
    required_fields = [
        "document_id",
        "title",
        "source",
        "version"
    ]

    missing_fields = [
        field
        for field in required_fields
        if not document.get(field)
    ]

    if missing_fields:
        return {
            "valid": False,
            "errors": missing_fields
        }

    return {
        "valid": True,
        "errors": []
    }
```

This checks whether the required document fields are present.

### 6.2 Type and Format Validation

A document version might need to follow a specific pattern.

```python
import re

def validate_version(version):
    pattern = r"^\d+\.\d+(\.\d+)?$"

    return bool(
        re.match(pattern, version or "")
    )


print(validate_version("1.2"))
print(validate_version("1.2.3"))
print(validate_version("version two"))
```

This validates the format, not whether the version is correct for the source document.

### 6.3 Range Validation

A numeric field may need to fall within an expected range.

```python
def validate_port_speed(speed):
    allowed_speeds = [10, 100, 1000, 2500, 10000]

    return speed in allowed_speeds
```

In real systems, allowed values should reflect the domain and product specifications rather than relying on arbitrary assumptions.

### 6.4 Referential Integrity

A chunk should reference an existing document.

```python
document_ids = {
    "doc_001",
    "doc_002",
    "doc_003"
}

chunks = [
    {"chunk_id": "chunk_001", "document_id": "doc_001"},
    {"chunk_id": "chunk_002", "document_id": "doc_004"}
]

for chunk in chunks:
    if chunk["document_id"] not in document_ids:
        print(
            "Invalid document reference:",
            chunk["chunk_id"]
        )
```

This detects chunks that cannot be traced to a known source document.

## 7. Schema Validation

Schema validation checks whether records follow an expected structure.

For example, a document record may require:

```json
{
  "document_id": "doc_001",
  "title": "WR5000 User Guide",
  "version": "1.2",
  "language": "en",
  "status": "active"
}
```

A schema can define:

- Required fields.
- Field types.
- Allowed values.
- String constraints.
- Nested object structures.
- Additional-field behavior.

### 7.1 Pydantic Example

Install:

```bash
pip install pydantic
```

Code:

```python
from pydantic import BaseModel, Field
from typing import Literal


class DocumentRecord(BaseModel):
    document_id: str
    title: str
    version: str
    language: str
    status: Literal["active", "archived", "draft"]


document = {
    "document_id": "doc_001",
    "title": "WR5000 User Guide",
    "version": "1.2",
    "language": "en",
    "status": "active"
}

record = DocumentRecord(**document)

print(record.model_dump())
```

If required fields are missing or field values violate the declared types or constraints, Pydantic raises a validation error.

Schema validation is especially useful when information is extracted by LLMs because generated output may not always follow the requested structure.

However, a valid schema does not prove that the extracted information is factually correct.

## 8. Knowledge-Specific Quality Checks

Traditional data validation is not sufficient for every knowledge engineering task.

Additional checks are needed for documents, chunks, metadata, embeddings, and retrieval results.

### 8.1 Document Quality

Useful document-level checks include:

- Is the document readable?
- Was the expected amount of text extracted?
- Are important sections present?
- Were tables and lists extracted correctly?
- Is the document version identifiable?
- Is the source available?

For example, if a PDF normally contains several pages but only a few characters are extracted, the parsing result should be flagged for review.

### 8.2 Chunk Quality

Chunk-level checks may include:

- Empty chunk detection.
- Maximum and minimum size.
- Heading preservation.
- Overlap validation.
- Source reference validation.
- Duplicate chunk detection.
- Truncated-content detection.

Example:

```python
def validate_chunks(chunks):
    issues = []

    for index, chunk in enumerate(chunks):
        if not chunk.strip():
            issues.append({
                "chunk_index": index,
                "issue": "empty_chunk"
            })

        if len(chunk) > 5000:
            issues.append({
                "chunk_index": index,
                "issue": "chunk_too_large"
            })

    return issues
```

The size limit should be selected based on the application's tokenization, model limits, and retrieval requirements.

### 8.3 Metadata Quality

Metadata validation should check:

- Required attributes.
- Valid categories.
- Standardized formats.
- Source traceability.
- Correct document-to-chunk inheritance.
- Permission attributes.
- Consistency between related records.

For example, all chunks belonging to a document may inherit its language and product model, but individual chunks may have their own section and page metadata.

### 8.4 Embedding Quality

Embedding validation may include:

- Expected vector dimensions.
- Correct model identifier.
- Missing or invalid vectors.
- Unexpected vector counts.
- Consistent model configuration.
- Correct association between vectors and chunks.

A vector with the expected dimensions is not necessarily a good semantic representation. Retrieval testing is needed to evaluate its usefulness.

## 9. Retrieval Quality Evaluation

A knowledge system can have technically valid records but still return poor search results.

Retrieval evaluation checks whether the system finds relevant information.

Common metrics include:

| Metric | Purpose |
|---|---|
| Recall@K | Measures how many relevant results are retrieved |
| Precision@K | Measures the proportion of retrieved results that are relevant |
| MRR | Measures the ranking of the first relevant result |
| NDCG | Measures ranking quality with graded relevance |

These metrics are covered in more detail in Module 4, Lesson 12.

A retrieval evaluation dataset should include representative questions and manually reviewed relevant passages.

For example:

```text
Query:
How do I configure IPv6?

Expected relevant passages:
chunk_012
chunk_018
```

The system's retrieved results can then be compared with the expected passages.

### 9.1 Retrieval Test Categories

A useful evaluation set should cover different query types:

- Exact product model queries.
- Error-code queries.
- Natural-language questions.
- Synonym-based queries.
- Multi-step technical questions.
- Questions involving numerical specifications.
- Queries with product or version filters.
- Queries with no valid answer in the knowledge base.

Testing only straightforward queries can hide important retrieval weaknesses.

## 10. Quality Monitoring Metrics

A production knowledge platform should track both data quality and operational performance.

### 10.1 Ingestion Metrics

| Metric | What It Measures |
|---|---|
| Documents detected | Number of source documents identified |
| Documents processed | Number successfully processed |
| Ingestion failure rate | Proportion of failed ingestion operations |
| Processing duration | Time required to process documents |
| Duplicate rate | Frequency of duplicate source records |

### 10.2 Processing Metrics

| Metric | What It Measures |
|---|---|
| Parsing success rate | Percentage of documents parsed successfully |
| Extraction completeness | Presence of expected content |
| Average chunks per document | Chunk generation behavior |
| Metadata completeness | Percentage of records with required metadata |
| Embedding success rate | Percentage of chunks with valid embeddings |

### 10.3 Retrieval Metrics

| Metric | What It Measures |
|---|---|
| Recall@K | Coverage of relevant information |
| Precision@K | Relevance of returned results |
| MRR | Position of the first relevant result |
| Search latency | Time required to retrieve results |
| Empty-result rate | Frequency of queries with no results |
| Filter failure rate | Frequency of unexpected filtering behavior |

### 10.4 Freshness Metrics

Freshness measures how current the searchable knowledge is.

Useful indicators include:

- Time since source update.
- Time since last successful ingestion.
- Time since last index update.
- Percentage of documents with outdated derived records.
- Number of pending update jobs.

A document that has been updated at the source but not reprocessed may remain outdated in the knowledge base.

## 11. Monitoring Architecture

```mermaid
flowchart TD
    A[Knowledge Pipeline] --> B[Processing Logs]
    A --> C[Quality Checks]
    A --> D[Execution Metrics]
    B --> E[Monitoring Platform]
    C --> E
    D --> E
    E --> F[Dashboards]
    E --> G[Alerts]
    G --> H[Investigation and Recovery]
    H --> I[Pipeline Improvement]
```

Monitoring should provide enough information to identify problems and determine their impact.

For example:

```text
Knowledge Pipeline Health Report

Documents detected: 120
Documents processed: 116
Documents failed: 4

Parsing success rate: 96.7%
Metadata completeness: 99.1%
Embedding success rate: 100%

Pending index updates: 3
Average processing time: 18 seconds/document
```

These values are illustrative.

A useful monitoring system should also allow operators to investigate individual failed documents rather than relying only on aggregate metrics.

## 12. Quality Alerts and Anomaly Detection

An alert is generated when a metric violates a defined threshold or when an unexpected event occurs.

Examples:

```text
Alert 1:
Parsing success rate below 95%.

Alert 2:
Embedding generation failures exceed 10 documents.

Alert 3:
Search latency exceeds the defined service threshold.

Alert 4:
Document updates remain unindexed for more than 30 minutes.
```

Thresholds should be based on application requirements and normal operating behavior.

### 12.1 Rule-Based Monitoring

Rule-based monitoring checks predefined conditions.

For example:

```python
def check_parsing_rate(
    successful,
    total,
    threshold=0.95
):
    if total == 0:
        return "No documents processed"

    rate = successful / total

    if rate < threshold:
        return "ALERT: Parsing rate below threshold"

    return "OK"
```

### 12.2 Anomaly Detection

Anomaly detection identifies behavior that differs significantly from normal patterns.

For example:

- A sudden drop in the number of processed documents.
- An unexpected increase in average chunk size.
- A spike in embedding API failures.
- An unusual increase in empty search results.
- A sudden change in retrieval latency.

Anomaly detection can use statistical rules or machine learning methods.

However, unusual behavior is not automatically an error. Alerts should be investigated using operational context.

## 13. Human Review and Quality Assurance

Automated checks cannot reliably detect every knowledge quality issue.

Human review remains important for:

- Complex table extraction.
- Ambiguous entity relationships.
- Conflicting source information.
- Important technical specifications.
- High-impact regulatory content.
- LLM-generated summaries and extracted facts.

A practical quality assurance process can use risk-based sampling.

For example:

- Review all records that fail validation.
- Review all high-risk content.
- Randomly sample a percentage of successfully processed documents.
- Compare extracted information with source documents.
- Track recurring error categories.

This helps identify systematic problems that automated rules may not detect.

## 14. Common Challenges

### 14.1 Measuring Quality with Only One Metric

A high parsing success rate does not guarantee accurate extraction.

Use multiple quality dimensions and evaluate each pipeline stage separately.

### 14.2 Validation Rules That Are Too Strict

Overly strict rules may reject useful documents because of harmless formatting differences.

Separate critical validation failures from warnings.

### 14.3 Validation Rules That Are Too Weak

A pipeline may accept incomplete or inconsistent records.

Define mandatory fields, business rules, and source requirements explicitly.

### 14.4 Monitoring Without Action

Dashboards are not useful if nobody responds to alerts.

Define alert ownership, severity levels, escalation rules, and recovery procedures.

### 14.5 Lack of Ground Truth

Retrieval quality cannot be measured reliably without reviewed examples of relevant results.

Build and maintain an evaluation dataset.

### 14.6 Quality Degradation Over Time

New source formats, model updates, and changing user queries can reduce quality.

Run regression tests and monitor quality metrics continuously.

## 15. Key Takeaways

- Knowledge quality includes accuracy, completeness, consistency, validity, timeliness, relevance, and traceability.
- Validation should occur at every important pipeline stage.
- Schema validation checks structure but does not guarantee factual correctness.
- Document, chunk, metadata, embedding, and retrieval quality require different checks.
- Monitoring tracks both operational performance and knowledge quality.
- Quality metrics help identify trends and failures.
- Alerts should trigger defined investigation and recovery actions.
- Human review remains necessary for complex or high-impact information.
- Continuous evaluation helps prevent quality degradation.

## 16. Further Reading

- [Great Expectations Documentation](https://docs.greatexpectations.io/)
- [Soda Documentation](https://docs.soda.io/)
- [Pydantic Documentation](https://docs.pydantic.dev/)
- [OpenTelemetry Documentation](https://opentelemetry.io/docs/)
- [Evidently AI Documentation](https://docs.evidentlyai.com/)
- [WhyLabs Documentation](https://docs.whylabs.ai/)

