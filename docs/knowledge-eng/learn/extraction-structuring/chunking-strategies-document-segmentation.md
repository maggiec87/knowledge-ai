---
title: Chunking Strategies and Document Segmentation
sidebar_position: 2
---

# Chunking Strategies and Document Segmentation

## 1. Overview

Documents are often too large to process or retrieve as a single unit.

A technical manual, for example, may contain hundreds of pages covering installation, configuration, troubleshooting, specifications, and product maintenance. If an AI system retrieves the entire document for every question, it may introduce irrelevant information, consume unnecessary context, and make it harder to identify the exact passage needed.

Chunking solves this problem by dividing documents into smaller, manageable segments.

In knowledge engineering and Retrieval-Augmented Generation (RAG), chunking is a critical step between document processing and indexing.

A chunk should be large enough to preserve meaningful context but small enough to support precise retrieval.

```mermaid
flowchart TD
    A[Original Document] --> B[Document Structure Analysis]
    B --> C[Chunking Strategy]
    C --> D[Text Segments]
    D --> E[Attach Metadata]
    E --> F[Generate Embeddings]
    F --> G[Store in Index]
```

## 2. Learning Objectives

By the end of this lesson, you should be able to:

- Explain why documents need to be segmented.
- Understand common chunking strategies.
- Compare fixed-size, structural, recursive, and semantic chunking.
- Understand chunk size and overlap.
- Handle tables, code blocks, and structured documents.
- Design chunking workflows for knowledge retrieval.

## 3. Core Concepts

### 3.1 What Is a Chunk?

A chunk is a segment of a larger document that is treated as an individual unit during processing, indexing, or retrieval.

For example, a user guide may contain the following sections:

```text
Chapter 1: Introduction
Chapter 2: Hardware Installation
Chapter 3: Network Configuration
Chapter 4: Troubleshooting
```

A chunking system might divide the document into smaller segments:

```text
Chunk 1: Product Overview
Chunk 2: Package Contents
Chunk 3: Connecting the Router
Chunk 4: Configuring Internet Access
Chunk 5: Setting Up Wi-Fi
Chunk 6: Troubleshooting Connection Problems
```

Each chunk can be indexed independently while retaining information about its original document and section.

### 3.2 Why Chunking Matters

Chunking affects several aspects of a knowledge retrieval system.

| Factor | Impact |
|---|---|
| Retrieval precision | Smaller, focused chunks can reduce irrelevant matches |
| Context preservation | Larger chunks may retain more surrounding information |
| Embedding quality | Very large or mixed-topic chunks may produce less focused representations |
| Context window usage | Smaller retrieved segments consume fewer tokens |
| Index size | Smaller chunks usually produce more index entries |
| Answer generation | Chunk boundaries influence how much supporting context is available |

There is no universally optimal chunk size. The right configuration depends on the document type, retrieval method, question patterns, and model context window.

### 3.3 Chunk Size

Chunk size defines how much content is included in one segment.

It can be measured in:

- Characters.
- Words.
- Sentences.
- Tokens.

Token-based sizing is common in LLM applications because language models process tokens rather than characters or words.

For example:

```text
Chunk size: 500 tokens
Overlap: 50 tokens
```

This means that each chunk aims to contain approximately 500 tokens, with neighboring chunks sharing approximately 50 tokens.

Actual chunk lengths may vary depending on the splitting strategy and document structure.

### 3.4 Chunk Overlap

Chunk overlap is the repeated content shared between neighboring chunks.

Consider this sequence:

```text
Chunk 1: [A B C D E F]
Chunk 2:             [E F G H I J]
Chunk 3:                         [I J K L M N]
```

The overlapping content helps preserve context when an important sentence or idea appears near a chunk boundary.

Without overlap, a question may retrieve a segment that contains only half of a relevant explanation.

However, excessive overlap can:

- Increase index size.
- Create duplicate search results.
- Reduce retrieval diversity.
- Increase storage and processing costs.

Overlap should be selected based on document structure and retrieval evaluation, rather than applied automatically at a large fixed percentage.

## 4. Common Chunking Strategies

### 4.1 Fixed-Size Chunking

Fixed-size chunking divides text into segments with approximately equal lengths.

For example:

```text
Document: 2,000 tokens
Chunk size: 500 tokens
Overlap: 50 tokens

Result:
Chunk 1: Tokens 1–500
Chunk 2: Tokens 451–950
Chunk 3: Tokens 901–1400
Chunk 4: Tokens 1351–1850
Chunk 5: Remaining content
```

Advantages:

- Simple to implement.
- Predictable chunk sizes.
- Suitable for large collections of relatively uniform text.

Limitations:

- May split sentences or paragraphs.
- May separate headings from their content.
- Does not understand document meaning.

Fixed-size chunking is often a useful baseline, but it may not be sufficient for complex technical documents.

### 4.2 Sentence-Based Chunking

Sentence-based chunking uses sentence boundaries to create segments.

For example:

```text
Paragraph:
The router supports IPv6. It also supports VLAN configuration.
Users can configure these features through the web interface.

Chunks:
Chunk 1: The router supports IPv6.
Chunk 2: It also supports VLAN configuration.
Chunk 3: Users can configure these features through the web interface.
```

In practice, several sentences are usually grouped together to form a chunk of useful size.

Advantages:

- Preserves sentence boundaries.
- Reduces the risk of splitting statements.
- Useful for well-formed prose.

Limitations:

- Sentence lengths vary.
- Individual sentences may lack sufficient context.
- Sentence segmentation can be difficult for tables, code, and technical notation.

### 4.3 Paragraph-Based Chunking

Paragraph-based chunking treats each paragraph as a natural content unit.

It is useful when paragraphs contain self-contained explanations.

Advantages:

- Preserves the author's logical structure.
- Easy to implement.
- Works well for many articles and reports.

Limitations:

- Paragraphs may be too short or too long.
- A single paragraph may contain multiple topics.
- Some documents use formatting rather than paragraphs to express structure.

### 4.4 Recursive Chunking

Recursive chunking attempts to split text using a hierarchy of separators.

For example:

1. Split by section headings.
2. If a section is too large, split by paragraphs.
3. If a paragraph is still too large, split by sentences.
4. If necessary, split by smaller text boundaries.

```mermaid
flowchart TD
    A[Full Document] --> B{Within Target Size?}
    B -->|Yes| C[Create Chunk]
    B -->|No| D[Split by Headings]
    D --> E{Segments Within Target Size?}
    E -->|Yes| C
    E -->|No| F[Split by Paragraphs]
    F --> G{Segments Within Target Size?}
    G -->|Yes| C
    G -->|No| H[Split by Sentences]
    H --> I[Create Smaller Chunks]
```

Advantages:

- Preserves larger structural units where possible.
- More flexible than fixed-size chunking.
- Works well for mixed-length content.

Limitations:

- Depends on appropriate separators.
- Does not necessarily understand semantic relationships.
- Requires careful handling of special document structures.

### 4.5 Structure-Aware Chunking

Structure-aware chunking uses the original document's organization to determine boundaries.

It can use:

- Titles and headings.
- Sections and subsections.
- Paragraphs.
- Lists.
- Tables.
- Code blocks.
- Captions and callouts.

For example:

```markdown
# Network Configuration

## Configure the WAN Connection

Connect the router to your modem and select the WAN connection type.

## Configure Wi-Fi

Set the wireless network name and password.
```

A structure-aware chunking system can preserve the section hierarchy:

```json
{
  "content": "Connect the router to your modem and select the WAN connection type.",
  "metadata": {
    "document_title": "Network Configuration",
    "section": "Configure the WAN Connection"
  }
}
```

Advantages:

- Preserves document context.
- Useful for technical manuals and knowledge bases.
- Makes retrieved passages easier to interpret.

Limitations:

- Requires reliable document structure extraction.
- Poorly formatted source documents can reduce accuracy.
- Complex layouts may require specialized parsers.

### 4.6 Semantic Chunking

Semantic chunking attempts to divide text according to changes in meaning rather than relying only on fixed lengths or formatting boundaries.

For example:

```text
Topic A: Router installation
Topic A: Connecting network cables
Topic A: Powering on the device

Topic B: Wi-Fi configuration
Topic B: Changing the SSID
Topic B: Setting the wireless password
```

A semantic chunking system may keep related statements together and create a boundary when the topic changes.

