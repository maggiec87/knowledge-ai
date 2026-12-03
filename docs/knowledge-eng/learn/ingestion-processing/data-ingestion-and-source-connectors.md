---
title: Data Ingestion and Source Connectors
sidebar_position: 1
---

# Data Ingestion and Source Connectors

## 1. Overview

Data ingestion is the process of collecting data from different sources and importing it into a system for further processing, storage, or analysis.

In Knowledge Engineering, data ingestion is the first operational stage of the knowledge pipeline. It connects external information sources to the processing environment and ensures that raw content can be collected in a consistent and reliable way.

However, organizations rarely store all their knowledge in one location or format. Information may be distributed across document repositories, websites, databases, cloud storage, APIs, and enterprise applications.

Source connectors provide the technical interfaces needed to access these different systems.

Together, data ingestion and source connectors establish the foundation for automated knowledge processing.

## 2. Learning Objectives

After completing this lesson, you should be able to:

- Explain what data ingestion is.
- Understand the role of source connectors.
- Identify common data ingestion methods.
- Distinguish batch, streaming, and incremental ingestion.
- Understand how connectors interact with external systems.
- Design a basic ingestion workflow for a knowledge base.

## 3. Prerequisites

You should understand:

- Common knowledge sources and data types.
- Structured, semi-structured, and unstructured data.
- The overall Knowledge Engineering Pipeline.

Basic familiarity with HTTP, APIs, databases, and file systems is helpful but not required.

## 4. Core Concepts

### 4.1 What Is Data Ingestion?

Data ingestion is the process of collecting data from one or more sources and transferring it into a target system.

In a Knowledge Engineering environment, the target system is typically a data processing pipeline or a temporary storage area where collected content can be prepared for further processing.

The ingestion process generally involves:

1. Identifying available data sources.
2. Establishing connections to those sources.
3. Retrieving or receiving data.
4. Recording source information.
5. Transferring data to the processing environment.
6. Handling ingestion errors and updates.

For example, an enterprise knowledge platform may collect:

- PDF documents from cloud storage.
- HTML pages from a company website.
- Product specifications from a database.
- Support articles through a REST API.
- Internal policies from a document management system.

The collected data is then passed to document parsing and content extraction components.

### 4.2 What Are Source Connectors?

A source connector is a software component that enables a system to communicate with an external or internal data source.

It handles the technical details of accessing and retrieving information.

A connector typically provides capabilities such as:

- Authentication.
- Connection management.
- Data retrieval.
- Pagination.
- Change detection.
- Error handling.
- Data format conversion.
- Source metadata collection.

Different sources require different connectors because their access methods and data structures vary.

For example:

| Source | Connector | Access Method |
|---|---|---|
| Local files | File system connector | File system operations |
| Google Drive | Cloud storage connector | Provider API |
| Website | Web crawler | HTTP requests |
| MySQL | Database connector | SQL queries |
| REST API | API connector | HTTP requests |
| SharePoint | Enterprise connector | Microsoft Graph API |
| S3-compatible storage | Object storage connector | S3 API |

A connector does not necessarily process or understand the meaning of the content. Its primary responsibility is to establish access and retrieve data.

Content interpretation generally happens in downstream processing components.

### 4.3 Common Data Ingestion Methods

There are three major ingestion approaches.

#### A. Batch Ingestion

Batch ingestion collects and transfers data in groups at scheduled intervals.

For example:

- Import all documents every night.
- Synchronize product specifications every six hours.
- Collect support tickets once a day.

Workflow:

```mermaid
flowchart TD
    A[Scheduled Trigger] --> B[Connect to Sources]
    B --> C[Collect Data]
    C --> D[Transfer Data]
    D --> E[Store Raw Data]
    E --> F[Start Processing]
```

Advantages:

- Simple to implement.
- Efficient for large data collections.
- Suitable for periodic updates.
- Easier to monitor and troubleshoot.

Limitations:

- Data is not immediately available.
- Large batches may require significant processing resources.
- Failed batches may delay downstream processing.

#### B. Streaming Ingestion

Streaming ingestion continuously collects data as it becomes available.

For example:

- Real-time customer support events.
- Live application logs.
- Continuous business system updates.

Workflow:

```mermaid
flowchart TD
    A[Data Source] --> B[Event Producer]
    B --> C[Message Broker]
    C --> D[Stream Consumer]
    D --> E[Data Processing]
    E --> F[Target Storage]
```

Common technologies include:

- Apache Kafka.
- Apache Pulsar.
- Amazon Kinesis.
- Google Cloud Pub/Sub.

Advantages:

- Low-latency data collection.
- Supports continuously changing information.
- Suitable for event-driven architectures.

Limitations:

- More complex infrastructure.
- Requires reliable event handling.
- Needs monitoring for message delays and processing failures.

#### C. Incremental Ingestion

Incremental ingestion collects only new or modified data instead of repeatedly importing an entire dataset.

For example:

- Detect a newly uploaded PDF.
- Identify an updated product specification.
- Retrieve database records modified since the previous synchronization.

Common techniques include:

- File modification timestamps.
- Last updated timestamps.
- Unique record identifiers.
- Content hashes.
- Database change data capture (CDC).
- API synchronization tokens.

Advantages:

- Reduces unnecessary data transfer.
- Improves synchronization efficiency.
- Reduces downstream processing costs.

Limitations:

- Requires reliable change detection.
- Deletions must also be detected and synchronized.
- Source systems may expose incomplete change information.

Incremental ingestion is particularly useful for enterprise knowledge bases that receive frequent updates.

### 4.4 Pull-Based and Push-Based Ingestion

Another way to classify ingestion is by how data enters the system.

**Pull-Based Ingestion**

The destination system actively retrieves information from the source.

Examples:

- A crawler periodically downloads web pages.
- A connector queries a database.
- A scheduled process retrieves files from cloud storage.

```mermaid
flowchart LR
    A[Ingestion System] -->|Request| B[Data Source]
    B -->|Response| A
```

**Push-Based Ingestion**

The source system sends information to the destination when an event occurs or new data becomes available.

Examples:

- A webhook sends a notification after a document is uploaded.
- An application publishes events to a message queue.
- A business system sends updated records to an ingestion endpoint.

```mermaid
flowchart LR
    A[Data Source] -->|Send Data or Event| B[Ingestion System]
```

Pull-based ingestion is useful when the destination controls synchronization schedules. Push-based ingestion is useful when the source can notify the destination about changes.

These approaches can also be combined.

### 4.5 API-Based Data Ingestion

APIs provide standardized interfaces for accessing data from applications and services.

REST APIs are particularly common in enterprise integrations.

A typical REST API request includes:

- An endpoint.
- An HTTP method.
- Authentication credentials.
- Request parameters.
- Optional request body.

Example:

```http
GET https://api.example.com/documents
Authorization: Bearer YOUR_ACCESS_TOKEN
Accept: application/json
```

A successful response might look like:

```json
{
  "documents": [
    {
      "id": "DOC-001",
      "title": "Product Installation Guide",
      "updated_at": "2026-11-20"
    },
    {
      "id": "DOC-002",
      "title": "Troubleshooting Guide",
      "updated_at": "2026-11-25"
    }
  ]
}
```

The connector retrieves the response and passes the returned records to the next processing stage.

Important considerations include:

- Authentication and authorization.
- API rate limits.
- Pagination.
- Request timeouts.
- Retry policies.
- Response validation.
- API version compatibility.

### 4.6 Authentication and Access Control

Source connectors often need credentials to access protected resources.

Common authentication methods include:

| Method | Description |
|---|---|
| API Key | A key used to identify and authorize an application |
| Basic Authentication | Username and password credentials |
| OAuth 2.0 | Token-based authorization framework |
| Bearer Token | A token included in an HTTP authorization header |
| Service Account | A dedicated identity for application access |

Credentials should not be hardcoded into source code or configuration files committed to public repositories.

Recommended practices:

- Store secrets in environment variables or secret management services.
- Apply the principle of least privilege.
- Rotate credentials regularly.
- Use encrypted communication.
- Monitor access activities.

### 4.7 Raw Data and Source Metadata

Ingestion should preserve not only the collected content but also its source information.

This information is important for traceability, access control, update detection, and troubleshooting.

Typical source metadata includes:

| Field | Description |
|---|---|
| source_id | Unique identifier for the source |
| document_id | Unique identifier for the document |
| source_type | File, API, database, website, etc. |
| source_uri | Original location or resource identifier |
| file_name | Original file name |
| content_type | MIME type or data format |
| created_at | Original creation time |
| updated_at | Last modification time |
| ingested_at | Time the content entered the system |
| checksum | Content fingerprint used for change detection |
| access_level | Access classification |

The ingestion layer should preserve the original source identity whenever possible.

This enables downstream components to identify where each knowledge item originated.

## 5. How It Works

A typical data ingestion workflow contains seven steps.

