---
title: Knowledge Updates, Versioning and Lifecycle Management
sidebar_position: 3
---

# Knowledge Updates, Versioning and Lifecycle Management

## 1. Overview

A knowledge base is not a static collection of documents.

Information changes continuously:

- New documents are published.
- Existing documents are revised.
- Product specifications are updated.
- Procedures become obsolete.
- Documents are replaced or withdrawn.
- Embedding models and processing configurations evolve.

A knowledge engineering system must manage these changes without losing traceability or exposing outdated information.

Knowledge updates ensure that the system reflects changes in its sources.

Versioning records different states of documents, data, and processing configurations.

Lifecycle management defines how knowledge is created, maintained, published, archived, and eventually removed.

Together, these capabilities help maintain a reliable knowledge base over time.

## 2. Learning Objectives

By the end of this lesson, you should be able to:

- Explain knowledge lifecycle management.
- Understand document and data versioning.
- Distinguish source versioning from processing versioning.
- Design incremental update workflows.
- Understand how to handle deleted and obsolete content.
- Explain reprocessing and re-indexing.
- Understand embedding model migration.
- Design a basic knowledge lifecycle architecture.

## 3. The Knowledge Lifecycle

Knowledge lifecycle management describes the stages through which information moves during its existence in a knowledge system.

A simplified lifecycle:

```mermaid
flowchart TD
    A[Knowledge Creation] --> B[Ingestion]
    B --> C[Processing]
    C --> D[Validation]
    D --> E[Publication]
    E --> F[Active Use]
    F --> G[Update or Review]
    G --> H{Still Valid?}
    H -->|Yes| F
    H -->|No| I[Archive or Retire]
    I --> J[Retention or Deletion]
```

The main stages include:

| Stage | Description |
|---|---|
| Creation | Information is produced or published |
| Ingestion | The source enters the knowledge system |
| Processing | Content is parsed, cleaned, chunked, and enriched |
| Validation | Quality and compliance checks are performed |
| Publication | Approved knowledge becomes available |
| Active use | Users and applications retrieve the knowledge |
| Update | Existing knowledge is revised |
| Archiving | Obsolete information is retained but no longer actively used |
| Deletion | Information is removed according to retention rules |

The lifecycle should be defined according to the organization's operational and compliance requirements.

## 4. Why Versioning Matters

Versioning makes it possible to identify which version of a source or processed record is currently in use.

Consider a product guide:

```text
WR5000 User Guide

Version 1.0
    Initial publication

Version 1.1
    Updated installation instructions

Version 1.2
    Revised network configuration procedures
```

If the knowledge base does not track versions, it may contain chunks from multiple releases.

A user might retrieve an old procedure even though a newer version is available.

Versioning helps prevent this problem by associating derived knowledge with a specific source version.

### 4.1 Benefits of Versioning

- Preserves historical information.
- Supports change tracking.
- Helps identify outdated content.
- Enables rollback when necessary.
- Supports audit and compliance requirements.
- Makes processing changes traceable.
- Helps diagnose differences in retrieval results.

## 5. Types of Versioning

Versioning applies to more than original documents.

A knowledge system should consider several related version types.

### 5.1 Source Document Versioning

Tracks changes to the original source.

Example:

```json
{
  "document_id": "doc_001",
  "document_version": "1.2",
  "source_file": "WR5000_User_Guide.pdf",
  "status": "active"
}
```

The source version should come from the authoritative document when available.

If the source does not provide a version number, the system may maintain its own internal revision identifier.

### 5.2 Processing Versioning

Tracks the software and configuration used to transform source content.

For example:

```json
{
  "parser_version": "2.1.0",
  "cleaning_config_version": "1.3",
  "chunking_config_version": "2.0"
}
```

Why does this matter?

The same source document may produce different output when:

- A parser is upgraded.
- Cleaning rules change.
- Chunk sizes are modified.
- Table extraction behavior improves.
- Metadata schemas are revised.

Without processing version information, it can be difficult to explain why two processing runs produced different chunks.

### 5.3 Embedding Model Versioning

Tracks the model used to generate vector embeddings.

Example:

```json
{
  "embedding_model": "embedding-model-a",
  "model_revision": "2026-09",
  "vector_dimensions": 1536
}
```

When an embedding model changes, the new vectors may occupy a different vector space.

The system should generally regenerate document embeddings using the new model and ensure that query embeddings use the compatible model.

### 5.4 Metadata Schema Versioning

Metadata structures may evolve over time.

For example:

Version 1:

```json
{
  "document_id": "doc_001",
  "title": "WR5000 User Guide",
  "language": "en"
}
```

Version 2:

