---
title: "How LLMs Work: Tokens, Embeddings, and Transformers"
sidebar_position: 2
---

# How LLMs Work: Tokens, Embeddings, and Transformers

## 1. Overview

Large Language Models (LLMs) do not understand and process text in exactly the same way humans do.

Before an LLM can generate a response, it converts text into numerical representations, processes those representations through multiple neural network layers, and predicts what token should come next.

Three concepts are particularly important for understanding this process:

- **Tokenization:** Converts text into smaller units that a model can process.
- **Embeddings:** Represent tokens as numerical vectors that capture learned relationships.
- **Transformers:** Process token representations and model relationships between tokens using attention mechanisms.

Together, these components form the foundation of most modern LLM architectures.

### Learning Objectives

By the end of this lesson, you should be able to:

- Explain how text is converted into tokens.
- Understand the difference between tokens, token IDs, and embeddings.
- Explain how embeddings represent semantic relationships.
- Describe the basic architecture of a Transformer.
- Understand how self-attention helps a model interpret context.
- Explain how an LLM generates text one token at a time.

## 2. The End-to-End Process

At a high level, an LLM processes an input through several stages.

The simplified workflow is:

1. The user submits a text prompt.
2. The tokenizer divides the text into tokens.
3. Each token is converted into a numerical token ID.
4. The model converts token IDs into embedding vectors.
5. Positional information is added to represent token order.
6. Transformer layers process the vectors using attention and neural network operations.
7. The model calculates probabilities for possible next tokens.
8. A decoding strategy selects the next token.
9. The process repeats until the response is complete.

### Architecture Diagram

```mermaid
flowchart TD
    A["User Input"] --> B["Tokenizer"]
    B --> C["Token IDs"]
    C --> D["Token Embeddings"]
    D --> E["Positional Information"]
    E --> F["Transformer Layers"]
    F --> G["Output Logits"]
    G --> H["Probability Distribution"]
    H --> I["Next Token Selection"]
    I --> J{"Stop Condition?"}
    J -->|No| K["Append Token to Context"]
    K --> F
    J -->|Yes| L["Final Text Output"]
```

This diagram represents a simplified decoder-only LLM workflow. Some model architectures use different arrangements or additional components.

## 3. Tokenization: Converting Text into Tokens

### 3.1 What Is a Token?

A token is a unit of text that a language model processes.

A token may represent:

- A complete word.
- Part of a word.
- A punctuation mark.
- A number.
- A whitespace-containing text fragment.
- A special control symbol.

A token is not necessarily the same as a word or a character.

For example, the sentence:

```text
AI makes information easier to understand.
```

Might be divided into tokens resembling:

```text
["AI", " makes", " information", " easier", " to", " understand", "."]
```

The exact tokenization depends on the tokenizer used by the model.

A less common word might be split into multiple subword tokens, while a frequently used word may be represented by a single token.

### 3.2 Why Do LLMs Use Tokens?

Neural networks operate on numerical data rather than directly processing ordinary text.

Tokenization provides a practical way to convert text into discrete units that can be mapped to numerical identifiers.

It also offers several advantages:

- **Vocabulary efficiency:** The model can represent many words using a manageable vocabulary of tokens.
- **Subword flexibility:** Unfamiliar words can often be represented using combinations of known subword units.
- **Multilingual support:** A tokenizer can represent text from multiple languages.
- **Consistent processing:** Text is converted into a standardized sequence before entering the model.

### 3.3 Token IDs

Each token in a tokenizer's vocabulary is associated with an integer identifier.

For example, a hypothetical tokenizer might produce:

| Token | Token ID |
|---|---:|
| AI | 1024 |
| makes | 2841 |
| information | 6382 |
| easier | 1937 |
| to | 311 |
| understand | 8274 |
| . | 13 |

These values are illustrative. Actual token IDs depend on the tokenizer.

The input text is therefore transformed into a sequence of integers:

```text
[1024, 2841, 6382, 1937, 311, 8274, 13]
```

The model does not receive the original sentence as plain text. It receives a numerical sequence representing the tokenized input.

### 3.4 Different Tokenizers Produce Different Results

Different LLMs may use different tokenization algorithms and vocabularies.

Consequently, the same sentence may produce:

