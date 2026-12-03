---
title: Streaming Responses
sidebar_position: 5
---

# Streaming Responses

## 1. Overview

When an application sends a request to a Large Language Model, the model generates a response and returns it to the application.

In a traditional request-response workflow, the application waits until the entire response has been generated before displaying it to the user.

For short responses, this may be acceptable. However, when a model generates a long explanation, the user may need to wait several seconds before seeing any output.

Streaming solves this problem by allowing the application to receive and display generated content incrementally as it becomes available.

Instead of waiting for the complete response, the application can display the first part of the answer while the model continues generating the remaining content.

This creates a more responsive conversational experience.

In this lesson, you will learn how streaming works, how it differs from standard API responses, and how to implement streaming with Python.

## 2. Learning Objectives

After completing this lesson, you will be able to:

- Explain what streaming responses are.
- Understand the difference between standard and streaming API requests.
- Describe how Server-Sent Events (SSE) support streaming.
- Implement streaming responses using a Python SDK.
- Process response chunks incrementally.
- Build a command-line application with streaming output.
- Understand common streaming errors and limitations.

## 3. What Is Streaming?

Streaming is a method of delivering data progressively rather than waiting for an entire result to become available.

In an LLM application, streaming allows generated text to be delivered in smaller pieces as the model produces it.

These pieces are commonly called chunks or events.

For example, consider the question:

> How does a router connect to the internet?

A standard response might be returned as one complete block:

```text
A router connects to the internet through its WAN port. 
The WAN port links the router to an internet service provider's 
modem or network connection.
```

A streaming response may arrive in smaller pieces:

```text
A router
connects to
the internet
through its
WAN port.
The WAN port
links the router
to an internet
service provider...
```

The application displays each piece as it arrives.

### 3.1 Standard Response vs. Streaming Response

```mermaid
flowchart TD
    subgraph Standard["Standard Response"]
        A1["Send Request"] --> A2["Wait for Generation"]
        A2 --> A3["Receive Complete Response"]
        A3 --> A4["Display Answer"]
    end

    subgraph Streaming["Streaming Response"]
        B1["Send Request"] --> B2["Receive First Chunk"]
        B2 --> B3["Display Chunk"]
        B3 --> B4["Receive Next Chunk"]
        B4 --> B5["Display Chunk"]
        B5 --> B6["Continue Until Complete"]
    end
```

The key difference is when the application begins displaying the response.

| Aspect | Standard Response | Streaming Response |
|---|---|---|
| Response delivery | Complete response | Incremental chunks or events |
| First visible output | After generation completes | As soon as the first content arrives |
| User experience | May involve a longer wait | More interactive |
| Implementation | Usually simpler | Requires event or chunk processing |
| Connection handling | Request completes with response | Connection remains active during generation |

Streaming does not necessarily make the model generate the answer faster. It reduces the time users wait before seeing the first part of the response.

## 4. How Streaming Works

Most modern LLM providers support streaming through an HTTP connection that remains open while the response is generated.

A common implementation uses Server-Sent Events (SSE).

SSE is a mechanism for sending a continuous stream of events from a server to a client over an HTTP connection.

Each event contains data that the client can process.

### 4.1 Streaming Architecture

```mermaid
sequenceDiagram
    participant U as User
    participant A as Application
    participant API as LLM API
    participant M as Language Model

    U->>A: Submit question
    A->>API: Send streaming request
    API->>M: Start generation
    M-->>API: Generate first content
    API-->>A: Send event 1
    A-->>U: Display first content
    M-->>API: Generate more content
    API-->>A: Send event 2
    A-->>U: Display more content
    M-->>API: Finish generation
    API-->>A: Send completion event
    A-->>U: Complete response
```

The typical process is:

1. The application sends a request with streaming enabled.
2. The API starts model generation.
3. The server sends events as output becomes available.
4. The application receives and processes each event.
5. The interface displays new content.
6. The stream ends when generation is complete.

### 4.2 What Is a Chunk?

A chunk is a portion of data delivered during a streaming response.

A chunk may contain:

- Generated text.
- Metadata.
- Tool-call information.
- Usage information.
- Completion indicators.

Not every event contains user-visible text.

The application should therefore inspect the event type and extract the relevant content instead of assuming that every incoming event is a text fragment.

## 5. Streaming with the OpenAI Python SDK

The OpenAI Python SDK supports streaming through its API interfaces.

This section uses the Responses API.

### 5.1 Basic Streaming Request

```python
from openai import OpenAI

client = OpenAI()

stream = client.responses.create(
    model="YOUR_MODEL_NAME",
    input="Explain how a router connects to the internet.",
    stream=True
)

for event in stream:
    print(event)
```

The `stream=True` parameter requests a streaming response.

The application receives a sequence of events rather than a single completed response object.

### 5.2 Extracting Text Events

For a simple text-generation example, the application can process text delta events.