```json
{
  "document_id": "doc_001",
  "title": "WR5000 User Guide",
  "language": "en",
  "product_model": "WR5000",
  "document_type": "User Guide"
}
```

Schema versioning helps applications interpret records correctly when fields are added, renamed, or changed.

## 6. Document Change Detection

Before updating a knowledge base, the system needs to determine whether a source has changed.

Common methods include:

### 6.1 File Modification Time

The system checks the file's last modified timestamp.

```python
from pathlib import Path

file_path = Path("WR5000_User_Guide.pdf")

print(file_path.stat().st_mtime)
```

Advantages:

- Simple to implement.
- Low processing cost.

Limitations:

- Timestamps may change without content changes.
- Some systems preserve timestamps during file copying.
- Remote sources may not provide reliable modification times.

### 6.2 File Size

The system compares the current file size with the previously recorded size.

Advantages:

- Easy to implement.
- Useful as a basic change indicator.

Limitations:

- Different content can have the same file size.
- A file may change without a significant size difference.

### 6.3 Content Hash

A content hash identifies changes based on file contents.

Example:

```python
import hashlib


def calculate_file_hash(file_path):
    sha256 = hashlib.sha256()

    with open(file_path, "rb") as file:
        for block in iter(
            lambda: file.read(8192),
            b""
        ):
            sha256.update(block)

    return sha256.hexdigest()
```

If the hash changes, the file content has changed.

Advantages:

- Detects content changes reliably for practical purposes.
- Does not depend on file timestamps.
- Useful for duplicate detection.

Limitations:

- The file must be read to calculate the hash.
- Any byte-level change produces a different hash, even if the extracted knowledge remains equivalent.

### 6.4 Source-System Version Identifiers

Some content management systems and APIs provide:

- Revision numbers.
- ETags.
- Version IDs.
- Update timestamps.
- Change notifications.

These identifiers can be used to detect changes without downloading and comparing every source file.

A robust system may combine source-provided identifiers with content hashes.

## 7. Incremental Updates

Incremental updates process only affected documents or records.

Instead of rebuilding the entire knowledge base, the system identifies changed sources and updates their derived knowledge.

### 7.1 Incremental Update Workflow

```mermaid
flowchart TD
    A[Detect Source Changes] --> B{Change Type}
    B -->|New| C[Create New Record]
    B -->|Updated| D[Reprocess Document]
    B -->|Deleted| E[Mark for Retirement]
    C --> F[Generate Chunks]
    D --> F
    F --> G[Generate Metadata and Embeddings]
    G --> H[Update Indexes]
    H --> I[Validate]
    I --> J[Publish New Version]
    E --> K[Remove from Active Retrieval]
```

The workflow should update only the affected document and its derived records whenever possible.

### 7.2 Updating a Document

Suppose a user guide changes from version 1.1 to version 1.2.

The system should:

1. Detect the source change.
2. Retrieve the updated document.
3. Record the new source version.
4. Re-extract the content.
5. Regenerate affected chunks.
6. Update metadata.
7. Generate new embeddings.
8. Update keyword and vector indexes.
9. Validate the new records.
10. Make the new version active.

The system should preserve enough information to identify which chunks belong to version 1.1 and which belong to version 1.2.

### 7.3 Handling Deleted Documents

Deletion requires special attention.

If a document is removed from its source system, its old chunks may remain searchable unless they are explicitly retired or deleted.

A deletion workflow should:

- Identify the affected document.
- Stop returning its content in active retrieval.
- Remove or deactivate associated chunks.
- Remove associated embeddings from active indexes.
- Update metadata and document status.
- Record the deletion event.
- Apply retention policies to historical records.

Deleting the source file alone does not automatically remove its derived data from every database or index.

## 8. Reprocessing and Re-indexing

Reprocessing means running source content through one or more pipeline stages again.

Re-indexing means updating searchable indexes to reflect the latest records or processing results.

These operations are related but not identical.

### 8.1 When Is Reprocessing Necessary?

Reprocessing may be required when:

- The original document changes.
- A parser bug is fixed.
- OCR quality improves.
- Cleaning rules change.
- Chunking strategies are revised.
- Metadata extraction logic changes.
- The source format changes.

### 8.2 When Is Re-indexing Necessary?

Re-indexing may be required when:

- New chunks are created.
- Existing records are updated.
- Records are deleted or retired.
- Search fields change.
- Index configuration changes.
- A new embedding model is introduced.

Some databases update indexes automatically when records change. However, the knowledge pipeline still needs to ensure that the correct records are supplied.

### 8.3 Full vs. Incremental Reprocessing

| Approach | Description | Advantage | Limitation |
|---|---|---|---|
| Full reprocessing | Reprocess the entire collection | Consistent rebuild | Expensive for large collections |
| Incremental reprocessing | Reprocess affected records | Efficient updates | Requires accurate change detection |
| Selective reprocessing | Reprocess records affected by a specific configuration change | Limits unnecessary work | Requires dependency tracking |

