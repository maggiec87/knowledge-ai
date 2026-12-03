---
title: Knowledge Storage and Indexing
sidebar_position: 1
---

# Knowledge Storage and Indexing

## 1. Overview

After documents have been ingested, processed, extracted, chunked, and enriched with metadata, the resulting knowledge must be stored in a system that supports efficient access and retrieval.

Knowledge storage determines how information is organized and persisted. Indexing determines how the system locates relevant information efficiently.

Different types of knowledge require different storage approaches. Structured records may fit naturally into relational databases, while document collections may be better suited to document databases or search engines. Vector databases are designed to store and retrieve numerical representations of content based on similarity.

A knowledge engineering system may use several storage technologies together rather than relying on a single database.

For example, an enterprise knowledge platform might use:

- Object storage for original documents.
- A relational database for document records and processing status.
- A search engine for keyword retrieval.
- A vector database for semantic retrieval.
- A graph database for relationships between entities.

The objective is to select a storage architecture that supports the system's data model, retrieval requirements, scalability, security, and maintenance needs.

## 2. Learning Objectives

By the end of this lesson, you should be able to:

- Explain the difference between knowledge storage and indexing.
- Understand common database types used in knowledge systems.
- Compare relational, document, search, vector, and graph databases.
- Understand how document and chunk records are organized.
- Explain the purpose of indexes.
- Design a basic knowledge storage architecture.
- Understand storage consistency, access control, and lifecycle management.

## 3. Core Concepts

### 3.1 Knowledge Storage

Knowledge storage is the process of persisting processed information in a system so that it can be accessed, queried, updated, and maintained.

A knowledge system may store several types of information:

| Data Type | Example | Typical Storage |
|---|---|---|
| Original files | PDF, DOCX, HTML | Object storage or file system |
| Document records | Title, version, source | Relational or document database |
| Text chunks | Extracted document segments | Document database or search index |
| Metadata | Language, product model, category | Database fields or search metadata |
| Embeddings | Numerical vectors | Vector database or vector-enabled database |
| Entity relationships | Product supports technology | Graph database or relational tables |
| Processing records | Job status, timestamps, errors | Relational database or event store |

The storage design should preserve the relationship between original documents and their derived data.

For example, a chunk should be traceable to its source document, and an embedding should be associated with the exact chunk from which it was generated.

### 3.2 Storage vs. Indexing

Storage and indexing are related but serve different purposes.

**Storage** preserves data.

**Indexing** organizes data to make retrieval more efficient.

Consider a collection of 100,000 document chunks.

Without an index, a system may need to examine many records to find relevant content. With appropriate indexes, it can narrow the search space more efficiently.

A simplified architecture:

```mermaid
flowchart TD
    A[Knowledge Records] --> B[Storage Layer]
    A --> C[Indexing Layer]
    B --> D[Persistent Data]
    C --> E[Searchable Structures]
    E --> F[Query Processing]
    F --> G[Retrieved Records]
    G --> D
```

An index is generally not a replacement for the original data. It is an additional structure that helps the database or search engine locate records.

### 3.3 Database Types

Knowledge engineering commonly uses several database categories.

#### Relational Databases

Relational databases organize data into tables containing rows and columns.

They use predefined schemas and relationships between tables.

Example:

**Documents**

| document_id | title | version |
|---|---|---|
| doc_001 | WR5000 User Guide | 1.2 |
| doc_002 | WR3000 User Guide | 1.0 |

**Chunks**

| chunk_id | document_id | section |
|---|---|---|
| chunk_001 | doc_001 | Installation |
| chunk_002 | doc_001 | Wi-Fi Settings |
| chunk_003 | doc_002 | Installation |

The `document_id` field links each chunk to its source document.

Common relational database systems include:

- PostgreSQL
- MySQL
- Microsoft SQL Server
- SQLite

Advantages:

- Strong support for structured data.
- Transactions and consistency controls.
- Relationships and joins.
- Mature query languages.
- Well-established access-control features.

Limitations:

- Complex or frequently changing document structures may require careful schema design.
- Large-scale unstructured content retrieval may require additional search infrastructure.
- Traditional relational indexes are not designed to solve every semantic retrieval problem.

Relational databases are particularly useful for document registries, metadata, permissions, processing records, and structured knowledge.