- Different token boundaries.
- Different token IDs.
- Different token counts.

This matters when estimating API costs or checking context-window limits.

A sentence containing 100 words does not necessarily contain 100 tokens.

The relationship between words and tokens varies depending on language, vocabulary, punctuation, and tokenizer design.

### 3.5 Special Tokens

LLMs may also use special tokens to represent structural or control information.

Examples include tokens used for:

- Beginning or ending a message.
- Separating messages.
- Indicating the end of an assistant turn.
- Marking tool calls.
- Identifying structured content.
- Representing padding or unknown values.

In conversational models, the input may contain message boundaries and role information in addition to ordinary text.

The exact format depends on the model and its chat template.

**Key distinction:** Special tokens are part of the model's input and output representation. They are not necessarily visible as ordinary words in the user interface.

## 4. Embeddings: Representing Tokens as Vectors

### 4.1 What Is an Embedding?

A token ID is simply an integer identifier. By itself, it does not describe the meaning of the token.

An embedding converts a token ID into a vector: a sequence of numerical values.

For example, a token might be represented by a simplified vector:

```text
[0.21, -0.45, 0.78, 0.12]
```

Real embedding dimensions are generally much larger than this illustrative four-dimensional example.

The embedding vector is a learned numerical representation that allows the neural network to process relationships between tokens.

### 4.2 From Token IDs to Embeddings

A model maintains a learned embedding matrix.

Conceptually, this matrix contains one vector for each token in the model's vocabulary.

When a token ID enters the model, the corresponding vector is retrieved from this matrix.

```mermaid
flowchart TD
    A["Tokenized Input"] --> B["Token IDs"]
    B --> C["Embedding Matrix"]
    C --> D["Vector Lookup"]
    D --> E["Embedding Vectors"]
    E --> F["Transformer Layers"]
```

For example:

| Token | Token ID | Simplified Embedding |
|---|---:|---|
| router | 1201 | [0.21, 0.45, -0.18] |
| network | 2305 | [0.19, 0.39, -0.12] |
| banana | 4812 | [-0.31, 0.08, 0.72] |

These vectors are fictional and do not represent real model embeddings.

### 4.3 How Do Embeddings Represent Meaning?

During model training, embedding values are adjusted as the model learns from large amounts of text.

Tokens that appear in similar linguistic contexts can develop related representations.

For example:

- Router and gateway may appear in similar technical contexts.
- Doctor and hospital may have related contextual patterns.
- Python and programming may frequently occur together.

The resulting vector space can capture useful statistical relationships.

However, embeddings do not work like a dictionary containing explicit definitions.

A vector is not a direct human-readable explanation of a word's meaning. It is a numerical representation learned through training.

### 4.4 Static Embeddings and Contextual Representations

An important distinction is the difference between an input token embedding and the representation produced after Transformer processing.

**Input token embedding**

- Retrieved from the model's embedding matrix.
- Provides the initial vector representation of a token.
- Does not yet fully reflect the token's specific context in the current sentence.

**Contextual representation**

- Produced after the token passes through Transformer layers.
- Incorporates information from other tokens in the input.
- Can represent different meanings of the same token in different contexts.

Consider the word "port":

```text
The router has four Ethernet ports.
```

```text
The device uses port 443 for HTTPS traffic.
```

The word "port" appears in both sentences, but its meaning differs.

A Transformer can use surrounding context to build different contextual representations for the same token.

This ability is essential for language understanding tasks.

## 5. Positional Information: Understanding Token Order

### 5.1 Why Does Position Matter?

Consider these two sentences:

```text
The router connects to the modem.
```

```text
The modem connects to the router.
```

They contain almost the same words, but their meanings differ because the word order changes.

Token embeddings alone do not fully describe where each token appears in a sequence.

Transformer architectures therefore need a mechanism to represent positional information.

### 5.2 Positional Encoding

In the original Transformer architecture, positional encodings were added to token embeddings.

This provided information about the position of each token.

Modern Transformer models may use other positional mechanisms, including:

- Learned positional embeddings.
- Rotary positional embeddings (RoPE).
- Relative positional representations.
- Other architecture-specific approaches.

The exact method varies across models.

### 5.3 Conceptual Representation