For example, changing the embedding model may require regenerating all embeddings, but it may not require re-extracting every PDF if the existing cleaned chunks are still valid.

This distinction can significantly reduce processing costs.

## 9. Embedding Model Migration

Embedding model migration is an important lifecycle operation.

Suppose a knowledge base uses Model A and needs to migrate to Model B.

The system should not simply replace query embeddings while keeping old document embeddings.

The vectors may represent content in incompatible spaces.

### 9.1 Migration Workflow

```mermaid
flowchart TD
    A[Current Knowledge Base] --> B[Existing Chunks]
    B --> C[Generate Model B Embeddings]
    C --> D[Build New Vector Index]
    D --> E[Run Retrieval Evaluation]
    E --> F{Quality Acceptable?}
    F -->|No| G[Investigate and Tune]
    G --> C
    F -->|Yes| H[Switch Retrieval to New Index]
    H --> I[Monitor New System]
    I --> J[Retire Old Index]
```

### 9.2 Recommended Migration Steps

1. Record the current model and index configuration.
2. Preserve the existing vector index.
3. Generate new embeddings using the target model.
4. Build a separate index for the new vectors.
5. Evaluate retrieval quality using a representative test dataset.
6. Compare latency, cost, and resource usage.
7. Switch the application to the new index.
8. Monitor production behavior.
9. Retire the old index after successful migration.

Using a separate index allows the system to compare old and new configurations without disrupting current retrieval.

## 10. Knowledge Retirement and Archiving

Not all outdated knowledge needs to be permanently deleted.

Some information should be retained for historical or audit purposes.

For example:

- An old product manual may be needed for legacy product support.
- A previous policy version may be needed for compliance review.
- A retired procedure may be required to understand historical decisions.

A lifecycle policy can distinguish between active, archived, and deleted records.

Example:

```json
{
  "document_id": "doc_001",
  "document_version": "1.2",
  "status": "archived",
  "archived_at": "2026-10-01T00:00:00Z",
  "retention_until": "2029-10-01T00:00:00Z"
}
```

The exact retention period should follow organizational and legal requirements.

Archived content should not automatically remain available to normal user searches.

Retrieval filters should distinguish active knowledge from historical records.

## 11. Data Lineage and Audit History

Data lineage records how information moves through a knowledge pipeline and how derived records relate to their sources.

For example:

```mermaid
flowchart TD
    A[Source Document v1.2] --> B[Parser v2.1]
    B --> C[Cleaned Content]
    C --> D[Chunking Config v2.0]
    D --> E[Chunks]
    E --> F[Embedding Model B]
    F --> G[Vector Index v2]
```

A lineage record can include:

- Source document ID and version.
- Source file hash.
- Processing timestamp.
- Parser version.
- Cleaning configuration.
- Chunking configuration.
- Metadata schema version.
- Embedding model and revision.
- Index version.
- Pipeline execution ID.

This information helps answer questions such as:

- Which source produced this chunk?
- Which parser generated the extracted text?
- Which embedding model created this vector?
- Why did a document's search results change?
- Which pipeline execution introduced an error?

### 11.1 Example Lineage Record

```json
{
  "chunk_id": "chunk_001",
  "document_id": "doc_001",
  "document_version": "1.2",
  "source_hash": "sha256-example",
  "parser_version": "2.1.0",
  "chunking_version": "2.0",
  "metadata_schema_version": "1.3",
  "embedding_model": "model-b",
  "pipeline_run_id": "run_20261001_001"
}
```

The example illustrates the structure. A production system should store actual hashes, version identifiers, and execution IDs.

## 12. Practical Implementation

### 12.1 Maintain a Document Registry

A document registry records the current processing state of each source.

Example SQL:

```sql
CREATE TABLE document_registry (
    document_id TEXT PRIMARY KEY,
    source_path TEXT NOT NULL,
    source_hash TEXT,
    document_version TEXT,
    processing_status TEXT,
    last_processed_at TEXT
);
```

This table can be used to identify which documents require processing.

### 12.2 Detect Changed Files

```python
from pathlib import Path
import hashlib
import sqlite3


def calculate_hash(file_path):
    sha256 = hashlib.sha256()

    with open(file_path, "rb") as file:
        for block in iter(
            lambda: file.read(8192),
            b""
        ):
            sha256.update(block)

    return sha256.hexdigest()


def get_previous_hash(connection, document_id):
    cursor = connection.cursor()

    cursor.execute(
        """
        SELECT source_hash
        FROM document_registry
        WHERE document_id = ?
        """,
        (document_id,)
    )

    result = cursor.fetchone()

    return result[0] if result else None


def detect_change(file_path, connection):
    document_id = file_path.stem
    current_hash = calculate_hash(file_path)

    previous_hash = get_previous_hash(
        connection,
        document_id
    )

    if previous_hash is None:
        return "new", current_hash

    if previous_hash != current_hash:
        return "updated", current_hash

    return "unchanged", current_hash
```