#### Document Databases

Document databases store records as flexible documents, often represented using JSON-like structures.

Example:

```json
{
  "document_id": "doc_001",
  "title": "WR5000 User Guide",
  "metadata": {
    "product_model": "WR5000",
    "version": "1.2",
    "language": "en"
  },
  "sections": [
    {
      "title": "Installation",
      "content": "Connect the router to the modem."
    }
  ]
}
```

Common examples include:

- MongoDB
- Couchbase
- Azure Cosmos DB

Advantages:

- Flexible data structures.
- Natural representation of nested metadata.
- Useful for application records and document-oriented content.
- Easier schema evolution for some workloads.

Limitations:

- Complex relationships may require additional modeling.
- Data consistency and transaction behavior vary by system.
- Full-text and vector retrieval capabilities depend on the database.

#### Search Engines

Search engines are designed to index content and retrieve records based on queries.

Common examples include:

- Elasticsearch
- OpenSearch
- Apache Solr

They commonly support:

- Full-text search.
- Inverted indexes.
- Field-based filtering.
- Relevance scoring.
- Faceted search.
- Some forms of vector search, depending on the product and configuration.

Search engines are useful when users need to search across large document collections using words, phrases, filters, and relevance ranking.

#### Vector Databases

Vector databases store numerical vectors, usually generated by embedding models.

They support similarity search, which helps retrieve content based on semantic relationships rather than exact keyword matches.

Examples include:

- Milvus
- Weaviate
- Qdrant
- Pinecone

Vector databases are covered in detail in the next lesson.

#### Graph Databases

Graph databases represent entities as nodes and relationships as edges.

For example:

```mermaid
flowchart LR
    A[Cudy] -->|manufactures| B[WR5000]
    B -->|supports| C[Wi-Fi 7]
    B -->|supports| D[EasyMesh]
```

Common graph database technologies include:

- Neo4j
- Amazon Neptune
- ArangoDB

Graph databases are useful when relationships are central to the application's queries.

Examples include:

- Product compatibility analysis.
- Organizational knowledge discovery.
- Supply chain relationships.
- Entity relationship exploration.

### 3.4 Comparing Storage Technologies

| Technology | Data Model | Main Strength | Typical Knowledge Use |
|---|---|---|---|
| Relational database | Tables and relations | Structured data and transactions | Metadata, permissions, records |
| Document database | JSON-like documents | Flexible document structures | Document and application records |
| Search engine | Search indexes | Full-text retrieval | Keyword and filtered search |
| Vector database | Numerical vectors | Similarity search | Semantic retrieval |
| Graph database | Nodes and edges | Relationship traversal | Connected knowledge |

These categories can overlap. For example, PostgreSQL can support relational records, full-text search, and vector search through extensions. Some search engines and document databases also support vector indexing.

The correct choice depends on workload requirements rather than database labels alone.

## 4. Designing a Knowledge Storage Architecture

A production knowledge platform often separates the storage of source files, document records, searchable chunks, and derived knowledge.

```mermaid
flowchart TD
    A[Source Documents] --> B[Object Storage]
    A --> C[Ingestion and Processing Pipeline]
    C --> D[Document Database]
    C --> E[Relational Metadata Database]
    C --> F[Search Index]
    C --> G[Vector Index]
    C --> H[Knowledge Graph]

    I[User Query] --> J[Retrieval Service]
    J --> F
    J --> G
    J --> H
    F --> K[Retrieved Knowledge]
    G --> K
    H --> K
    K --> L[Application or LLM]
```

Each component has a distinct responsibility:

| Component | Responsibility |
|---|---|
| Object storage | Preserve original files |
| Document database | Store document and chunk content |
| Relational database | Manage structured records and processing state |
| Search index | Support keyword search and filters |
| Vector index | Support semantic similarity search |
| Knowledge graph | Represent entity relationships |
| Retrieval service | Query and combine relevant knowledge |

Not every system requires all these components. A small knowledge base may use one database with multiple capabilities, while a large enterprise platform may require dedicated storage services.

## 5. Data Modeling for Knowledge Systems

A useful storage model should distinguish between documents, chunks, entities, relationships, and embeddings.

### 5.1 Document Records

