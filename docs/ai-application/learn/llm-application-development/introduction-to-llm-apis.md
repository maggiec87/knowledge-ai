---
title: Introduction to LLM APIs
sidebar_position: 1
---

# Introduction to LLM APIs

## 1. Overview

Large Language Models are powerful, but most developers do not run these models directly on their own computers. Instead, they access models hosted by external providers through Application Programming Interfaces (APIs).

An LLM API allows an application to send text, instructions, or other supported inputs to a language model and receive generated responses.

For example, a technical support application might send the following question to an LLM API:

> How do I reset my router to factory settings?

The API forwards the request to a language model, receives the generated answer, and returns it to the application.

This process allows developers to integrate AI capabilities into websites, mobile applications, internal tools, and automated workflows without building or hosting a language model themselves.

In this lesson, you will learn how LLM APIs work, how applications communicate with model providers, and what developers need to understand before making their first API request.

## 2. Learning Objectives

After completing this lesson, you will be able to:

- Explain what an API is and why LLM applications use APIs.
- Understand the relationship between an application, an API, and a language model.
- Describe the basic HTTP request and response process.
- Identify the main components of an LLM API request.
- Understand API keys and authentication.
- Recognize common API response fields and error codes.
- Explain the difference between hosted LLM APIs and locally deployed models.

## 3. What Is an API?

API stands for Application Programming Interface.

An API defines how one software system can communicate with another. It provides a set of rules, operations, and data formats that applications use to exchange information.

Instead of accessing another system's internal implementation, a developer interacts with its API through a defined interface.

### 3.1 A Simple Example

Imagine a weather application that needs to display the current temperature.

The application does not need to operate a weather station or collect weather data itself. It can request the information from a weather service through an API.

The process looks like this:

```mermaid
flowchart LR
    A["Weather Application"] -->|"Request weather data"| B["Weather API"]
    B -->|"Query data"| C["Weather Service"]
    C -->|"Weather information"| B
    B -->|"API response"| A
```

The same principle applies to LLM APIs.

Instead of implementing a language model, an application sends a request to a model provider and receives the generated output.

### 3.2 Why Use an API?

APIs allow developers to use capabilities provided by other systems without implementing everything themselves.

For LLM applications, APIs provide several advantages:

| Advantage | Description |
|---|---|
| Access to powerful models | Use models hosted by specialized providers. |
| Faster development | Integrate AI capabilities without building a model from scratch. |
| Scalability | Use provider-managed infrastructure to handle model workloads. |
| Model flexibility | Switch between supported models or providers when necessary. |
| Integration | Connect language models with existing applications and services. |

However, API-based applications also depend on external services. Developers need to consider network availability, request limits, API costs, provider policies, and service reliability.

## 4. What Is an LLM API?

An LLM API is an interface that allows software applications to interact with a language model.

A typical LLM API supports operations such as:

- Sending prompts and receiving generated text.
- Providing conversation history.
- Controlling generation parameters.
- Requesting structured outputs.
- Streaming generated content.
- Submitting supported multimodal inputs, such as images or audio.

The exact capabilities depend on the model and provider.

### 4.1 Basic LLM API Architecture

An LLM application usually contains several components:

```mermaid
flowchart TD
    U["User"] --> UI["Application Interface"]
    UI --> B["Application Backend"]
    B --> R["Build API Request"]
    R --> API["LLM API Endpoint"]
    API --> M["Hosted Language Model"]
    M --> API
    API --> B
    B --> UI
    UI --> U
```

Each component has a different responsibility.

| Component | Responsibility |
|---|---|
| User Interface | Collects user input and displays generated responses. |
| Application Backend | Handles business logic, user sessions, and API communication. |
| API Request | Contains the prompt, model selection, and generation parameters. |
| LLM API Endpoint | Receives requests and returns model outputs. |
| Language Model | Processes the input and generates a response. |

The application backend is particularly important. It acts as the intermediary between the user interface and the model provider.

It can also handle authentication, input validation, conversation history, error handling, and other application logic.

### 4.2 Hosted Models vs. Local Models

There are two common ways to make a language model available to an application.

**Hosted LLM APIs**

The model runs on infrastructure managed by a model provider. The application communicates with it through an API.

Examples include:

- OpenAI API
- Anthropic API
- Google Gemini API

**Locally Deployed Models**

