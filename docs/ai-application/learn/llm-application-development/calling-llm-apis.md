---
title: Calling LLM APIs
sidebar_position: 3
---

# Calling LLM APIs

## 1. Overview

An LLM API provides access to a language model, but an application still needs code to communicate with that API.

Calling an LLM API means sending a structured request to a model provider and receiving the model's response.

In Python applications, this usually involves:

1. Loading API credentials.
2. Initializing an API client.
3. Preparing messages and model parameters.
4. Sending a request.
5. Receiving the response.
6. Extracting the generated content.
7. Handling errors.

This lesson explains how to implement these steps using Python.

We will use the OpenAI Python SDK as a practical example. The same general integration concepts apply to other providers, although their SDKs, endpoints, and request formats may differ.

## 2. Learning Objectives

After completing this lesson, you will be able to:

- Understand the role of an SDK in API integration.
- Install and configure an LLM provider's Python SDK.
- Initialize an API client.
- Construct and send an LLM request.
- Configure model parameters.
- Extract generated content from an API response.
- Handle API errors and timeouts.
- Organize API integration into reusable Python functions.
- Understand basic considerations for API reliability and cost.

## 3. The API Integration Workflow

An LLM API call connects a Python application to a hosted language model.

The application prepares the request, sends it to the provider, and processes the returned result.

```mermaid
sequenceDiagram
    participant User
    participant App as Python Application
    participant SDK as Python SDK
    participant API as LLM API
    participant Model as Language Model

    User->>App: Submit a question
    App->>App: Build messages
    App->>SDK: Send request
    SDK->>API: HTTP request
    API->>Model: Process input
    Model-->>API: Generate response
    API-->>SDK: API response
    SDK-->>App: Parsed response
    App-->>User: Display answer
```

Each component has a specific responsibility.

| Component | Responsibility |
|---|---|
| Python Application | Manages application logic |
| Python SDK | Simplifies API communication |
| LLM API | Receives and processes requests |
| Language Model | Generates the response |

## 4. What Is an SDK?

SDK stands for Software Development Kit.

An SDK provides libraries, methods, and utilities that simplify interaction with a software platform or API.

Without an SDK, developers may need to construct HTTP requests manually, manage headers, serialize JSON, and parse responses.

An SDK provides higher-level methods for performing these operations.

### 4.1 Direct HTTP Requests vs. SDKs

There are two common ways to communicate with an LLM API.

**Direct HTTP Requests**

The application uses an HTTP library, such as Python Requests, to construct and send requests.

```python
import requests

response = requests.post(
    "https://api.example.com/v1/example",
    headers={
        "Authorization": "Bearer YOUR_API_KEY",
        "Content-Type": "application/json"
    },
    json={
        "model": "example-model",
        "input": "Explain what a WAN port does."
    },
    timeout=30
)
```

This approach provides direct control over the HTTP request.

**Using an SDK**

The application uses a provider's Python package to communicate with the API.

```python
from openai import OpenAI

client = OpenAI()

response = client.responses.create(
    model="YOUR_MODEL_NAME",
    input="Explain what a WAN port does."
)
```

The SDK handles many lower-level communication details.

| Comparison | Direct HTTP | SDK |
|---|---|---|
| Request construction | Manual | Usually simplified |
| Response parsing | Manual | Often handled by the SDK |
| Control | More direct control | Provider-defined interface |
| Development effort | More implementation work | Usually less code |
| Provider-specific features | Must be implemented manually | Often exposed through SDK methods |

For most beginners, using an official SDK is a practical starting point.

## 5. Set Up the Development Environment

### 5.1 Create a Project Directory

Create a directory for the application.

```text
llm-api-demo/
├── .env
├── .gitignore
├── main.py
└── requirements.txt
```

### 5.2 Create a Virtual Environment

Run:

```bash
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

On macOS or Linux:

```bash
source .venv/bin/activate
```

### 5.3 Install the OpenAI Python SDK

```bash
pip install openai python-dotenv
```

Create a `requirements.txt` file:

```text
openai
python-dotenv
```

The SDK version and available features may change over time. Refer to the official documentation for current usage.

### 5.4 Configure the API Key

Create a `.env` file:

```text
OPENAI_API_KEY=your-api-key
OPENAI_MODEL=your-model-name
```

Replace the example values with credentials and a model identifier available to your account.

Add `.env` to `.gitignore`:

```text
.env
.venv/
__pycache__/
```

Do not commit API credentials to a public repository.

## 6. Initialize the API Client

The OpenAI Python SDK provides a client for communicating with the API.

```python
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI()
```

The client reads the `OPENAI_API_KEY` environment variable by default.

You can also explicitly pass the API key:

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)
```

For local development, environment variables are preferable to hardcoding credentials in the source code.

## 7. Make Your First API Call

The OpenAI Responses API provides an interface for generating model responses.

Example:

```python
from openai import OpenAI

client = OpenAI()

response = client.responses.create(
    model="YOUR_MODEL_NAME",
    input="Explain the difference between WAN and LAN ports."
)

print(response.output_text)
```

Replace `YOUR_MODEL_NAME` with a model available to your account.

Let's examine the main components.

| Component | Description |
|---|---|
| `OpenAI()` | Creates an API client |
| `responses.create()` | Sends a request to generate a response |
| `model` | Specifies the model |
| `input` | Provides the input to the model |
| `output_text` | Provides a convenient way to access generated text |

The API returns a response object. The SDK provides convenient attributes and methods for accessing its content.

The response may also contain metadata such as identifiers, usage information, and other output items.

## 8. Sending Instructions and User Input

An application often needs to provide both instructions and user input.

For example, a technical support assistant may need to follow a defined role and communication style.

With the Responses API, an application can provide instructions separately from the user input.

```python
from openai import OpenAI

client = OpenAI()

response = client.responses.create(
    model="YOUR_MODEL_NAME",
    instructions=(
        "You are a technical support assistant. "
        "Provide clear and concise answers about networking devices. "
        "If information is unavailable, state that clearly."
    ),
    input="What does the WPS button do?"
)

print(response.output_text)
```

This separation makes the application easier to maintain.

- Instructions define the assistant's behavior.
- Input contains the current task or question.

For more complex applications, instructions can be stored in configuration files or maintained as reusable prompt templates.

## 9. Using Structured Messages

Some API interfaces use a list of messages with roles to represent conversations.

For example, the Chat Completions API uses a message-based request structure.

```python
from openai import OpenAI

client = OpenAI()

response = client.chat.completions.create(
    model="YOUR_MODEL_NAME",
    messages=[
        {
            "role": "system",
            "content": "You are a technical support assistant."
        },
        {
            "role": "user",
            "content": "What is the difference between WAN and LAN ports?"
        }
    ]
)

answer = response.choices[0].message.content

print(answer)
```

This example uses a different API interface from the Responses API.

Do not assume that request and response objects are interchangeable between the two interfaces.

| Responses API | Chat Completions API |
|---|---|
| Uses `responses.create()` | Uses `chat.completions.create()` |
| Commonly uses `input` and `instructions` | Uses a `messages` array |
| Convenient text access through `output_text` | Common text access through `choices[0].message.content` |
| Supports response-oriented workflows | Uses a message-completion structure |

Both interfaces can support LLM application development. Choose one based on the provider's current capabilities and the requirements of your application.

## 10. Configuring Model Parameters

Model parameters influence how a model generates responses.

The available parameters depend on the API, model, and endpoint.

Common concepts include:

### 10.1 Temperature

Temperature influences the randomness of generated output where supported.

A lower temperature often produces more consistent responses.

A higher temperature may produce more varied responses.

For example, a technical support assistant usually benefits from predictable answers.

Some APIs or models may not support temperature configuration, or may restrict its available values.

### 10.2 Output Length

