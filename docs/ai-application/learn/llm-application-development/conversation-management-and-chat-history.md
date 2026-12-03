---
title: Conversation Management and Chat History
sidebar_position: 4
---

# Conversation Management and Chat History

## 1. Overview

A basic LLM API call usually processes one request at a time. The model receives an input, generates a response, and returns the result.

However, real conversational applications need to support multiple interactions.

For example:

**User:** How do I configure my router's WAN connection?

**Assistant:** You can configure the WAN connection through the router's web interface.

**User:** Where can I find that setting?

**Assistant:** Open the web management interface and navigate to Network > WAN.

The second question depends on the previous interaction. Without conversation context, the model may not understand what "that setting" refers to.

This is why LLM applications need conversation management.

Conversation management is the process of storing, organizing, and providing relevant interaction history to a language model so that it can generate context-aware responses.

This lesson explains how conversation history works, how to implement multi-turn interactions, and how to manage context as conversations grow.

## 2. Learning Objectives

After completing this lesson, you will be able to:

- Explain why LLM applications need conversation history.
- Understand how message roles represent conversations.
- Build multi-turn conversations using Python.
- Manage conversation history in application memory.
- Use session identifiers to separate user conversations.
- Understand context windows and token limitations.
- Apply basic conversation history management strategies.
- Recognize privacy and security considerations when storing conversations.

## 3. Why Conversation History Matters

Most language models do not automatically remember every interaction a user has had with an application.

A model generates a response based on the input and context provided in the current request, together with any provider-managed state explicitly used by the application.

If an application sends only the latest user message, the model may not know what was discussed previously.

Consider this example:

**First request:**

```text
User: What is a WAN port?
```

**Second request:**

```text
User: How is it different from a LAN port?
```

If the second request is sent independently, the model may still understand the question from general knowledge. However, it does not receive the previous conversation as explicit context.

A more reliable approach is to include the relevant previous messages.

### 3.1 Single-Turn vs. Multi-Turn Conversations

A single-turn interaction contains one user request and one model response.

```mermaid
flowchart TD
    A["User Question"] --> B["LLM"]
    B --> C["Generated Answer"]
```

A multi-turn conversation contains several exchanges.

```mermaid
flowchart TD
    A["User Question 1"] --> B["LLM"]
    B --> C["Answer 1"]
    C --> D["User Question 2"]
    D --> E["LLM with Conversation Context"]
    E --> F["Answer 2"]
    F --> G["User Question 3"]
    G --> H["LLM with Updated Context"]
    H --> I["Answer 3"]
```

The application maintains the conversation history and provides relevant messages with subsequent requests.

### 3.2 What Is Conversation Context?

Conversation context is the information available to the model when generating a response.

It may include:

- System or developer instructions.
- Previous user messages.
- Previous assistant responses.
- Tool calls and tool results.
- Relevant information retrieved from external sources.

Context helps the model interpret references, understand follow-up questions, and maintain continuity.

However, providing more context is not always better. Long conversation histories consume tokens and may introduce irrelevant information.

## 4. Message Roles and Conversation Structure

Chat-based APIs commonly represent a conversation as an ordered list of messages.

Each message contains a role and content.

Example:

```python
messages = [
    {
        "role": "system",
        "content": "You are a networking technical support assistant."
    },
    {
        "role": "user",
        "content": "What is a WAN port?"
    },
    {
        "role": "assistant",
        "content": "A WAN port connects a router to an external network."
    },
    {
        "role": "user",
        "content": "How is it different from a LAN port?"
    }
]
```

The message roles indicate who produced each message.

| Role | Description |
|---|---|
| system | Provides high-level instructions in APIs that support this role. |
| developer | Defines application-level instructions in APIs that support this role. |
| user | Represents user input. |
| assistant | Represents model-generated content. |
| tool | Represents tool output in APIs that support tool interactions. |

Role names and supported message formats depend on the API interface.

For example, the Chat Completions API uses role-based message lists, while the Responses API provides a different input and output structure.

The important concept is that conversation history must preserve the order and meaning of interactions.

## 5. How Conversation History Works

In a stateless API interaction, the application sends all required context with each request.

The model processes the supplied input and returns a response. The application then stores the interaction for future use.