The model runs on infrastructure controlled by the developer or organization. The application communicates with the locally deployed model through a local or private API.

Examples include:

- Ollama
- vLLM
- Hugging Face TGI

| Comparison | Hosted API | Local Deployment |
|---|---|---|
| Infrastructure | Managed by the provider | Managed by the organization |
| Initial setup | Usually simpler | Requires model deployment and configuration |
| Hardware | Provider-managed | Requires suitable local or cloud hardware |
| Cost model | Often usage-based | Infrastructure and operational costs |
| Data control | Depends on provider policies and configuration | Greater infrastructure-level control |
| Maintenance | Provider manages model infrastructure | Organization manages deployment |
| Scalability | Depends on provider capacity and limits | Depends on available infrastructure |

Neither approach is universally better. The choice depends on cost, privacy, performance, infrastructure, and operational requirements.

## 5. How HTTP APIs Work

Most LLM APIs are accessed through HTTP or HTTPS.

HTTP is a communication protocol used by applications to exchange information over a network. HTTPS is its encrypted version.

When an application calls an LLM API, it typically sends an HTTP request containing:

1. An endpoint URL.
2. An HTTP method.
3. Authentication information.
4. Request headers.
5. A request body.

The API processes the request and returns an HTTP response.

### 5.1 HTTP Methods

HTTP methods describe the type of operation a client wants to perform.

Common methods include:

| Method | Purpose | Typical Use |
|---|---|---|
| GET | Retrieve information | Retrieve model information where supported |
| POST | Submit data or perform an operation | Send prompts to an LLM |
| PUT | Replace a resource | Update a resource where supported |
| PATCH | Partially update a resource | Modify selected resource fields |
| DELETE | Remove a resource | Delete a resource where supported |

For most text-generation requests, applications use the POST method because they need to submit input data to the model.

### 5.2 API Endpoints

An API endpoint is a URL that identifies a specific API operation.

For example, an LLM provider may expose an endpoint for generating model responses.

A simplified endpoint might look like this:

```text
https://api.example.com/v1/chat/completions
```

This is an illustrative URL, not a real service endpoint.

Different providers use different endpoint paths and request formats. Some also offer multiple API styles for text generation, conversations, embeddings, and other capabilities.

### 5.3 HTTP Request Structure

A simplified LLM API request might look like this:

```http
POST /v1/chat/completions HTTP/1.1
Host: api.example.com
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json

{
  "model": "example-model",
  "messages": [
    {
      "role": "user",
      "content": "What does the WPS button do?"
    }
  ]
}
```

The request contains several important elements:

| Element | Description |
|---|---|
| POST | HTTP method used to submit the request. |
| Endpoint | API URL that receives the request. |
| Authorization | Authentication information. |
| Content-Type | Indicates that the request body uses JSON. |
| model | Identifies the model to use. |
| messages | Contains the conversation input. |

The example uses a chat-completions-style request format. Other APIs may use different field names and structures.

### 5.4 HTTP Response Structure

After processing the request, the API returns an HTTP response.

A simplified response might look like this:

```json
{
  "id": "response-example-123",
  "model": "example-model",
  "choices": [
    {
      "message": {
        "role": "assistant",
        "content": "The WPS button allows compatible wireless devices to connect to a Wi-Fi network using Wi-Fi Protected Setup."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 18,
    "completion_tokens": 25,
    "total_tokens": 43
  }
}
```

The exact response structure depends on the API provider and endpoint.

Common response fields include:

| Field | Description |
|---|---|
| id | Unique identifier for the response. |
| model | Model used to generate the response. |
| choices | Contains one or more generated outputs in this API format. |
| message | Contains the generated assistant message. |
| content | Generated text. |
| finish_reason | Indicates why generation stopped. |
| usage | Provides token usage information when available. |

The application extracts the relevant response content and displays it to the user.

## 6. Authentication and API Keys

Most hosted LLM providers require authentication before allowing applications to access their APIs.

An API key is a credential used to identify and authorize an application or account.

It is commonly sent through an HTTP request header.

For example:

```http
Authorization: Bearer YOUR_API_KEY
```

The API provider validates the key and determines whether the request is authorized.

### 6.1 How API Authentication Works

