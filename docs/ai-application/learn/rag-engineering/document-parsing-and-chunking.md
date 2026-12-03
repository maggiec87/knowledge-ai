---
title: Document Parsing and Chunking
sidebar_position: 3
---

# Document Parsing and Chunking

## 1. Overview

A RAG system can only retrieve information that has been successfully processed and indexed.

Before documents can be converted into embeddings, their content must be extracted, cleaned, structured, and divided into smaller units.

This process involves two important operations:

- **Document Parsing:** Extracting usable content from source files.
- **Chunking:** Dividing the extracted content into smaller segments for indexing and retrieval.

These operations have a direct impact on retrieval quality.

For example, a product User Guide may contain paragraphs, tables, headings, screenshots, diagrams, and configuration instructions. Simply extracting all text as one long string may destroy important relationships between these elements.

Similarly, splitting the extracted text into arbitrary character sequences may separate a warning from the procedure it describes.

A good parsing and chunking strategy preserves meaningful information and makes it easier for the retrieval system to find the right content.

## 2. Learning Objectives

By the end of this lesson, you should be able to:

- Explain the role of document parsing in a RAG pipeline.
- Identify common document formats and parsing methods.
- Understand the challenges of parsing PDFs and structured documents.
- Explain why chunking is necessary.
- Compare common chunking strategies.
- Understand chunk size and overlap.
- Design metadata for document chunks.
- Implement a basic text chunking workflow in Python.

## 3. Document Parsing

### 3.1 What Is Document Parsing?

Document parsing is the process of extracting information from source documents and converting it into a structured representation that an application can process.

A source document may contain multiple content types:

- Plain text
- Headings
- Paragraphs
- Tables
- Lists
- Images
- Captions
- Hyperlinks
- Metadata

The parser attempts to extract these elements while preserving their structure and relationships.

For example, the following PDF content:

```text
4.2 Firmware Upgrade

1. Log in to the web interface.
2. Navigate to System > Firmware Upgrade.
3. Select the firmware file.
4. Click Upgrade.
```

Could be represented internally as:

```python
{
    "title": "Firmware Upgrade",
    "section": "4.2",
    "content": [
        "Log in to the web interface.",
        "Navigate to System > Firmware Upgrade.",
        "Select the firmware file.",
        "Click Upgrade."
    ]
}
```

The structured representation makes it easier to create meaningful chunks and preserve section information.

### 3.2 Common Document Formats

Different formats require different parsing methods.

| Format | Typical Parsing Method | Common Challenge |
|---|---|---|
| PDF | PDF text extraction or document parser | Complex layouts and scanned pages |
| DOCX | Word document parser | Tables and formatting |
| HTML | HTML parser | Navigation, advertisements, and irrelevant elements |
| Markdown | Markdown parser or text loader | Heading and code-block structure |
| CSV | CSV reader | Rows and column relationships |
| XLSX | Spreadsheet parser | Multiple sheets and merged cells |
| PPTX | Presentation parser | Text distributed across slides |
| Images | OCR or vision-based extraction | Recognition accuracy and layout |

A single RAG application may need multiple parsers because its knowledge sources can use different formats.

### 3.3 PDF Parsing

PDF is common in technical documentation, but it can be difficult to parse reliably.

A PDF may contain:

- Selectable text
- Scanned images
- Multi-column layouts
- Tables
- Diagrams
- Screenshots
- Headers and footers
- Page numbers

There are two broad approaches to PDF extraction.

**Text-based extraction**

This approach extracts text directly from the PDF's text layer.

It is usually efficient when the PDF contains selectable text.

Common Python libraries include:

- [PyMuPDF](https://pymupdf.readthedocs.io/)
- [pypdf](https://pypdf.readthedocs.io/)
- [pdfplumber](https://github.com/jsvine/pdfplumber)

**OCR-based extraction**

OCR stands for Optical Character Recognition.

It converts text inside images or scanned pages into machine-readable text.

OCR is useful when a PDF consists of scanned pages or screenshots.

However, OCR can introduce errors, especially with:

- Small text
- Low-resolution images
- Complex tables
- Technical symbols
- Similar-looking characters
- Multiple languages

A robust pipeline may combine text extraction and OCR.

### 3.4 HTML and Markdown Parsing

HTML and Markdown are common sources for online documentation.

HTML pages may contain both useful content and unrelated elements, such as:

- Navigation menus
- Sidebars
- Footer links
- Search forms
- Advertisements
- Cookie notices

A parser should focus on the main article content.

Markdown is generally easier to process because its structure is explicit.

For example:

```markdown
# Firmware Upgrade

## Before You Start

Make sure the router has a stable power supply.

## Upgrade Steps

1. Log in to the web interface.
2. Navigate to System > Firmware Upgrade.
3. Upload the firmware file.
```

A Markdown parser can preserve headings, lists, and code blocks.

This structure is particularly useful for technical knowledge bases.

## 4. Parsing Quality and Structure Preservation

### 4.1 Why Structure Matters

Consider the following table in a product guide:

| LED | Status | Description |
|---|---|---|
| Power | Solid | The device is powered on |
| Power | Off | The device is powered off |
| Internet | Solid | Internet connection is available |
| Internet | Blinking | Data is being transmitted |

If the parser extracts the table as disconnected text fragments, the relationship between each LED, status, and description may be lost.

The resulting text might look like this:

```text
Power
Solid
Off
Internet
Solid
Blinking
The device is powered on
The device is powered off
Internet connection is available
Data is being transmitted
```

This representation is difficult for both retrieval systems and LLMs to interpret reliably.

A better representation preserves each row:

```text
LED: Power
Status: Solid
Description: The device is powered on.

LED: Power
Status: Off
Description: The device is powered off.

LED: Internet
Status: Solid
Description: Internet connection is available.

LED: Internet
Status: Blinking
Description: Data is being transmitted.
```

The second representation is more useful because each record retains its semantic relationships.

### 4.2 Preserve Headings and Section Context

A paragraph may not be meaningful without its parent heading.

For example:

```text
Press and hold the button for 5 seconds.
```

This instruction is ambiguous.

A better representation includes its section context:

```text
Section: Restore Factory Settings

To restore the router to factory settings,
press and hold the Reset button for 5 seconds.
```

The section heading provides important context for retrieval and generation.

### 4.3 Remove Irrelevant Content

Document parsing may extract information that is not useful for answering questions.

Examples include:

- Repeated page headers
- Repeated page footers
- Copyright notices on every page
- Navigation labels
- Empty text blocks
- Decorative text
- Duplicate content

Removing irrelevant content can improve retrieval quality.

However, cleaning should be conservative.

Do not remove warnings, safety information, version numbers, product names, or technical identifiers simply because they appear frequently.

## 5. What Is Chunking?

### 5.1 Definition

Chunking is the process of splitting a document into smaller pieces of text.

Each piece is called a chunk.

Instead of embedding an entire 100-page User Guide as one large unit, the system divides it into smaller sections.

For example:

```text
WR3000_User_Guide.pdf

Chunk 1: Product Overview
Chunk 2: Package Contents
Chunk 3: Hardware Installation
Chunk 4: Web Interface Login
Chunk 5: Internet Configuration
Chunk 6: Wireless Settings
Chunk 7: Firmware Upgrade
Chunk 8: Factory Reset
```

Each chunk can be embedded and indexed separately.

When a user asks a question, the retriever can return only the relevant sections instead of the entire document.

### 5.2 Why Is Chunking Necessary?

Chunking provides several benefits.

**More precise retrieval**

The system can retrieve a specific procedure instead of an entire document.

**Lower token consumption**

Only relevant content needs to be added to the LLM prompt.

**Better semantic representation**

A focused chunk can represent a more coherent topic than a very long document.

**Improved metadata management**

Each chunk can retain its own section, page, product, and document information.

**More flexible indexing**

Documents can be updated or reprocessed at the chunk level.

However, chunking also introduces a trade-off.

If chunks are too small, they may lose important context. If they are too large, retrieval may return unnecessary information.

## 6. Common Chunking Strategies

### 6.1 Fixed-Size Chunking

Fixed-size chunking divides text into segments based on a specified number of characters or tokens.

Example:

```text
Document:
ABCDEFGHIJKLMNOPQRSTUVWXYZ

Chunk Size: 8 characters

Chunk 1: ABCDEFGH
Chunk 2: IJKLMNOP
Chunk 3: QRSTUVWX
Chunk 4: YZ
```

Advantages:

- Easy to implement.
- Predictable chunk sizes.
- Simple to control.
- Useful for initial experiments.

Disadvantages:

- May split sentences.
- May separate headings from content.
- May divide a procedure in the middle.
- Does not understand document structure.

Fixed-size chunking is a useful baseline, but it is not always suitable for technical documentation.

### 6.2 Recursive Character Chunking

Recursive chunking attempts to split text using increasingly smaller separators.

A typical priority might be:

1. Section breaks
2. Paragraph breaks
3. Line breaks
4. Sentence boundaries
5. Spaces
6. Individual characters

The goal is to preserve larger semantic units whenever possible.

For example, if a section is too large, the algorithm tries to split it into paragraphs. If a paragraph is still too large, it tries to split it into sentences.

Advantages:

- More likely to preserve natural text boundaries.
- Works with many document types.
- Flexible and easy to configure.

Disadvantages:

- Does not fully understand semantic meaning.
- May still split related information.
- Requires suitable separators for different languages and formats.

### 6.3 Semantic Chunking

Semantic chunking uses the meaning of the content to determine where to split.

It may analyze sentence embeddings or semantic similarity between adjacent sentences.

When the topic changes significantly, the algorithm may start a new chunk.

Example:

```text
Paragraph A:
The router supports multiple WAN connection types.
Users can configure DHCP, Static IP, or PPPoE.

Paragraph B:
The router also supports VPN client connections.
Users can configure VPN protocols in the VPN section.
```

These paragraphs describe different topics and may be stored as separate chunks.

Advantages:

- Can preserve topic coherence.
- May improve retrieval for complex documents.
- Adapts to changes in content structure.

Disadvantages:

- More computationally expensive.
- Requires additional logic or models.
- More difficult to tune and evaluate.

Semantic chunking is not automatically better than simpler methods. Its value should be measured against the actual retrieval task.

### 6.4 Structure-Based Chunking

Structure-based chunking uses the organization of the source document.

Examples include:

- Markdown headings
- HTML sections
- PDF headings
- Word heading styles
- Table boundaries
- FAQ question-and-answer pairs

For technical documentation, structure-based chunking is often a strong starting point.

Example:

```markdown
# Wireless Settings

## Configure the SSID

Open Wireless Settings and enter the network name.

## Configure the Password

Enter a password for the wireless network.

## Configure the Security Mode

Select a supported wireless security mode.
```

A structure-aware parser can create separate chunks for each subsection while retaining the parent heading.

This helps the retrieval system identify the topic of each chunk.

### 6.5 Comparison of Chunking Strategies

| Strategy | Main Principle | Advantages | Limitations |
|---|---|---|---|
| Fixed-size | Split by character or token count | Simple and predictable | May break semantic units |
| Recursive | Split using hierarchical separators | Preserves natural boundaries better | Does not understand meaning deeply |
| Semantic | Split based on meaning | Can preserve topic coherence | More complex and computationally expensive |
| Structure-based | Split according to document structure | Preserves headings and sections | Depends on source structure quality |

A practical system may combine multiple approaches.

For example, it can first split a Markdown document by headings and then apply recursive chunking to sections that remain too large.

## 7. Chunk Size and Overlap

Two important chunking parameters are chunk size and overlap.

### 7.1 Chunk Size

Chunk size defines how much content is included in each chunk.

It can be measured in:

- Characters
- Words
- Tokens

Token-based measurement is generally more useful for LLM applications because model context limits are based on tokens.

Example:

```text
Chunk Size: 500 tokens

Chunk 1: Tokens 1–500
Chunk 2: Tokens 501–1000
Chunk 3: Tokens 1001–1500
```

The appropriate size depends on the content and retrieval task.

| Chunk Size | Potential Advantages | Potential Disadvantages |
|---|---|---|
| Small | Focused retrieval and less irrelevant content | May lack context |
| Medium | Balances focus and context | Requires tuning |
| Large | Preserves more surrounding information | May include irrelevant content and consume more tokens |

There is no universally optimal chunk size.

For technical documentation, a configuration procedure, troubleshooting item, or FAQ answer may be a better chunking unit than an arbitrary number of characters.

### 7.2 Chunk Overlap

Chunk overlap means that part of one chunk is repeated in the next chunk.

For example:

```text
Chunk 1:
Tokens 1–500

Chunk 2:
Tokens 450–950

Chunk 3:
Tokens 900–1400
```

The overlapping regions help preserve information that crosses chunk boundaries.

Advantages:

- Reduces the chance of losing context at boundaries.
- Helps preserve sentences or paragraphs split between chunks.
- Can improve retrieval when relevant information spans adjacent sections.

Disadvantages:

- Increases storage requirements.
- Creates repeated content.
- May return duplicate or highly similar results.
- Can increase prompt token usage.

Overlap should be used carefully. Excessive overlap may create more problems than it solves.

## 8. Metadata and Chunk Relationships

Chunk text alone is often insufficient.

Each chunk should retain metadata describing its source and context.

Example:

```python
chunk = {
    "id": "wr3000-firmware-001",
    "text": (
        "Log in to the web interface. "
        "Navigate to System > Firmware Upgrade. "
        "Select the firmware file and click Upgrade."
    ),
    "metadata": {
        "document_id": "wr3000-user-guide-v1",
        "document_title": "WR3000 User Guide",
        "product_model": "WR3000",
        "document_type": "user_guide",
        "section": "Firmware Upgrade",
        "page": 45,
        "version": "1.0"
    }
}
```

Metadata supports:

- Product-specific filtering
- Source citations
- Version management
- Document updates
- Access control
- Search result display

### 8.1 Parent-Child Chunking

Some systems use a parent-child structure.

A parent chunk contains a larger section, while child chunks contain smaller searchable units.

Example:

```text
Parent:
Section 4 — Network Configuration

    Child 1:
    Configure WAN Connection

    Child 2:
    Configure LAN Settings

    Child 3:
    Configure VLAN

    Child 4:
    Configure VPN
```

The system searches using smaller child chunks but may provide the larger parent section to the LLM.

This approach combines focused retrieval with broader context.

### 8.2 Document and Chunk Identifiers

A chunk should have a stable identifier.

This makes it possible to:

- Trace a result to its source.
- Update or delete chunks.
- Detect duplicates.
- Maintain document versions.
- Link citations to original files.

A useful identifier may combine a document ID and a chunk sequence number.

Example:

```text
wr3000-user-guide-v1-chunk-0042
```

Avoid relying only on a chunk's position if documents are frequently updated. Inserting new content may change subsequent positions.

## 9. A Basic Python Chunking Example

The following example demonstrates fixed-size character chunking with overlap.

It is intended for learning. A production application should consider token-based limits and document structure.

### 9.1 Create a Chunking Function

```python
def split_text(
    text: str,
    chunk_size: int = 500,
    overlap: int = 50
) -> list[str]:

    if chunk_size <= 0:
        raise ValueError("chunk_size must be positive")

    if overlap < 0 or overlap >= chunk_size:
        raise ValueError(
            "overlap must be non-negative and smaller than chunk_size"
        )

    chunks = []
    start = 0

    while start < len(text):
        end = start + chunk_size

        chunk = text[start:end].strip()

        if chunk:
            chunks.append(chunk)

        start += chunk_size - overlap

    return chunks
```

### 9.2 Test the Function

```python
sample_text = """
Retrieval-Augmented Generation connects an LLM
to an external knowledge source.

The application retrieves relevant information
and includes it in the model prompt.

The model then generates an answer based on
the retrieved context.
"""

chunks = split_text(
    sample_text,
    chunk_size=100,
    overlap=20
)

for index, chunk in enumerate(chunks, start=1):
    print(f"Chunk {index}:")
    print(chunk)
    print()
```

### 9.3 Add Metadata

```python
def create_chunk_records(
    chunks: list[str],
    document_id: str,
    source: str,
    product_model: str
) -> list[dict]:

    records = []

    for index, chunk in enumerate(chunks, start=1):
        records.append({
            "id": f"{document_id}-chunk-{index:04d}",
            "text": chunk,
            "metadata": {
                "document_id": document_id,
                "source": source,
                "product_model": product_model,
                "chunk_index": index
            }
        })

    return records
```

Usage:

```python
records = create_chunk_records(
    chunks=chunks,
    document_id="wr3000-user-guide-v1",
    source="WR3000_User_Guide.pdf",
    product_model="WR3000"
)

print(records[0])
```

The resulting records can later be passed to an embedding model and stored in a vector database.

## 10. Practical Chunking Strategy for Technical Documentation

For the AI Technical Support Assistant, different document types may require different strategies.

| Document Type | Recommended Starting Strategy | Important Considerations |
|---|---|---|
| User Guide | Structure-based and recursive | Preserve headings and procedures |
| QIG | Step-based or section-based | Keep installation steps together |
| FAQ | Question-and-answer pairs | Keep each question with its answer |
| Troubleshooting Article | Problem-and-solution sections | Preserve symptoms, causes, and solutions |
| Firmware Release Notes | Version-based sections | Preserve model and firmware version |
| Specification Table | Row-based or table-aware | Keep field names and values together |

These are starting points, not fixed rules.

The final strategy should be validated using representative user questions and retrieval results.

## 11. Common Parsing and Chunking Mistakes

### Mistake 1: Treating Every Document as Plain Text

This can destroy tables, headings, and relationships.

**Better approach:** Use parsers that preserve document structure where possible.

### Mistake 2: Using One Chunk Size for Everything

A long troubleshooting procedure and a short FAQ answer may need different chunking strategies.

**Better approach:** Evaluate chunking by document type and content structure.

### Mistake 3: Removing Important Metadata

Without product and version information, retrieval may return content from an incorrect model or outdated document.

**Better approach:** Preserve source, model, version, section, and page metadata.

### Mistake 4: Splitting Procedures Arbitrarily

A procedure may become incomplete if its steps are distributed across unrelated chunks.

**Better approach:** Keep logically connected steps together.

### Mistake 5: Using Excessive Overlap

Large overlaps create duplicate content and increase indexing and retrieval costs.

**Better approach:** Use only enough overlap to preserve boundary context.

### Mistake 6: Assuming Successful Extraction Means Accurate Extraction

A parser may produce text without preserving its original meaning.

**Better approach:** Inspect extracted content and compare it with the source document.

## 12. Key Takeaways

- Document parsing converts source files into usable text or structured content.
- Different file formats require different parsing methods.
- PDF parsing may require both text extraction and OCR.
- Document structure, especially headings and tables, should be preserved.
- Chunking divides large documents into smaller retrieval units.
- Fixed-size, recursive, semantic, and structure-based chunking have different trade-offs.
- Chunk size and overlap influence retrieval quality and token usage.
- Metadata allows chunks to be traced to their original documents.
- Technical documentation often benefits from structure-aware chunking.

## 13. Practical Exercises

### Exercise 1: Analyze a PDF

Choose a product User Guide.

Identify:

- Headings
- Paragraphs
- Tables
- Numbered procedures
- Warnings
- Page numbers

Determine which elements should be preserved during parsing.

### Exercise 2: Compare Chunking Strategies

Take a short technical document and split it using:

1. Fixed-size chunking
2. Recursive chunking
3. Structure-based chunking

Compare the results and identify which method preserves the document's meaning most effectively.

### Exercise 3: Design a Metadata Schema

Design metadata for chunks from a troubleshooting article.

Include:

- Document ID
- Product model
- Issue category
- Symptoms
- Possible causes
- Resolution
- Source section

### Exercise 4: Build a Simple Chunking Script

Implement the Python example and test it with a real Markdown document.

Inspect the resulting chunks and identify any sentences or procedures that have been split incorrectly.

## 14. Further Reading

- [LangChain: Text Splitters](https://docs.langchain.com/oss/python/integrations/splitters)
- [LlamaIndex: Document Management](https://docs.llamaindex.ai/)
- [PyMuPDF Documentation](https://pymupdf.readthedocs.io/)
- [pypdf Documentation](https://pypdf.readthedocs.io/)

## Next Lesson

**Lesson 4 — Embeddings and Vector Representations**

Learn how text is converted into numerical vectors and how semantic similarity makes meaning-based retrieval possible.