```python
from openai import OpenAI

client = OpenAI()

stream = client.responses.create(
    model="YOUR_MODEL_NAME",
    input="Explain how a router connects to the internet.",
    stream=True
)

for event in stream:
    if event.type == "response.output_text.delta":
        print(event.delta, end="", flush=True)
```

Important elements:

| Element | Description |
|---|---|
| `stream=True` | Enables streaming |
| `event` | Represents an event received from the API |
| `event.type` | Identifies the event type |
| `event.delta` | Contains an incremental text fragment for text delta events |
| `flush=True` | Requests immediate output from Python's standard output buffer |

The application displays text as it arrives.

Other event types may indicate response completion, errors, tool activity, or other state changes.

## 6. Building a Streaming Chat Application

A practical streaming application should accept user input, send the request, display incoming text, and handle errors.

Example:

```python
from openai import OpenAI

client = OpenAI()

MODEL_NAME = "YOUR_MODEL_NAME"


def stream_answer(question):
    stream = client.responses.create(
        model=MODEL_NAME,
        instructions=(
            "You are a networking technical support assistant. "
            "Provide clear and practical answers."
        ),
        input=question,
        stream=True
    )

    for event in stream:
        if event.type == "response.output_text.delta":
            print(event.delta, end="", flush=True)


def main():
    print("Streaming AI Technical Support Assistant")
    print("Type 'exit' to quit.")

    while True:
        question = input("\nYou: ").strip()

        if question.lower() == "exit":
            break

        if not question:
            print("Please enter a question.")
            continue

        print("\nAssistant: ")

        try:
            stream_answer(question)
            print()

        except Exception as error:
            print(f"\nRequest failed: {error}")


if __name__ == "__main__":
    main()
```

The application prints each text fragment as it arrives.

This improves the perceived responsiveness of the interface.

## 7. Streaming with Chat Completions

The Chat Completions API also supports streaming.

Example:

```python
from openai import OpenAI

client = OpenAI()

stream = client.chat.completions.create(
    model="YOUR_MODEL_NAME",
    messages=[
        {
            "role": "user",
            "content": "Explain the difference between WAN and LAN ports."
        }
    ],
    stream=True
)

for chunk in stream:
    content = chunk.choices[0].delta.content

    if content:
        print(content, end="", flush=True)
```

In this interface, the application processes incremental chunks.

The generated text is available through the delta field when the chunk contains text content.

The two API interfaces use different event and response structures. Developers should follow the documentation for the interface they choose.

## 8. Streaming in a Web Application

A command-line application displays streaming text directly in the terminal.

A web application needs to deliver the stream from its backend to the browser.

A common architecture is:

```mermaid
flowchart TD
    U["Browser User"] --> UI["Web Interface"]
    UI --> BE["Backend API"]
    BE --> LLM["LLM Provider API"]
    LLM --> BE
    BE -->|"Stream events"| UI
    UI -->|"Update displayed text"| U
```

The backend acts as an intermediary between the browser and the LLM provider.

This is important because API credentials should remain on the server side.

### 8.1 Common Transport Options

| Technology | Description | Typical Use |
|---|---|---|
| Server-Sent Events | Server sends events to the client over HTTP | One-way response streaming |
| WebSocket | Persistent two-way communication | Interactive real-time applications |
| HTTP streaming | Sends response data incrementally | Streaming API responses |

SSE is suitable for many text-generation interfaces because the main data flow is from the server to the browser.

WebSockets are more useful when both sides need frequent, independent communication.

The backend implementation must also consider buffering, client disconnections, cancellation, and resource cleanup.

## 9. Streaming Performance Metrics

Streaming introduces several performance measurements that help developers understand the user experience.

### 9.1 Time to First Token

Time to First Token (TTFT) measures the time between sending a request and receiving the first generated text content.

A lower TTFT generally means the user sees the response sooner.

### 9.2 Time Between Tokens

Time Between Tokens measures the interval between successive generated tokens or text fragments.

Consistent delivery can make the response appear smoother.

### 9.3 Total Generation Time

Total generation time measures the time required to complete the response.

### 9.4 Comparison

| Metric | What It Measures | User Experience Impact |
|---|---|---|
| TTFT | Time until first output | Initial responsiveness |
| Time Between Tokens | Interval between output fragments | Streaming smoothness |
| Total Generation Time | Time until completion | Overall waiting time |

These metrics should be interpreted carefully because an API event may contain multiple tokens, and network buffering can affect when the application receives each event.

## 10. Error Handling and Stream Interruption

Streaming applications must handle errors that occur before or during generation.

Possible problems include:

- Network disconnection.
- API authentication failure.
- Rate-limit errors.
- Provider-side service errors.
- Client cancellation.
- Unexpected event formats.

Unlike a standard response, a streaming request may already have delivered part of an answer when an error occurs.