```mermaid
sequenceDiagram
    participant User
    participant App as Application
    participant Store as Conversation Store
    participant LLM as Language Model

    User->>App: Send first question
    App->>LLM: Send instructions and question
    LLM-->>App: Return answer
    App->>Store: Save user message and answer
    App-->>User: Display answer

    User->>App: Send follow-up question
    App->>Store: Load conversation history
    Store-->>App: Return previous messages
    App->>LLM: Send history and new question
    LLM-->>App: Return context-aware answer
    App->>Store: Save new interaction
    App-->>User: Display answer
```

The typical process is:

1. Receive a new user message.
2. Identify the conversation session.
3. Load the relevant conversation history.
4. Add the new user message.
5. Send the context to the model.
6. Receive the generated response.
7. Save the new interaction.
8. Return the response to the user.

This approach allows the application to manage conversations independently of the model itself.

## 6. Implementing Conversation History with Python

We will use the OpenAI Chat Completions API to demonstrate a simple conversation history implementation.

The example is intentionally small so that the underlying logic is easy to understand.

### 6.1 Initialize Conversation History

Start by defining the initial system instruction.

```python
messages = [
    {
        "role": "system",
        "content": (
            "You are a networking technical support assistant. "
            "Provide clear and practical answers."
        )
    }
]
```

The system instruction defines the assistant's behavior.

### 6.2 Add User Messages

When a user submits a question, add it to the message list.

```python
question = "What is a WAN port?"

messages.append({
    "role": "user",
    "content": question
})
```

### 6.3 Send the Conversation to the Model

The application sends the complete message list to the API.

```python
from openai import OpenAI

client = OpenAI()

response = client.chat.completions.create(
    model="YOUR_MODEL_NAME",
    messages=messages
)

answer = response.choices[0].message.content
```

### 6.4 Save the Assistant Response

After receiving the response, add it to the conversation history.

```python
messages.append({
    "role": "assistant",
    "content": answer
})
```

The conversation now contains both the user's question and the assistant's response.

When the user submits another question, the application can send the updated message list.

## 7. Building a Multi-Turn Chat Application

The following example combines the previous steps into a command-line chat application.

Create `chat.py`:

```python
from openai import OpenAI

client = OpenAI()

MODEL_NAME = "YOUR_MODEL_NAME"

messages = [
    {
        "role": "system",
        "content": (
            "You are a networking technical support assistant. "
            "Answer questions clearly and concisely. "
            "If you are unsure, state that you do not know."
        )
    }
]


def ask_llm(messages):
    response = client.chat.completions.create(
        model=MODEL_NAME,
        messages=messages
    )

    return response.choices[0].message.content


def main():
    print("AI Technical Support Assistant")
    print("Type 'exit' to quit.")
    print("Type 'clear' to start a new conversation.")

    while True:
        question = input("\nYou: ").strip()

        if question.lower() == "exit":
            print("Goodbye.")
            break

        if question.lower() == "clear":
            messages[:] = messages[:1]
            print("Conversation history cleared.")
            continue

        if not question:
            print("Please enter a question.")
            continue

        messages.append({
            "role": "user",
            "content": question
        })

        try:
            answer = ask_llm(messages)

            messages.append({
                "role": "assistant",
                "content": answer
            })

            print(f"\nAssistant: {answer}")

        except Exception as error:
            print(f"\nRequest failed: {error}")
            messages.pop()


if __name__ == "__main__":
    main()
```

Replace `YOUR_MODEL_NAME` with a model available to your API account.

The program supports:

- Multiple questions in one conversation.
- Follow-up questions using previous context.
- Conversation reset.
- Basic error handling.

The example uses in-memory storage. All messages disappear when the program exits.

It is suitable for learning but not sufficient for a production application.

## 8. Managing Multiple Conversations

A real AI application may serve many users simultaneously.

Each user should have an independent conversation history.

For example:

- User A asks about WAN configuration.
- User B asks about Wi-Fi security.
- User C asks about firmware updates.

The application must avoid mixing their messages.

### 8.1 Session Identifiers

A session identifier is a unique value used to identify a conversation.

For example:

```text
user_001
    └── session_abc
        ├── User message 1
        ├── Assistant response 1
        ├── User message 2
        └── Assistant response 2

user_002
    └── session_xyz
        ├── User message 1
        └── Assistant response 1
```

A session identifier allows the application to retrieve the correct conversation history.

### 8.2 Store Conversations in a Dictionary

For a simple demonstration, Python can use a dictionary to manage multiple conversations.

```python
conversations = {}


def create_conversation(session_id):
    conversations[session_id] = [
        {
            "role": "system",
            "content": "You are a networking technical support assistant."
        }
    ]


def get_conversation(session_id):
    if session_id not in conversations:
        create_conversation(session_id)

    return conversations[session_id]
```

Use the session identifier to access a conversation:

```python
session_id = "session_abc"

messages = get_conversation(session_id)

messages.append({
    "role": "user",
    "content": "What is a WAN port?"
})
```

This approach separates conversation histories.

However, the dictionary exists only in application memory. It is not suitable for persistent storage or multi-instance production deployments.

### 8.3 User Identity and Session Identity

A user may have multiple conversations.

For example:

```text
User A
    ├── Session 1: Router configuration
    ├── Session 2: Wi-Fi troubleshooting
    └── Session 3: Firmware update

User B
    ├── Session 4: Switch configuration
    └── Session 5: VLAN concepts
```

A production system should distinguish between:

- **User ID:** Identifies the authenticated user.
- **Session ID:** Identifies a specific conversation.
- **Message ID:** Identifies an individual message.

This structure supports conversation history, conversation lists, message retrieval, and access control.

## 9. Persistent Conversation Storage

In-memory storage is temporary. When an application restarts, its conversation history is lost.

Persistent storage allows conversation history to remain available across application restarts.

Common storage options include:

| Storage | Typical Use |
|---|---|
| SQLite | Small applications and local development |
| PostgreSQL | Production relational data storage |
| MySQL | Relational application databases |
| Redis | Fast temporary storage and session management |
| MongoDB | Document-oriented conversation storage |

A simple relational database design might contain two tables.

### Conversations Table

| Field | Description |
|---|---|
| conversation_id | Unique conversation identifier |
| user_id | Owner of the conversation |
| title | Conversation title |
| created_at | Creation timestamp |
| updated_at | Last update timestamp |

### Messages Table

| Field | Description |
|---|---|
| message_id | Unique message identifier |
| conversation_id | Associated conversation |
| role | Message role |
| content | Message content |
| created_at | Message timestamp |

The relationship is:

```mermaid
erDiagram
    USERS ||--o{ CONVERSATIONS : owns
    CONVERSATIONS ||--o{ MESSAGES : contains

    USERS {
        string user_id PK
    }

    CONVERSATIONS {
        string conversation_id PK
        string user_id FK
        string title
        datetime created_at
    }

    MESSAGES {
        string message_id PK
        string conversation_id FK
        string role
        text content
        datetime created_at
    }
```

This structure allows an application to retrieve messages belonging to a specific conversation.

In a production system, additional fields may be required for model identifiers, token usage, tool calls, attachments, message status, and retention policies.

## 10. Context Windows and Token Limits

Conversation history improves continuity, but it also increases the amount of information sent to the model.

Language models process input within a context window.

A context window is the maximum amount of tokenized information a model can handle for a particular request or interaction.

It may include:

- System and developer instructions.
- User messages.
- Previous assistant responses.
- Tool outputs.
- Retrieved documents.
- Other input metadata.

The context window is model-dependent.

### 10.1 Why Long Conversations Become a Problem

Consider a conversation that grows over time.

```mermaid
flowchart TD
    A["Turn 1: Short Context"] --> B["Turn 5: More Messages"]
    B --> C["Turn 15: Growing Context"]
    C --> D["Turn 30: Large Context"]
    D --> E["Potential Context Limit"]
```

As the conversation grows:

- Input token usage increases.
- API costs may increase.
- Requests may become slower.
- The model may eventually exceed its context limit.
- Irrelevant older messages may reduce response quality.

Therefore, applications need a strategy for managing conversation history.

### 10.2 Token-Based Context Management

A simple strategy is to estimate the token usage of the messages before sending them.

Token counts are not equal to word counts. A token may represent part of a word, a complete word, punctuation, or other text.