A document record represents an original source.

```json
{
  "document_id": "doc_001",
  "title": "WR5000 User Guide",
  "source_file": "WR5000_User_Guide.pdf",
  "document_type": "User Guide",
  "version": "1.2",
  "status": "active",
  "created_at": "2026-08-15T08:00:00Z"
}
```

### 5.2 Chunk Records

A chunk record represents a segment extracted from a document.

```json
{
  "chunk_id": "chunk_001",
  "document_id": "doc_001",
  "content": "Connect the router to the modem.",
  "section": "Installation",
  "page": 5,
  "chunk_index": 1
}
```

### 5.3 Embedding Records

An embedding record associates a vector with its source chunk.

```json
{
  "embedding_id": "embedding_001",
  "chunk_id": "chunk_001",
  "model": "embedding-model-name",
  "dimensions": 1536,
  "vector": [0.012, -0.034, 0.056]
}
```

The vector shown is illustrative. Actual vector values are generated by an embedding model.

### 5.4 Entity and Relationship Records

Entities and relationships can be stored separately.

```json
{
  "entity_id": "product_001",
  "entity_type": "Product",
  "name": "WR5000"
}
```

```json
{
  "relationship_id": "rel_001",
  "subject_id": "product_001",
  "predicate": "supports",
  "object_id": "technology_001"
}
```

This separation makes it easier to update entities and relationships without duplicating their information across every document.

## 6. Indexing Fundamentals

### 6.1 What Is an Index?

An index is a data structure that helps a database or search system locate records without examining every stored item.

A simple analogy is a book index.

Instead of reading every page to find a topic, a reader checks the index to locate relevant pages.

Databases use different index structures for different query patterns.

### 6.2 B-Tree Indexes

B-tree indexes are widely used in relational databases.

They support efficient lookup and range queries for values such as:

- Document IDs.
- Publication dates.
- Product models.
- Version numbers.

Example SQL:

```sql
CREATE INDEX idx_documents_product_model
ON documents(product_model);
```

This creates an index on the `product_model` column.

A query can then use the index to locate documents associated with a specific model:

```sql
SELECT *
FROM documents
WHERE product_model = 'WR5000';
```

The database optimizer decides whether to use the index based on the query and data distribution.

### 6.3 Inverted Indexes

An inverted index maps terms to the documents or records that contain them.

For example:

```text
Term             Document IDs
--------------------------------
Wi-Fi            doc_001, doc_003
IPv6             doc_002, doc_003
EasyMesh         doc_001, doc_004
WAN              doc_001, doc_002
```

When a user searches for "EasyMesh", the search engine can locate documents associated with that term without scanning all document text.

Inverted indexes are the foundation of many full-text search systems.

### 6.4 Vector Indexes

Vector indexes organize numerical embeddings to support similarity search.

Instead of matching exact words, a vector search system compares the numerical representations of a query and stored content.

Common indexing approaches include:

- HNSW (Hierarchical Navigable Small World).
- IVF (Inverted File Index).
- Flat or brute-force vector search.

These approaches involve different trade-offs between search speed, memory usage, index size, and recall.

They are discussed further in Lesson 11.

### 6.5 Metadata Indexes

Metadata indexes support filtering and structured queries.

For example:

```text
product_model = WR5000
language = en
document_type = User Guide
status = active
```

A retrieval system may combine metadata filters with keyword or vector search.

This is particularly important when a knowledge base contains multiple product models, document versions, languages, or access groups.

## 7. Practical Implementation

### 7.1 Create a Simple Document Table

The following example uses SQLite, which is included with Python.

```python
import sqlite3

connection = sqlite3.connect("knowledge.db")
cursor = connection.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS documents (
    document_id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    product_model TEXT,
    version TEXT,
    language TEXT
)
""")

cursor.execute("""
INSERT OR REPLACE INTO documents
(document_id, title, product_model, version, language)
VALUES (?, ?, ?, ?, ?)
""", (
    "doc_001",
    "WR5000 User Guide",
    "WR5000",
    "1.2",
    "en"
))

connection.commit()

cursor.execute("""
SELECT document_id, title
FROM documents
WHERE product_model = ?
""", ("WR5000",))

for row in cursor.fetchall():
    print(row)

connection.close()
```