```mermaid
sequenceDiagram
    participant App as Application Backend
    participant API as LLM API
    participant Auth as Authentication Service

    App->>API: Send request with API key
    API->>Auth: Validate API key
    Auth-->>API: Authentication result
    alt Valid key
        API->>API: Process model request
        API-->>App: Generated response
    else Invalid key
        API-->>App: Authentication error
    end
```

### 6.2 Protecting API Keys

API keys must be treated as sensitive credentials.

Never place a production API key directly in frontend JavaScript, public source code, or a publicly accessible repository.

A safer approach is to store the key in an environment variable and access it from the backend.

For example, on Windows PowerShell:

```powershell
$env:OPENAI_API_KEY = "your-api-key"
```

In Python:

```python
import os

api_key = os.getenv("OPENAI_API_KEY")

if not api_key:
    raise RuntimeError("OPENAI_API_KEY is not configured.")
```

For production applications, use a secure secrets manager or an equivalent deployment secret-management mechanism.

Important security practices include:

- Keep API keys on the server side.
- Do not commit API keys to Git repositories.
- Do not include API keys in browser requests.
- Rotate keys if they are exposed.
- Use separate credentials for development and production where appropriate.
- Apply usage limits and monitor API activity.

## 7. Main Components of an LLM API Request

Although providers use different request formats, most LLM requests contain several common concepts.

### 7.1 Model

The model parameter specifies which language model should process the request.

For example:

```json
{
  "model": "example-model"
}
```

Different models may vary in:

- Reasoning capabilities.
- Response quality.
- Generation speed.
- Context window size.
- Multimodal capabilities.
- Pricing and availability.

Model selection is an important engineering decision because it affects application performance, cost, and user experience.

### 7.2 Messages and Roles

Chat-based APIs commonly represent conversation input as a list of messages.

Each message contains a role and content.

Common roles include:

| Role | Purpose |
|---|---|
| system | Provides high-level instructions or behavioral constraints where supported. |
| developer | Defines application-level instructions where supported. |
| user | Contains user input. |
| assistant | Contains model-generated responses. |
| tool | Contains results returned by a tool. |

Not every API uses exactly the same role structure. Some providers combine or rename certain roles.

Example:

```json
{
  "messages": [
    {
      "role": "system",
      "content": "You are a technical support assistant."
    },
    {
      "role": "user",
      "content": "How do I reset my router?"
    }
  ]
}
```

The model uses the supplied messages as context when generating a response.

### 7.3 Generation Parameters

Generation parameters control aspects of model output.

Common parameters include:

| Parameter | Purpose |
|---|---|
| temperature | Controls the degree of randomness in generation where supported. |
| max_tokens or equivalent | Limits the amount of generated output where supported. |
| top_p | Controls token selection using cumulative probability where supported. |
| stop | Defines sequences that can stop generation where supported. |
| response format | Specifies an expected output format where supported. |

Example:

```json
{
  "model": "example-model",
  "messages": [
    {
      "role": "user",
      "content": "Explain what a WAN port does."
    }
  ],
  "temperature": 0.3
}
```

A lower temperature often produces more consistent responses, while a higher temperature may produce more varied outputs.

However, parameter behavior and availability vary by model and provider. Developers should consult the selected model's documentation rather than assuming every parameter is supported.

## 8. Understanding API Errors

Not every API request succeeds.

A request may fail because of authentication problems, invalid parameters, rate limits, network issues, or provider-side service failures.

HTTP status codes help developers identify the general category of an error.

| Status Code | Meaning | Common Cause |
|---|---|---|
| 200 | OK | Request completed successfully. |
| 400 | Bad Request | Invalid request format or parameters. |
| 401 | Unauthorized | Missing or invalid authentication credentials. |
| 403 | Forbidden | Access is not permitted. |
| 404 | Not Found | Endpoint or requested resource does not exist. |
| 429 | Too Many Requests | Rate limit or usage quota exceeded. |
| 500 | Internal Server Error | Server-side processing error. |
| 502 | Bad Gateway | Upstream service returned an invalid response. |
| 503 | Service Unavailable | Service is temporarily unavailable. |

### 8.1 Basic Error-Handling Strategy

A reliable application should not assume that every API call will succeed.

A basic error-handling strategy includes:

1. Check the HTTP status code.
2. Read the error response.
3. Identify whether the failure is temporary or permanent.
4. Retry temporary failures when appropriate.
5. Inform the user if the request cannot be completed.
6. Log useful diagnostic information without exposing secrets or sensitive data.