The application should distinguish between a completed response and a partially delivered response.

For example:

```python
from openai import OpenAI, APIConnectionError, APIStatusError

client = OpenAI()


def stream_answer(question):
    try:
        stream = client.responses.create(
            model="YOUR_MODEL_NAME",
            input=question,
            stream=True
        )

        for event in stream:
            if event.type == "response.output_text.delta":
                print(event.delta, end="", flush=True)

            elif event.type == "response.completed":
                print("\n[Response completed]")

            elif event.type == "error":
                print("\n[Stream error received]")

    except APIConnectionError:
        print("\nNetwork connection failed.")

    except APIStatusError as error:
        print(f"\nAPI error: {error.status_code}")

    except Exception as error:
        print(f"\nUnexpected error: {error}")
```

This is a basic demonstration. Production code should inspect provider-specific error events and distinguish incomplete output from successful completion.

## 11. Streaming and Conversation History

Streaming and conversation management solve different problems.

- Conversation management preserves interaction context.
- Streaming delivers generated output incrementally.

They can be combined in the same application.

A multi-turn streaming application should:

1. Load the conversation history.
2. Add the new user message.
3. Send the messages to the model.
4. Display text fragments as they arrive.
5. Collect the complete generated response.
6. Save the completed assistant message to history.

Example using Chat Completions:

```python
from openai import OpenAI

client = OpenAI()

messages = [
    {
        "role": "system",
        "content": "You are a networking technical support assistant."
    }
]


def stream_chat(question):
    messages.append({
        "role": "user",
        "content": question
    })

    full_answer = ""

    try:
        stream = client.chat.completions.create(
            model="YOUR_MODEL_NAME",
            messages=messages,
            stream=True
        )

        for chunk in stream:
            content = chunk.choices[0].delta.content

            if content:
                full_answer += content
                print(content, end="", flush=True)

        messages.append({
            "role": "assistant",
            "content": full_answer
        })

        return full_answer

    except Exception:
        messages.pop()
        raise
```

The application collects each text fragment in `full_answer`.

Only after the stream completes successfully does it append the full assistant response to conversation history.

This avoids saving a partially generated answer as if it were complete.

A production implementation should also handle interrupted streams and define whether partial output should be retained, discarded, or marked as incomplete.

## 12. Streaming Limitations and Considerations

Streaming improves responsiveness, but it also introduces implementation complexity.

| Consideration | Explanation |
|---|---|
| Event processing | The application must process different event types. |
| Connection management | The stream must remain active while generation continues. |
| Error handling | Failures may occur after partial output has been delivered. |
| Cancellation | The application should stop generation when appropriate. |
| Output validation | Partial output cannot always be validated as a complete result. |
| Structured data | Incomplete JSON may not be valid until generation finishes. |
| User interface | The interface must update incrementally without excessive rendering overhead. |

Streaming is particularly useful for conversational assistants and long-form answers.

For tasks that require a complete structured object, it may be more appropriate to wait for the complete response before parsing and validating it.

## 13. Practical Exercises

### Exercise 1: Compare Standard and Streaming Responses

Send the same question using:

- A standard API request.
- A streaming API request.

Compare when the first visible text appears.

### Exercise 2: Build a Streaming Assistant

Create a command-line application that:

1. Accepts a user question.
2. Sends a streaming request.
3. Displays text fragments as they arrive.
4. Handles errors.
5. Allows the user to ask another question.

### Exercise 3: Collect the Complete Response

Modify your streaming code to store all received text fragments in a variable.

Print the complete response after generation finishes.

### Exercise 4: Combine Streaming and Conversation History

Extend your multi-turn assistant to support streaming responses while preserving previous conversation messages.

### Exercise 5: Measure Responsiveness

Record:

- Request start time.
- First text arrival time.
- Stream completion time.

Calculate TTFT and total generation time.

## 14. Key Takeaways

- Streaming delivers generated content incrementally.
- Standard requests return completed responses, while streaming requests provide events or chunks.
- Server-Sent Events are commonly used for one-way server-to-client streaming.
- The OpenAI SDK supports streaming through both Responses and Chat Completions interfaces.
- Applications should inspect event types rather than assuming every event contains text.
- Streaming improves perceived responsiveness but does not necessarily reduce total generation time.
- TTFT and total generation time are useful performance metrics.
- Streaming can be combined with conversation history.
- Applications must handle partial responses, connection failures, and stream cancellation.

## 15. Further Reading

- [OpenAI Streaming API Guide](https://platform.openai.com/docs/guides/streaming-responses)
- [OpenAI Python SDK](https://github.com/openai/openai-python)
- [MDN: Server-Sent Events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)
- [MDN: WebSockets](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
- [FastAPI Streaming Responses](https://fastapi.tiangolo.com/advanced/custom-response/#streamingresponse)

## Next Lesson

[Structured Data Extraction](./structured-data-extraction.md)