A simplified input representation can be expressed as:

$$
X = E + P
$$

Where:

- $X$ represents the input vectors passed to the Transformer.
- $E$ represents token embeddings.
- $P$ represents positional information.

This equation illustrates the original additive approach. It is not a universal formula for every modern architecture.

## 6. Transformer Architecture

### 6.1 What Is a Transformer?

A Transformer is a neural network architecture designed to process sequences using attention mechanisms.

It was introduced in the 2017 research paper *Attention Is All You Need*.

Transformers became the foundation of many modern language models because they can model relationships between tokens efficiently and support large-scale training.

Unlike traditional recurrent neural networks, Transformers do not need to process every input token strictly one at a time during the main training computation.

They can process many positions in parallel, subject to the architecture and attention implementation.

### 6.2 Main Components

A simplified Transformer block commonly contains:

1. Self-attention.
2. A feed-forward neural network.
3. Residual connections.
4. Normalization layers.

A decoder-only Transformer stacks multiple such blocks.

```mermaid
flowchart TD
    A["Input Representations"] --> B["Normalization"]
    B --> C["Self-Attention"]
    C --> D["Residual Connection"]
    D --> E["Normalization"]
    E --> F["Feed-Forward Network"]
    F --> G["Residual Connection"]
    G --> H["Output Representations"]
```

The precise order and normalization design vary across model implementations.

### 6.3 Self-Attention

Self-attention is one of the most important mechanisms in a Transformer.

It allows the model to calculate how much different tokens should contribute to the representation of a particular token.

Consider:

```text
The router connects to the modem because it provides Internet access.
```

To interpret the word "it", the model needs to consider the surrounding sentence.

Self-attention provides a mechanism for incorporating information from relevant positions.

It does not simply search for the nearest word. It calculates relationships between token representations.

### 6.4 Query, Key, and Value

Self-attention commonly uses three learned projections:

- **Query (Q):** Represents what information a token is looking for.
- **Key (K):** Represents information that a token makes available for matching.
- **Value (V):** Represents the information that can be incorporated into the output.

For each token, the model calculates compatibility scores between its query and the keys of other tokens.

These scores are converted into attention weights.

A simplified attention equation is:

$$
Attention(Q,K,V) =
softmax\left(\frac{QK^T}{\sqrt{d_k}}\right)V
$$

Where:

- $Q$ is the query matrix.
- $K$ is the key matrix.
- $V$ is the value matrix.
- $d_k$ is the key-vector dimension.
- $softmax$ converts scores into normalized weights.

The resulting attention weights determine how information from different tokens contributes to each output representation.

### 6.5 Self-Attention Workflow

```mermaid
flowchart TD
    A["Input Token Representations"] --> B["Linear Projections"]
    B --> C["Queries (Q)"]
    B --> D["Keys (K)"]
    B --> E["Values (V)"]
    C --> F["Query-Key Similarity"]
    D --> F
    F --> G["Attention Scores"]
    G --> H["Softmax"]
    H --> I["Attention Weights"]
    I --> J["Weighted Sum of Values"]
    E --> J
    J --> K["Updated Token Representations"]
```

The output is a new set of token representations that incorporate information from other positions.

### 6.6 Multi-Head Attention

A Transformer often uses multiple attention heads.

Each head learns to calculate attention relationships from a different learned projection of the input.

Conceptually, different heads may capture different types of relationships, such as:

- Local relationships between neighboring words.
- Relationships between subjects and objects.
- Long-distance dependencies.
- Structural patterns in a sentence.

These are illustrative interpretations. Individual attention heads do not necessarily correspond to clean, human-readable linguistic functions.

The outputs of multiple heads are combined to produce the final attention representation.

## 7. Feed-Forward Networks and Transformer Layers

Self-attention allows tokens to exchange information.

The feed-forward network then applies additional learned transformations to each token representation.

A simplified feed-forward network consists of:

1. A linear transformation.
2. A nonlinear activation function.
3. Another linear transformation.

Conceptually:

$$
FFN(x) = W_2 \cdot activation(W_1x+b_1)+b_2
$$

Where:

- $x$ is the input representation.
- $W_1$ and $W_2$ are learned weight matrices.
- $b_1$ and $b_2$ are bias terms.
- The activation function introduces nonlinearity.