Some implementations use embeddings or similarity measurements to identify semantic shifts between adjacent text segments.

Advantages:

- Can preserve topic coherence.
- Useful for documents with weak or inconsistent formatting.
- May improve retrieval relevance for concept-based questions.

Limitations:

- More computationally expensive.
- Depends on embedding quality and boundary-selection thresholds.
- Results can vary depending on the algorithm and input content.

Semantic chunking should be evaluated against simpler approaches rather than assumed to be better in every situation.

### 4.7 Parent-Child Chunking

Parent-child chunking uses two levels of segmentation.

- Parent chunks contain broader context.
- Child chunks contain smaller, more focused passages.

For example:

```text
Parent Chunk: Wi-Fi Configuration
    Child Chunk 1: Change the SSID
    Child Chunk 2: Change the Wi-Fi Password
    Child Chunk 3: Configure the Wireless Band
```

The system can search using child chunks and retrieve the corresponding parent content when more context is needed.

Advantages:

- Supports precise retrieval.
- Provides broader context during answer generation.
- Useful for long technical documents.

Limitations:

- Requires parent-child relationships to be maintained.
- Increases indexing and retrieval complexity.
- Needs careful deduplication and context selection.

## 5. Comparing Chunking Strategies

| Strategy | Main Principle | Suitable Content |
|---|---|---|
| Fixed-size | Split by target length | Uniform text collections |
| Sentence-based | Split around sentence boundaries | Articles and prose |
| Paragraph-based | Preserve paragraph units | Reports and documentation |
| Recursive | Apply hierarchical separators | Mixed-length documents |
| Structure-aware | Follow document organization | Manuals, policies, technical guides |
| Semantic | Identify changes in meaning | Topic-rich documents |
| Parent-child | Combine focused and contextual segments | Long documents and complex knowledge bases |

A practical system may combine several strategies. For example, it may first split a manual by headings, then recursively split oversized sections by paragraphs and sentences.

## 6. Handling Different Content Types

Not all content should be chunked as ordinary text.

### 6.1 Tables

Tables often contain relationships between headers and values.

Consider:

| Model | WAN Port | Wi-Fi Standard |
|---|---|---|
| WR5000 | 2.5 Gbps | Wi-Fi 7 |
| WR3000 | 1 Gbps | Wi-Fi 6 |

If a table is split into isolated rows without headers, the resulting chunks may lose their meaning.

A better representation preserves the column context:

```text
Product Specifications:
- Model: WR5000
- WAN Port: 2.5 Gbps
- Wi-Fi Standard: Wi-Fi 7
```

For large tables, consider splitting by logical row groups while repeating the table title and column headers.

### 6.2 Code Blocks

Code blocks should generally remain intact when possible.

Splitting code in the middle of a function may remove important dependencies or make the retrieved example unusable.

For long code files, use structural boundaries such as:

- Classes.
- Functions.
- Modules.
- Configuration sections.

### 6.3 Lists

A list should usually remain together when its items depend on a shared heading or instruction.

If a long list must be split, repeat the heading or relevant context in each resulting chunk.

### 6.4 Images and Captions

An image may contain information that is not present in the surrounding text.

For image-heavy documents, extracted captions, OCR text, or image descriptions can be associated with the relevant text chunk.

The system should retain references to the original image rather than treating a generated description as the original source.

## 7. Practical Implementation

### 7.1 Simple Python Chunking

The following example splits text into character-based chunks with overlap.

```python
def split_text(text, chunk_size=500, overlap=50):
    if chunk_size <= 0:
        raise ValueError("chunk_size must be positive")

    if overlap < 0 or overlap >= chunk_size:
        raise ValueError("overlap must be non-negative and smaller than chunk_size")

    chunks = []
    start = 0

    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])

        if end >= len(text):
            break

        start = end - overlap

    return chunks


text = """
Knowledge engineering transforms raw information into
structured and reusable knowledge. Chunking divides
documents into smaller segments for efficient retrieval.
"""

chunks = split_text(text, chunk_size=80, overlap=15)

for index, chunk in enumerate(chunks, start=1):
    print(f"Chunk {index}:")
    print(chunk)
```

This is a basic character-based example, not a production-grade tokenizer-aware chunker. It does not preserve sentence or document structure.