This example demonstrates hash-based change detection. It does not yet implement the complete update, publication, and retirement workflow.

### 12.3 Record a Successful Processing Result

After processing and validation succeed, update the registry.

```python
def record_success(
    connection,
    document_id,
    source_path,
    source_hash,
    version
):
    cursor = connection.cursor()

    cursor.execute(
        """
        INSERT INTO document_registry (
            document_id,
            source_path,
            source_hash,
            document_version,
            processing_status,
            last_processed_at
        )
        VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
        ON CONFLICT(document_id)
        DO UPDATE SET
            source_path = excluded.source_path,
            source_hash = excluded.source_hash,
            document_version = excluded.document_version,
            processing_status = excluded.processing_status,
            last_processed_at = CURRENT_TIMESTAMP
        """,
        (
            document_id,
            source_path,
            source_hash,
            version,
            "processed"
        )
    )

    connection.commit()
```

The registry should be updated only after the relevant processing and validation stages have succeeded.

For production systems, the workflow should also record failed attempts and preserve the previously active version until the replacement is ready.

## 13. Safe Publication Strategies

Updating a knowledge base can temporarily create inconsistent data if old and new records are mixed.

A safer approach is to prepare new records separately and activate them only after validation.

### 13.1 Staged Publication

```mermaid
flowchart TD
    A[New Source Version] --> B[Process into Staging Area]
    B --> C[Generate Chunks and Embeddings]
    C --> D[Validate New Records]
    D --> E{Validation Passed?}
    E -->|No| F[Keep Current Version Active]
    E -->|Yes| G[Activate New Version]
    G --> H[Retire Previous Version]
```

This approach prevents incomplete new data from becoming visible to users.

### 13.2 Atomic Switching

Where supported, the system can build a new index or collection and then switch the application's active reference.

For example:

```text
Current index:
knowledge_v1

New index:
knowledge_v2

After validation:
active_index = knowledge_v2
```

The old index can be retained temporarily for rollback.

This is especially useful for embedding model migrations and large-scale re-indexing operations.

## 14. Common Challenges

### 14.1 Updating Only Part of a Document

A small source change may affect several chunks because chunk boundaries can shift.

The system must determine whether it can update only affected sections or whether the complete document needs reprocessing.

### 14.2 Stale Derived Data

A source document may be updated while its old chunks and embeddings remain active.

Use document-version tracking and staged publication.

### 14.3 Incompatible Embeddings

New query embeddings may not be compatible with vectors generated by an older model.

Maintain model identifiers and rebuild the vector index when required.

### 14.4 Accidental Deletion

Deleting a source may remove information that is still needed for historical or audit purposes.

Separate archival, retirement, and permanent deletion policies.

### 14.5 Incomplete Version History

If processing configurations are not recorded, it becomes difficult to reproduce previous results.

Track source, parser, chunking, metadata, and embedding versions.

### 14.6 Migration Downtime

Rebuilding a large index may affect search availability.

Use staging indexes, background processing, evaluation, and controlled switching.

### 14.7 Unclear Ownership

Without clear ownership, outdated content may remain active indefinitely.

Assign responsibility for source maintenance, approval, archival, and retention.

## 15. Key Takeaways

- Knowledge is continuously created, updated, archived, and retired.
- Versioning applies to source documents, processing configurations, metadata schemas, and embedding models.
- Content hashes and source-system identifiers help detect changes.
- Incremental processing avoids unnecessary full rebuilds.
- Reprocessing and re-indexing solve different problems.
- Embedding model migrations generally require regenerating document vectors.
- Archived content should be separated from active retrieval.
- Data lineage makes processed knowledge traceable.
- Staged publication reduces the risk of exposing incomplete updates.
- Lifecycle policies help maintain a reliable and maintainable knowledge base.

## 16. Further Reading

- [DVC Documentation — Data Version Control](https://dvc.org/doc)
- [MLflow Documentation](https://mlflow.org/docs/latest/index.html)
- [LakeFS Documentation](https://docs.lakefs.io/)
- [Delta Lake Documentation](https://docs.delta.io/)
- [Apache Iceberg Documentation](https://iceberg.apache.org/docs/latest/)
- [OpenLineage Documentation](https://openlineage.io/docs/)
- [Git Documentation](https://git-scm.com/doc)