For OpenAI models, developers can use the `tiktoken` library to estimate token counts for supported model tokenization schemes.

Install it:

```bash
pip install tiktoken
```

Example:

```python
import tiktoken

encoding = tiktoken.get_encoding("cl100k_base")

text = "How do I configure a static IP address?"

token_count = len(encoding.encode(text))

print(f"Estimated tokens: {token_count}")
```

This demonstrates token counting for text. It is not a complete estimator for every API request because message formatting and other request components may also consume tokens.

For production applications, use the model-specific tokenizer where available and allow room for generated output.

## 11. Conversation History Management Strategies

There is no single best way to manage conversation history. The appropriate strategy depends on application requirements, context limits, and expected conversation length.

### 11.1 Full History

Send all previous messages with each request.

```text
System Instruction
User Message 1
Assistant Response 1
User Message 2
Assistant Response 2
Current User Message
```

**Advantages:**

- Preserves the original conversation.
- Simple to implement.
- Maintains detailed interaction context.

**Limitations:**

- Context grows continuously.
- Token consumption increases.
- Older irrelevant messages remain in the prompt.

This approach works well for short conversations.

### 11.2 Sliding Window

Keep only the most recent messages.

For example, the application may retain the latest ten messages while preserving the system instructions.

```mermaid
flowchart TD
    A["Complete Conversation History"] --> B["Select Recent Messages"]
    B --> C["Preserve System Instructions"]
    C --> D["Build Request Context"]
    D --> E["Send to LLM"]
```

**Advantages:**

- Limits context growth.
- Reduces unnecessary input tokens.
- Easy to implement.

**Limitations:**

- Important earlier information may be removed.
- The model may lose context from older interactions.

A sliding window is useful when recent conversation turns are more important than older ones.

### 11.3 Conversation Summarization

Instead of retaining every previous message, the application creates a summary of older interactions.

Example:

Original history:

```text
User: I have a Cudy router.
User: It is connected to a fiber modem.
User: The WAN connection uses PPPoE.
User: The router cannot connect to the internet.
Assistant: Check the PPPoE username and password.
User: I have already checked them.
```

Possible summary:

```text
The user has a Cudy router connected to a fiber modem.
The WAN connection uses PPPoE.
The router cannot access the internet.
The PPPoE credentials have already been checked.
```

The application can retain the summary and the latest messages.

**Advantages:**

- Reduces context size.
- Preserves important historical information.
- Supports longer conversations.

**Limitations:**

- Summarization may omit important details.
- Summaries can introduce inaccuracies.
- Additional model calls may increase cost.

### 11.4 Hybrid Strategy

A hybrid strategy combines several approaches.

For example:

- Preserve system and developer instructions.
- Keep a summary of older interactions.
- Retain the most recent messages.
- Remove irrelevant or redundant content.

```mermaid
flowchart TD
    A["Full Conversation History"] --> B["Identify Important Information"]
    B --> C["Summarize Older Messages"]
    C --> D["Retain Recent Messages"]
    D --> E["Combine with Instructions"]
    E --> F["Final Context"]
    F --> G["LLM Request"]
```

This approach provides a balance between context continuity and token efficiency.

## 12. Conversation History vs. Long-Term Memory

Conversation history and long-term memory are related but different concepts.

**Conversation history** stores messages from a specific interaction.

**Long-term memory** stores selected information that may be useful across multiple conversations.

For example:

| Information | Conversation History | Long-Term Memory |
|---|---|---|
| Current question about WAN settings | Yes | Usually no |
| Previous troubleshooting steps | Yes | Possibly |
| User's preferred response language | Possibly | Yes, if appropriate |
| A temporary error message | Yes | Usually no |
| A recurring device preference | Possibly | Yes, if useful |

A conversational application may use both.

However, long-term memory requires additional decisions about what information should be stored, how it should be retrieved, and how users can control it.

These topics will become more important when we study RAG and AI Agent Engineering.

## 13. Privacy and Security Considerations

Conversation history may contain personal information, technical details, credentials, or other sensitive data.

Developers must consider how conversation data is collected, stored, accessed, and deleted.

Important practices include:

- Store only information required by the application.
- Avoid storing passwords, API keys, or other secrets in conversation logs.
- Authenticate users before retrieving private conversations.
- Verify that users can access only their own conversations.
- Encrypt sensitive data where appropriate.
- Define data retention and deletion policies.
- Avoid exposing conversation content in application logs.
- Follow applicable privacy and data protection requirements.

Session identifiers should not be treated as authentication credentials. A session ID alone must not grant access to private conversation data.

## 14. Complete Example: Multi-Session Chat Application

The following example demonstrates how to maintain multiple conversation histories in memory.

It uses a dictionary to associate each session with its own message list.

```python
from openai import OpenAI

client = OpenAI()

MODEL_NAME = "YOUR_MODEL_NAME"

SYSTEM_MESSAGE = {
    "role": "system",
    "content": (
        "You are a networking technical support assistant. "
        "Provide clear and practical answers."
    )
}

conversations = {}


def get_messages(session_id):
    if session_id not in conversations:
        conversations[session_id] = [SYSTEM_MESSAGE.copy()]

    return conversations[session_id]


def ask_llm(messages):
    response = client.chat.completions.create(
        model=MODEL_NAME,
        messages=messages
    )

    return response.choices[0].message.content


def chat(session_id, question):
    messages = get_messages(session_id)

    messages.append({
        "role": "user",
        "content": question
    })

    try:
        answer = ask_llm(messages)

        messages.append({
            "role": "assistant",
            "content": answer
        })

        return answer

    except Exception:
        messages.pop()
        raise


def main():
    print("Multi-Session Technical Support Assistant")
    print("Enter a session ID to start or continue a conversation.")
    print("Type 'exit' to quit.")

    while True:
        session_id = input("\nSession ID: ").strip()

        if session_id.lower() == "exit":
            break

        if not session_id:
            print("Please enter a session ID.")
            continue

        question = input("You: ").strip()

        if not question:
            print("Please enter a question.")
            continue

        try:
            answer = chat(session_id, question)
            print(f"\nAssistant: {answer}")

        except Exception as error:
            print(f"\nRequest failed: {error}")


if __name__ == "__main__":
    main()
```

This is a learning example, not a production session-management implementation.

A production application should use authenticated user identities, persistent storage, access controls, and appropriate conversation lifecycle management.

## 15. Practical Exercises

### Exercise 1: Build a Multi-Turn Conversation

Create a chat application that allows users to ask several questions without losing previous context.

Test the following interaction:

1. What is a WAN port?
2. How is it different from a LAN port?
3. Can I connect a computer to it?

Observe whether the model understands the follow-up questions.

### Exercise 2: Implement Session Management

Modify the application so that two different session IDs maintain separate conversations.

Test whether one session can access another session's history.

### Exercise 3: Add a Clear Conversation Function

Add a command that removes the history of the current session while preserving the initial system instruction.

### Exercise 4: Implement a Sliding Window

Modify the conversation management logic to retain only the latest six messages, in addition to the system instruction.

Consider what happens when the user refers to information from an older message.

### Exercise 5: Design a Conversation Database

Design a simple database structure for storing:

- Users.
- Conversations.
- Messages.

Identify the primary keys and relationships.

## 16. Key Takeaways

- Conversation history allows an LLM application to support multi-turn interactions.
- Models can use previous messages when the application supplies them as context.
- Messages are commonly organized using roles and content.
- Session identifiers help separate different conversations.
- In-memory storage is useful for learning but does not provide persistence.
- Databases allow conversation history to survive application restarts.
- Context windows limit the amount of information a model can process.
- Full history, sliding windows, summarization, and hybrid strategies are common context-management approaches.
- Conversation history is different from long-term memory.
- Privacy, authentication, and data retention are essential parts of conversation management.

## 17. Further Reading

- [OpenAI Conversation State Guide](https://platform.openai.com/docs/guides/conversation-state)
- [OpenAI Chat Completions API](https://platform.openai.com/docs/api-reference/chat)
- [OpenAI Responses API](https://platform.openai.com/docs/api-reference/responses)
- [tiktoken GitHub Repository](https://github.com/openai/tiktoken)
- [Python Dictionaries](https://docs.python.org/3/tutorial/datastructures.html#dictionaries)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## Next Lesson

[Streaming Responses](./streaming-responses.md)