### 7.2 Using LangChain Text Splitters

LangChain provides text splitters that support recursive and other splitting strategies.

Example:

```python
from langchain_text_splitters import RecursiveCharacterTextSplitter

text = """
# Network Configuration

## WAN Settings

Connect the router to the modem and configure the WAN connection.

## Wi-Fi Settings

Configure the wireless network name and password.
"""

splitter = RecursiveCharacterTextSplitter(
    chunk_size=300,
    chunk_overlap=50,
    separators=["\n## ", "\n\n", "\n", ". ", " ", ""]
)

chunks = splitter.split_text(text)

for index, chunk in enumerate(chunks, start=1):
    print(f"Chunk {index}:")
    print(chunk)
```

Install the package with:

```bash
pip install langchain-text-splitters
```

The separator list controls the order in which the splitter attempts to divide the text. The exact behavior should be tested with representative documents.

### 7.3 Attaching Chunk Metadata

A chunk should retain enough information to identify its source and position.

```python
chunk = {
    "chunk_id": "doc_001_chunk_003",
    "content": "Configure the wireless network name and password.",
    "metadata": {
        "document_id": "doc_001",
        "document_title": "Router User Guide",
        "section": "Wi-Fi Settings",
        "page": 12,
        "chunk_index": 3
    }
}
```

Metadata supports filtering, source attribution, document reconstruction, and retrieval management.

## 8. Evaluating Chunking Quality

Chunking should be evaluated using real questions and representative documents.

Useful evaluation dimensions include:

| Dimension | Evaluation Question |
|---|---|
| Context completeness | Does the chunk contain enough information to understand the passage? |
| Topic coherence | Does the chunk focus on a reasonably consistent topic? |
| Boundary quality | Are important sentences, tables, or instructions split incorrectly? |
| Retrieval relevance | Does the chunk appear when a related question is asked? |
| Context efficiency | Does the chunk contain unnecessary content? |
| Source traceability | Can the chunk be mapped back to its original location? |

A practical evaluation process:

1. Select representative documents.
2. Create a set of realistic user questions.
3. Generate chunks using multiple strategies.
4. Run retrieval against each chunk set.
5. Compare relevance and completeness.
6. Review failures and adjust chunk size, overlap, or segmentation rules.

Useful retrieval metrics include Recall@K, Precision@K, and Mean Reciprocal Rank (MRR). These evaluate retrieval behavior, not chunking quality in isolation, so they should be interpreted alongside human review.

## 9. Common Challenges

### 9.1 Losing Context at Boundaries

A chunk may begin with a pronoun or reference whose meaning appears in the previous segment.

Possible solutions include overlap, heading preservation, and parent-child retrieval.

### 9.2 Chunks That Are Too Large

Large chunks may contain several unrelated topics and reduce retrieval precision.

Use structural or semantic segmentation to create more focused units.

### 9.3 Chunks That Are Too Small

Very small chunks may lack the context required to interpret a fact.

Group related sentences and preserve their headings or parent references.

### 9.4 Breaking Tables and Code

Generic text splitting may damage structured content.

Use document-aware parsing and specialized splitting rules for tables and code.

### 9.5 Duplicate Retrieval Results

Overlap and repeated metadata can produce similar results.

Use deduplication, adjacent-chunk merging, or parent-level retrieval when appropriate.

## 10. Key Takeaways

- Chunking divides documents into smaller units for processing and retrieval.
- Chunk size and overlap influence both context preservation and retrieval precision.
- Fixed-size, recursive, structure-aware, and semantic chunking serve different needs.
- Technical documents often require special handling for headings, tables, lists, and code.
- Chunk metadata preserves source context and supports traceability.
- Chunking strategies should be evaluated with real retrieval tasks rather than chosen by convention.

## 11. Further Reading

- [LangChain: Text Splitters](https://docs.langchain.com/oss/python/integrations/splitters)
- [LlamaIndex: Node Parsers and Text Splitters](https://docs.llamaindex.ai/)
- [Hugging Face: Tokenizers](https://huggingface.co/docs/tokenizers/)
- [Pinecone: Chunking Strategies](https://www.pinecone.io/learn/chunking-strategies/)
- [Microsoft: Azure AI Search — Chunk Documents](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents)