### Step 1: Source Discovery

Identify available data sources and determine how they can be accessed.

Examples:

- Document repositories.
- Databases.
- Websites.
- REST APIs.
- Enterprise applications.

### Step 2: Connector Configuration

Configure the connector with the required endpoint, credentials, access permissions, and synchronization settings.

### Step 3: Data Retrieval

Retrieve files, records, or events from the source.

Depending on the ingestion method, retrieval may happen periodically or continuously.

### Step 4: Data Validation

Check whether the received data is valid and usable.

Typical checks include:

- File accessibility.
- Supported file formats.
- Required fields.
- File size limits.
- Duplicate identifiers.
- Empty or corrupted content.

### Step 5: Raw Data Storage

Store the original content or a recoverable copy before applying transformations.

This creates a reference point for troubleshooting and reprocessing.

### Step 6: Metadata Registration

Record source identifiers, timestamps, file information, and other relevant metadata.

### Step 7: Downstream Processing

Pass the ingested content to document parsing, data cleaning, and knowledge extraction components.

## 6. Architecture & Diagrams

### 6.1 Multi-Source Ingestion Architecture

```mermaid
flowchart TD
    A[Knowledge Sources]

    A --> B[File System]
    A --> C[Databases]
    A --> D[Websites]
    A --> E[REST APIs]
    A --> F[Cloud Storage]

    B --> G[Source Connectors]
    C --> G
    D --> G
    E --> G
    F --> G

    G --> H[Ingestion Layer]
    H --> I[Validation]
    I --> J[Raw Data Storage]
    J --> K[Document Processing]
    K --> L[Knowledge Engineering Pipeline]
```

The connector layer provides source-specific access, while the ingestion layer manages the collection and transfer of data.

### 6.2 Ingestion with Change Detection

```mermaid
flowchart TD
    A[Scheduled or Event Trigger] --> B[Check Source]
    B --> C[Retrieve Source Metadata]
    C --> D{New or Modified?}

    D -->|No| E[Skip]
    D -->|Yes| F[Retrieve Content]

    F --> G[Calculate Checksum]
    G --> H[Compare with Previous Version]
    H --> I[Store New Content]
    I --> J[Register Metadata]
    J --> K[Trigger Processing]
```

Change detection helps prevent unnecessary processing.

### 6.3 Source Connector Architecture

```mermaid
flowchart TD
    A[External Data Source] --> B[Connector Interface]

    B --> C[Authentication]
    B --> D[Connection Management]
    B --> E[Data Retrieval]
    B --> F[Pagination and Synchronization]

    C --> G[Retrieved Data]
    D --> G
    E --> G
    F --> G

    G --> H[Standardized Ingestion Output]
    H --> I[Downstream Processing]
```

A standardized connector interface allows different sources to integrate with the same ingestion pipeline.

## 7. Practical Examples

### Example 1: Building a Multi-Source Document Ingestion System

Imagine a company wants to create an enterprise knowledge base from multiple information sources.

Available sources:

| Source | Connector | Ingestion Method |
|---|---|---|
| Local document folder | File system connector | Batch or incremental |
| Company website | Web crawler | Scheduled pull |
| Product database | Database connector | SQL queries or CDC |
| Support platform | REST API connector | Incremental API sync |
| Cloud document storage | Cloud storage connector | API or event-driven |

A possible workflow:

1. Configure a file system connector to scan document folders.
2. Configure a web crawler to collect approved support articles.
3. Connect to the product database and retrieve product records.
4. Use an API connector to retrieve support tickets.
5. Record metadata for each retrieved resource.
6. Store original files and raw records.
7. Trigger the document processing pipeline.

The resulting system can collect information from different platforms without requiring users to manually upload every document.

### Example 2: Implementing a Simple File Ingestion Connector with Python

The following example demonstrates how to scan a local folder, identify supported files, calculate content hashes, and register basic metadata.