This demonstrates basic structured storage and retrieval. It is not a complete production knowledge database.

### 7.2 Create a Chunk Table

A separate table can store chunks and link them to documents.

```sql
CREATE TABLE chunks (
    chunk_id TEXT PRIMARY KEY,
    document_id TEXT NOT NULL,
    content TEXT NOT NULL,
    section TEXT,
    page INTEGER,
    chunk_index INTEGER,
    FOREIGN KEY (document_id)
        REFERENCES documents(document_id)
);
```

The foreign key establishes a relationship between a chunk and its source document.

### 7.3 Add an Index

```sql
CREATE INDEX idx_chunks_document_id
ON chunks(document_id);
```

This can improve queries that locate chunks by document ID.

To verify the query plan in SQLite:

```sql
EXPLAIN QUERY PLAN
SELECT *
FROM chunks
WHERE document_id = 'doc_001';
```

Index performance depends on table size, data distribution, query patterns, and database configuration.

## 8. Storage and Retrieval Considerations

A knowledge storage system should address more than basic database operations.

### 8.1 Consistency Between Storage and Indexes

When a document changes, its associated chunks and embeddings may also need to change.

For example:

```mermaid
flowchart TD
    A[Document Updated] --> B[Reprocess Document]
    B --> C[Generate New Chunks]
    C --> D[Generate New Embeddings]
    D --> E[Update Search Index]
    E --> F[Activate New Version]
    F --> G[Retire Old Version]
```

A system should avoid exposing inconsistent combinations of old and new content.

Versioned indexing or staged updates can help ensure that a new document version becomes searchable only when its derived records are ready.

### 8.2 Access Control

Permissions should be enforced at retrieval time, not only during document ingestion.

If a source document is restricted, its chunks and embeddings must inherit appropriate access controls.

A search result should not expose restricted content simply because the vector or keyword index is accessible.

### 8.3 Scalability

As knowledge collections grow, storage and indexing systems must handle:

- Increasing document counts.
- Larger chunk collections.
- More embedding vectors.
- Higher query volumes.
- Concurrent ingestion and retrieval.
- Index updates and rebuilds.

Possible scaling approaches include partitioning, sharding, replication, caching, and distributed search.

### 8.4 Backup and Recovery

A knowledge system should protect:

- Original source documents.
- Structured records.
- Metadata.
- Embedding and search indexes.
- Configuration and schema definitions.
- Processing and version history.

Some indexes can be rebuilt from authoritative source records, but rebuilding may require significant time and computational resources.

## 9. Common Challenges

### 9.1 Choosing Too Many Storage Technologies

Using separate databases for every data type increases operational complexity.

Start with the minimum architecture that satisfies the requirements. Add specialized storage only when a clear workload justifies it.

### 9.2 Losing Source-to-Chunk Relationships

If chunks are stored without stable document identifiers, source tracing and document updates become difficult.

Use persistent IDs and preserve parent-child relationships.

### 9.3 Stale Indexes

A document may be updated while its search index still contains old content.

Use update workflows, version tracking, and consistency checks.

### 9.4 Duplicate Records

Repeated ingestion may create duplicate documents or chunks.

Use stable identifiers, source fingerprints, and idempotent ingestion operations.

### 9.5 Uncontrolled Access

An index may contain content that users should not be able to retrieve.

Propagate permissions from the source and enforce authorization in the retrieval layer.

## 10. Key Takeaways

- Knowledge storage preserves documents, chunks, metadata, embeddings, and relationships.
- Indexing makes stored information easier to locate.
- Relational, document, search, vector, and graph databases support different workloads.
- A knowledge platform can combine multiple storage technologies.
- B-tree, inverted, metadata, and vector indexes serve different query patterns.
- Stable identifiers preserve relationships between documents and derived knowledge.
- Versioning, access control, consistency, and backup are essential operational concerns.

## 11. Further Reading

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [MongoDB Documentation](https://www.mongodb.com/docs/)
- [Elasticsearch Documentation](https://www.elastic.co/guide/index.html)
- [OpenSearch Documentation](https://docs.opensearch.org/)
- [Neo4j Documentation](https://neo4j.com/docs/)
- [SQLite Documentation](https://www.sqlite.org/docs.html)