For example:

```python
import requests

try:
    response = requests.post(
        "https://api.example.com/v1/chat/completions",
        headers={
            "Authorization": "Bearer YOUR_API_KEY",
            "Content-Type": "application/json"
        },
        json={
            "model": "example-model",
            "messages": [
                {
                    "role": "user",
                    "content": "What is a WAN port?"
                }
            ]
        },
        timeout=30
    )

    response.raise_for_status()

    data = response.json()
    print(data)

except requests.exceptions.Timeout:
    print("The API request timed out.")

except requests.exceptions.HTTPError as error:
    print(f"HTTP error: {error}")

except requests.exceptions.RequestException as error:
    print(f"Request failed: {error}")
```

This example demonstrates HTTP communication and error handling. The endpoint, authentication value, model name, and request format must be replaced with values supported by the actual provider.

For production applications, avoid printing raw credentials or sensitive request data in logs.

## 9. API Costs and Usage

Many hosted LLM APIs charge based on usage.

A common pricing model is based on tokens.

Two important usage categories are:

- **Input tokens:** Tokens sent to the model, including prompts and conversation context.
- **Output tokens:** Tokens generated by the model.

Some providers also charge differently for cached input, multimodal processing, or other specialized operations.

A simplified cost model is:

```text
Total Cost =
(Input Tokens / 1,000,000 × Input Price)
+
(Output Tokens / 1,000,000 × Output Price)
```

Actual pricing depends on the selected provider, model, and billing rules.

### 9.1 Factors That Affect API Costs

Several factors can increase API usage:

- Long system prompts.
- Large conversation histories.
- Repeated requests.
- Large document inputs.
- Long generated responses.
- High request volume.

For example, a conversational application that sends the entire conversation history with every request may consume more input tokens as the conversation grows.

Later lessons will introduce conversation management and other techniques for controlling context size and application costs.

## 10. Practical Exercise: Understand an LLM API Request

In this exercise, you will examine the structure of a simplified API request.

### Exercise 1: Identify Request Components

Consider the following request:

```json
{
  "model": "example-model",
  "messages": [
    {
      "role": "system",
      "content": "You are a networking support assistant."
    },
    {
      "role": "user",
      "content": "What is the difference between WAN and LAN ports?"
    }
  ],
  "temperature": 0.3
}
```

Answer the following questions:

1. Which field identifies the language model?
2. Which message contains the application instruction?
3. Which message contains the user's question?
4. What does the temperature parameter control?
5. Which part of the request contains the conversation context?

### Exercise 2: Design an API Request

Create a simplified request for an AI assistant that answers questions about router configuration.

Requirements:

- Select a model.
- Add an instruction defining the assistant's role.
- Add a user question.
- Set an appropriate generation parameter if supported.

Example user question:

> How can I configure a router to use a static IP address?

You do not need to send the request to a real API. Focus on understanding the request structure.

### Exercise 3: Identify API Errors

Match each situation with the most likely HTTP status code:

| Situation | Status Code |
|---|---|
| The API key is invalid. | ? |
| The application sends too many requests. | ? |
| The request contains an unsupported parameter. | ? |
| The API service is temporarily unavailable. | ? |

## 11. Key Takeaways

- An API allows different software systems to communicate through a defined interface.
- LLM APIs provide access to language models hosted by external providers.
- Most LLM API integrations use HTTP or HTTPS.
- API requests commonly contain a model identifier, messages, authentication information, and generation parameters.
- API responses contain generated content and may include token usage and other metadata.
- API keys must be protected and should remain on the backend.
- Developers need to handle authentication errors, invalid requests, rate limits, and service failures.
- API usage may incur costs based on input tokens, output tokens, or other provider-specific billing rules.
- Understanding API communication is a prerequisite for building practical LLM-powered applications.

## 12. Further Reading

- [OpenAI API Documentation](https://platform.openai.com/docs/overview)
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference)
- [Anthropic API Documentation](https://docs.anthropic.com/)
- [Google Gemini API Documentation](https://ai.google.dev/gemini-api/docs)
- [MDN: HTTP Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [MDN: HTTP Request Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)
- [Python Requests Documentation](https://requests.readthedocs.io/en/latest/)

## Next Lesson

[Python Fundamentals for AI Applications](./python-fundamentals-for-ai-applications.md)