```python
from pathlib import Path
import hashlib
import json
from datetime import datetime, timezone

SOURCE_DIR = Path("./documents")
SUPPORTED_EXTENSIONS = {".pdf", ".docx", ".txt", ".md"}


def calculate_checksum(file_path):
    sha256 = hashlib.sha256()

    with open(file_path, "rb") as file:
        for chunk in iter(lambda: file.read(8192), b""):
            sha256.update(chunk)

    return sha256.hexdigest()


def ingest_file(file_path):
    stat = file_path.stat()

    return {
        "document_id": calculate_checksum(file_path),
        "file_name": file_path.name,
        "file_path": str(file_path.resolve()),
        "file_type": file_path.suffix.lower(),
        "file_size": stat.st_size,
        "modified_at": datetime.fromtimestamp(
            stat.st_mtime,
            tz=timezone.utc
        ).isoformat(),
        "ingested_at": datetime.now(
            timezone.utc
        ).isoformat(),
        "checksum": calculate_checksum(file_path)
    }


def main():
    records = []

    for file_path in SOURCE_DIR.rglob("*"):
        if not file_path.is_file():
            continue

        if file_path.suffix.lower() not in SUPPORTED_EXTENSIONS:
            continue

        records.append(ingest_file(file_path))

    output = Path("./ingestion_manifest.json")

    output.write_text(
        json.dumps(records, indent=2),
        encoding="utf-8"
    )

    print(f"Ingested {len(records)} files.")
    print(f"Manifest saved to: {output}")


if __name__ == "__main__":
    main()
```

This example creates an ingestion manifest rather than extracting document content.

It demonstrates several important ingestion concepts:

- File discovery.
- Supported format filtering.
- Unique document identification.
- Checksum generation.
- Source metadata collection.
- Ingestion record creation.

In a production system, additional capabilities would be required, including error handling, duplicate detection against previous manifests, access control, and incremental synchronization.

### Example 3: API-Based Ingestion with Python

The following example demonstrates how to retrieve records from a REST API.

```python
import os
import requests

API_URL = "https://api.example.com/documents"

API_TOKEN = os.environ.get("DOCUMENT_API_TOKEN")


def fetch_documents():
    if not API_TOKEN:
        raise ValueError("DOCUMENT_API_TOKEN is not configured.")

    headers = {
        "Authorization": f"Bearer {API_TOKEN}",
        "Accept": "application/json"
    }

    response = requests.get(
        API_URL,
        headers=headers,
        timeout=30
    )

    response.raise_for_status()

    return response.json()


def main():
    data = fetch_documents()

    for document in data.get("documents", []):
        print(
            document.get("id"),
            document.get("title"),
            document.get("updated_at")
        )


if __name__ == "__main__":
    main()
```

This example assumes that the API returns a JSON object containing a `documents` array. Actual API implementations may require pagination, token refresh, rate-limit handling, and additional validation.

## 8. Common Challenges

### 8.1 Unreliable Source Connections

External services may become unavailable or respond slowly.

**Solution:** Implement connection timeouts, retry mechanisms, exponential backoff, and connection monitoring.

### 8.2 API Rate Limits

External APIs may restrict the number of requests within a given period.

**Solution:** Use pagination, request batching, rate-limit awareness, and incremental synchronization.

### 8.3 Duplicate Data

The same document may be retrieved repeatedly through different connectors.

**Solution:** Use stable document identifiers, content hashes, and deduplication rules.

### 8.4 Missing Updates and Deletions

A source may be updated or deleted without the ingestion system detecting the change.

**Solution:** Use synchronization checkpoints, change tracking, deletion events, and periodic reconciliation.

### 8.5 Authentication Failures

Credentials may expire or permissions may change.

**Solution:** Use secure credential management, token refresh mechanisms, and access monitoring.

### 8.6 Inconsistent Source Formats

Different connectors may return information in different structures.

**Solution:** Define a common ingestion output schema and normalize source metadata.

### 8.7 Large File Transfers

Large documents and media files can consume significant bandwidth and storage.

**Solution:** Use streaming downloads, file size limits, resumable transfers, and object storage.

## 9. Key Takeaways

- Data ingestion collects information from different sources and transfers it into a processing environment.
- Source connectors provide the interfaces needed to access external and internal systems.
- Batch, streaming, and incremental ingestion serve different synchronization requirements.
- Pull-based ingestion retrieves data from sources, while push-based ingestion receives data from sources.
- API authentication, pagination, rate limits, and error handling are important connector considerations.
- Source metadata and content identifiers support traceability, deduplication, and change detection.
- Reliable ingestion is the foundation of an effective Knowledge Engineering Pipeline.

## 10. Further Reading

- [Apache Airbyte](https://airbyte.com/)
- [Meltano](https://meltano.com/)
- [Apache Kafka](https://kafka.apache.org/documentation/)
- [REST API Concepts – MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [OAuth 2.0 – RFC 6749](https://datatracker.ietf.org/doc/html/rfc6749)
- [Debezium – Change Data Capture](https://debezium.io/documentation/)
- [Python Requests Documentation](https://requests.readthedocs.io/)