Applications often need to control the maximum amount of generated content.

The parameter name varies by API. For example, some interfaces use `max_output_tokens`, while others use a different field.

Limiting output length can help control response size and usage costs.

### 10.3 Model Selection

Different models may have different strengths.

Consider the following factors:

- Accuracy.
- Reasoning capability.
- Response speed.
- Context window.
- Multimodal support.
- Cost.
- API availability.

The most capable model is not necessarily the best choice for every application task.

A simple classification task may not require the same model as a complex technical reasoning task.

## 11. Extracting and Processing Responses

An API response should be treated as structured data, not just a block of text.

The application may need to:

- Extract the generated content.
- Check whether the response is empty.
- Record token usage.
- Store the response.
- Return the result to the user interface.

For the Responses API:

```python
answer = response.output_text

if answer:
    print(answer)
else:
    print("No text response was returned.")
```

For Chat Completions:

```python
answer = response.choices[0].message.content

if answer:
    print(answer)
else:
    print("No text response was returned.")
```

The correct extraction method depends on the API interface and the type of output requested.

For multimodal or structured responses, additional processing may be required.

## 12. Building a Reusable API Function

Instead of placing API calls throughout the application, create a reusable function.

Example:

```python
from openai import OpenAI

client = OpenAI()


def ask_llm(question):
    response = client.responses.create(
        model="YOUR_MODEL_NAME",
        instructions=(
            "You are a technical support assistant. "
            "Answer networking questions clearly and accurately."
        ),
        input=question
    )

    return response.output_text


question = "How do I configure a static IP address?"
answer = ask_llm(question)

print(answer)
```

This design separates API communication from the rest of the application.

The function can later be extended to support:

- Conversation history.
- Streaming.
- Structured output.
- Logging.
- Retry mechanisms.
- Usage tracking.

## 13. Error Handling and Reliability

API requests can fail for different reasons.

Common failures include:

| Error | Possible Cause | Handling Strategy |
|---|---|---|
| Authentication error | Invalid API key | Check credentials |
| Permission error | Model or endpoint access unavailable | Verify account permissions |
| Rate-limit error | Too many requests | Apply controlled retries |
| Connection error | Network failure | Retry when appropriate |
| Timeout | Request takes too long | Configure timeout and handle failure |
| Server error | Provider-side problem | Retry temporary failures |

### 13.1 Basic Error Handling

The OpenAI Python SDK provides specific exception classes.

```python
from openai import (
    OpenAI,
    AuthenticationError,
    RateLimitError,
    APIConnectionError,
    APIStatusError
)

client = OpenAI()


def ask_llm(question):
    try:
        response = client.responses.create(
            model="YOUR_MODEL_NAME",
            input=question
        )

        return response.output_text

    except AuthenticationError:
        return "Authentication failed. Check the API key."

    except RateLimitError:
        return "The API rate limit was reached. Please try again later."

    except APIConnectionError:
        return "Unable to connect to the API service."

    except APIStatusError as error:
        return f"API request failed with status code {error.status_code}."
```

The exact exceptions and their behavior depend on the SDK version.

### 13.2 Timeouts and Retries

A timeout prevents an application from waiting indefinitely for a response.

```python
from openai import OpenAI

client = OpenAI(
    timeout=30.0,
    max_retries=2
)
```

This configures a 30-second timeout and a limited number of SDK-managed retries for supported transient failures.

Retries should be used carefully.

Unnecessary retries can increase costs and create additional load. For production applications, developers should consider retry limits, backoff strategies, request idempotency, and the possibility that a timed-out request may already have been processed.

## 14. Understanding Token Usage

LLM APIs often return usage information.

Token usage generally includes:

- Input tokens.
- Output tokens.
- Total tokens.

For a Responses API request:

```python
response = client.responses.create(
    model="YOUR_MODEL_NAME",
    input="Explain what a WAN port does."
)

print(response.usage)
```

For a Chat Completions request:

```python
response = client.chat.completions.create(
    model="YOUR_MODEL_NAME",
    messages=[
        {
            "role": "user",
            "content": "Explain what a WAN port does."
        }
    ]
)

print(response.usage)
```

Usage information helps developers monitor application costs and understand how much context and output the model consumes.

The exact usage fields depend on the API and model.

## 15. Complete Example: Command-Line LLM Assistant

The following example combines configuration, user input, API communication, response processing, and basic error handling.

Create `main.py`:

```python
import os

from dotenv import load_dotenv
from openai import (
    OpenAI,
    AuthenticationError,
    RateLimitError,
    APIConnectionError,
    APIStatusError
)

load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")
model_name = os.getenv("OPENAI_MODEL")

if not api_key:
    raise RuntimeError("OPENAI_API_KEY is not configured.")

if not model_name:
    raise RuntimeError("OPENAI_MODEL is not configured.")

client = OpenAI(api_key=api_key)


def ask_llm(question):
    try:
        response = client.responses.create(
            model=model_name,
            instructions=(
                "You are a networking technical support assistant. "
                "Provide clear and practical answers."
            ),
            input=question
        )

        return response.output_text

    except AuthenticationError:
        return "Authentication failed. Check the API key."

    except RateLimitError:
        return "The API rate limit was reached."

    except APIConnectionError:
        return "Unable to connect to the API."

    except APIStatusError as error:
        return f"API error: {error.status_code}"


def main():
    print("AI Technical Support Assistant")
    print("Type 'exit' to quit.")

    while True:
        question = input("\nYou: ").strip()

        if question.lower() == "exit":
            print("Goodbye.")
            break

        if not question:
            print("Please enter a question.")
            continue

        answer = ask_llm(question)

        print(f"\nAssistant: {answer}")


if __name__ == "__main__":
    main()
```

Run the application:

```bash
python main.py
```

This example is a basic single-turn assistant. Each question is sent independently. It does not yet preserve previous conversation context.

The next lesson will introduce conversation history and multi-turn interactions.

## 16. Practical Exercises

### Exercise 1: Make an API Request

Write a Python program that sends a question to an LLM API and displays the generated response.

Use a question related to networking devices.

### Exercise 2: Change the Instructions

Modify the assistant instructions to require:

- Short answers.
- Simple language.
- Step-by-step instructions when explaining configuration procedures.
- An explicit statement when the model does not know the answer.

Compare the responses before and after changing the instructions.

### Exercise 3: Create a Reusable Function

Create a function named `ask_llm()` that:

1. Accepts a question.
2. Sends the question to the API.
3. Extracts the generated text.
4. Returns the answer.

### Exercise 4: Handle API Errors

Modify your program to handle:

- Missing API keys.
- Authentication errors.
- Rate limits.
- Connection failures.

### Exercise 5: Track Token Usage

Print the usage information returned by the API.

Compare the token usage of a short question and a longer question.

## 17. Key Takeaways

- An SDK simplifies communication with an LLM API.
- Python applications can use either direct HTTP requests or provider SDKs.
- An API client manages communication with the model provider.
- Requests contain model identifiers, input content, instructions, and optional parameters.
- API responses contain generated content and may include usage metadata.
- Response extraction depends on the selected API interface.
- Error handling, timeouts, and controlled retries improve application reliability.
- Reusable functions make API integration easier to maintain.
- Token usage provides useful information for monitoring application costs.

## 18. Further Reading

- [OpenAI Python SDK](https://github.com/openai/openai-python)
- [OpenAI Responses API Guide](https://platform.openai.com/docs/guides/text)
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference/responses)
- [OpenAI Error Codes](https://platform.openai.com/docs/guides/error-codes)
- [Python Requests Documentation](https://requests.readthedocs.io/en/latest/)
- [Python Environment Variables](https://docs.python.org/3/library/os.html#os.getenv)

## Next Lesson

[Conversation Management and Chat History](./conversation-management-and-chat-history.md)