A Transformer stacks many layers to progressively transform token representations.

The model's ability to represent complex language patterns emerges from the interaction of these learned transformations.

## 8. How an LLM Generates Text

### 8.1 Next-Token Prediction

Most commonly used decoder-only LLMs generate text autoregressively.

This means they predict the next token based on the tokens already available in the context.

For example:

```text
Input: The router connects to the
```

The model may assign probabilities to possible next tokens:

| Candidate token | Illustrative probability |
|---|---:|
| Internet | 0.42 |
| modem | 0.28 |
| network | 0.18 |
| computer | 0.08 |
| other tokens | 0.04 |

These values are hypothetical and are only intended to illustrate probability distribution.

The model selects a next token according to its decoding strategy.

The selected token is appended to the sequence:

```text
The router connects to the Internet
```

The model then predicts another token.

This process continues until a stopping condition is reached.

### 8.2 Logits and Probabilities

The final model layer produces a set of numerical scores called logits.

Each logit corresponds to a possible token in the model vocabulary.

A softmax function can convert these scores into a probability distribution:

$$
P(token_i) =
\frac{e^{z_i}}{\sum_j e^{z_j}}
$$

Where:

- $z_i$ is the logit for a candidate token.
- $P(token_i)$ is the resulting probability.

The decoding algorithm uses this distribution to select the next token.

### 8.3 Decoding Strategies

Common decoding strategies include:

| Strategy | Description | Typical Use |
|---|---|---|
| Greedy decoding | Selects the highest-probability token | Predictable outputs |
| Temperature sampling | Adjusts the distribution before sampling | Controlling randomness |
| Top-k sampling | Samples from the top k candidate tokens | Limiting unlikely choices |
| Top-p sampling | Samples from the smallest candidate set whose cumulative probability reaches p | Flexible candidate selection |

Temperature affects the shape of the probability distribution.

- Lower temperature generally makes outputs more predictable.
- Higher temperature generally increases variation.

Temperature does not directly increase the model's intelligence or factual accuracy.

### 8.4 Autoregressive Generation

```mermaid
flowchart TD
    A["Initial Prompt"] --> B["Tokenize Input"]
    B --> C["Transformer Forward Pass"]
    C --> D["Predict Next-Token Probabilities"]
    D --> E["Select Next Token"]
    E --> F["Append Token to Sequence"]
    F --> G{"Finished?"}
    G -->|No| C
    G -->|Yes| H["Return Generated Response"]
```

The model generates one token at a time, although an application may receive the generated output incrementally through streaming.

## 9. Encoder, Decoder, and Encoder-Decoder Architectures

Not every Transformer uses the same architecture.

Three major architecture patterns are commonly discussed.

### 9.1 Encoder-Only Models

Encoder-only models process input sequences to build contextual representations.

They are commonly associated with tasks such as:

- Text classification.
- Semantic representation.
- Information extraction.
- Language understanding.

A well-known example is BERT.

### 9.2 Decoder-Only Models

Decoder-only models generate sequences autoregressively.

They are commonly used for:

- Conversational AI.
- Text generation.
- Code generation.
- General-purpose language applications.

Many modern generative LLMs use decoder-only architectures.

### 9.3 Encoder-Decoder Models

Encoder-decoder models use two major components:

- The encoder processes the input sequence.
- The decoder generates an output sequence based on the encoded input and its own generated tokens.

They are commonly associated with:

- Translation.
- Summarization.
- Text transformation.
- Sequence-to-sequence tasks.

### 9.4 Architecture Comparison

| Architecture | Main Function | Typical Applications |
|---|---|---|
| Encoder-only | Understand and represent input | Classification, embeddings |
| Decoder-only | Generate output sequentially | Chatbots, code generation |
| Encoder-decoder | Transform input sequences into output sequences | Translation, summarization |

The distinction is useful when selecting models for specific AI application tasks.

## 10. Technical Analysis: Why These Components Matter

Understanding tokenization, embeddings, and Transformers is useful when designing real AI applications.

### 10.1 Tokenization Affects Cost and Context Usage

LLM APIs commonly measure input and output usage in tokens.

Token count can affect:

- API billing.
- Context-window consumption.
- Response length.
- Processing latency.

For example, a long system prompt, conversation history, and retrieved documents all consume input tokens.

An application should therefore avoid sending unnecessary context.

### 10.2 Embeddings Enable Semantic Search

Embedding models convert text into numerical vectors.

These vectors can be stored in a vector database and compared using similarity measures.

For example, a user may ask:

```text
How can I reset the router?
```

A knowledge base may contain:

```text
Restore the device to its factory default settings.
```

The two sentences use different words but have similar meanings.

A semantic search system can retrieve the relevant document because their embeddings may be close in vector space.

This capability is a key building block of Retrieval-Augmented Generation (RAG).

**Important:** The embeddings used for semantic search may come from a separate embedding model. They are not necessarily the same as the internal token embeddings of a generative LLM.

### 10.3 Attention Enables Contextual Processing

A language model must interpret relationships across a sequence.

For example:

```text
The router connects to the modem through its WAN port.
```

The meaning of "its" depends on the surrounding context.

Attention provides a mechanism for incorporating relevant information from other tokens.

This helps the model process:

- Long sentences.
- References between words.
- Instructions with multiple conditions.
- Conversation history.
- Structured technical information.

### 10.4 Context Length Affects Application Design

A model's context window determines how much information it can process in a single interaction.

A larger context window can support longer documents or more conversation history, but it does not guarantee better retrieval or reasoning.

Application developers still need to manage:

- Relevant information selection.
- Token budgets.
- Prompt structure.
- Document chunking.
- Conversation history.
- Output limits.

These topics will be explored in the following lessons and modules.

## 11. Practical Exercise

### Exercise 1: Explore Tokenization

Choose a sentence from a technical document.

For example:

```text
The WR3000 router supports Wi-Fi 6 and multiple wireless security modes.
```

Use a tokenizer tool or the tokenizer associated with an LLM provider.

Record:

- The original sentence.
- The tokenized output.
- The total token count.
- Any words split into multiple tokens.

Then compare the result with a Chinese sentence.

Consider:

```text
路由器支持 Wi-Fi 6 和多种无线安全模式。
```

Questions:

1. Does the English sentence contain fewer tokens than the Chinese sentence?
2. Which words are divided into multiple tokens?
3. Why might token counts differ between languages?

Do not assume that token count is directly proportional to word count.

### Exercise 2: Understand Embeddings

Use an embedding model to generate vectors for these sentences:

```text
How do I reset my router?
```

```text
How can I restore the router to factory settings?
```

```text
How do I change the Wi-Fi password?
```

Compare their cosine similarity.

The cosine similarity between vectors $A$ and $B$ is:

$$
similarity(A,B) =
\frac{A \cdot B}{\|A\|\|B\|}
$$

Questions:

1. Which two sentences are likely to have the highest semantic similarity?
2. Why might the first two sentences be related despite using different words?
3. How could this capability support a technical knowledge assistant?

### Exercise 3: Trace Text Generation

Consider the prompt:

```text
A router forwards network packets based on
```

Write down five possible next tokens.

Then explain how the next-token prediction process continues after one token is selected.

The objective is to understand autoregressive generation rather than predict the exact output of a real model.

## 12. Key Takeaways

- Tokenization converts text into discrete units that a model can process.
- Token IDs are numerical identifiers assigned to tokens.
- Embeddings convert token IDs into learned vector representations.
- Positional information helps the model represent token order.
- Transformers use self-attention to model relationships between tokens.
- Feed-forward networks further transform token representations.
- Decoder-only LLMs typically generate text through autoregressive next-token prediction.
- Different Transformer architectures support different types of tasks.
- Embeddings also provide the foundation for semantic search and many RAG systems.

## 13. Further Reading

1. Vaswani et al. — [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
2. Jay Alammar — [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/)
3. Hugging Face — [How Transformers Work](https://huggingface.co/learn/nlp-course/chapter1/1)
4. Hugging Face — [The Tokenizer](https://huggingface.co/docs/transformers/en/main_classes/tokenizer)
5. OpenAI — [Tokenization](https://platform.openai.com/tokenizer)

---

**Next Lesson:** Model Parameters and Context Windows
