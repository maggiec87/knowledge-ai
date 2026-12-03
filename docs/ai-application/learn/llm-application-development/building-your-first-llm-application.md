---
title: Building Your First LLM Application
sidebar_position: 7
---

# Building Your First LLM Application

## 1. Overview

So far, we have explored the fundamental technologies and programming techniques used to build LLM-powered applications.

We have learned how to:

- Understand and call LLM APIs.
- Use Python to develop AI applications.
- Manage conversation history.
- Stream generated responses.
- Extract structured information from text.

This lesson brings these concepts together in a practical project.

You will build an AI Technical Support Assistant using Python and an LLM API.

The application will allow users to ask networking-related questions, receive generated answers, maintain conversation history, and view responses as they are generated.

This project focuses on application engineering rather than advanced model capabilities. It will use direct LLM API calls without an external knowledge base.

Later, Module 4 will extend this application with Retrieval-Augmented Generation (RAG), allowing it to retrieve relevant information from product documentation before generating answers.

## 2. Learning Objectives

After completing this lesson, you will be able to:

- Design the basic architecture of an LLM application.
- Organize a Python application into reusable components.
- Configure an LLM API client securely.
- Accept and validate user input.
- Build prompts and send API requests.
- Maintain conversation history.
- Implement streaming responses.
- Handle common API and application errors.
- Understand how to test and improve a basic AI application.

## 3. Project Overview

### 3.1 Project: AI Technical Support Assistant

The application will simulate a basic technical support assistant for networking products.

Users can ask questions such as:

- What is the difference between WAN and LAN ports?
- How do I configure a static IP address?
- What does the WPS button do?
- How can I reset a router to factory settings?
- What should I check if the internet connection is unavailable?

The model will generate answers based on its existing knowledge and the conversation context supplied by the application.

**Important limitation:** At this stage, the application does not have access to actual product manuals, internal documentation, or product-specific databases. Its answers are generated from the model's existing knowledge and may not accurately reflect the specifications of a particular device.

This limitation will provide a practical reason to introduce RAG in the next module.

### 3.2 Application Features

The first version will include the following features:

| Feature | Description |
|---|---|
| User Input | Accept questions through a command-line interface |
| LLM Integration | Send questions to an LLM API |
| System Instructions | Define the assistant's role and response behavior |
| Conversation History | Preserve previous messages |
| Streaming | Display generated text incrementally |
| Conversation Reset | Start a new conversation |
| Error Handling | Handle common API and network errors |
| Configuration | Load API credentials and model settings from environment variables |

### 3.3 Application Architecture

The application follows a simple architecture.

```mermaid
flowchart TD
    U["User"] --> CLI["Command-Line Interface"]
    CLI --> INPUT["Input Validation"]
    INPUT --> CHAT["Conversation Manager"]
    CHAT --> PROMPT["Build Messages"]
    PROMPT --> API["LLM API Client"]
    API --> MODEL["Hosted Language Model"]
    MODEL --> API
    API --> STREAM["Process Streaming Response"]
    STREAM --> HISTORY["Update Conversation History"]
    HISTORY --> CLI
    CLI --> U
```

The application contains five main logical components:

1. **User Interface:** Collects user input and displays responses.
2. **Input Validation:** Checks whether the user has entered a valid question.
3. **Conversation Manager:** Maintains message history.
4. **LLM Client:** Sends requests to the model provider.
5. **Response Processor:** Processes and displays generated content.

Separating these responsibilities makes the application easier to maintain and extend.

## 4. Development Environment

### 4.1 Required Tools

| Tool | Purpose |
|---|---|
| Python 3.10+ | Main programming language |
| VS Code | Code editor |
| pip | Package management |
| OpenAI API | Access to a hosted language model |
| python-dotenv | Load environment variables |

You can use another compatible LLM provider, but the SDK and request code will need to be adapted.

### 4.2 Create the Project Directory

Create a directory named:

```text
ai-technical-support-assistant
```

The initial project structure will be:

```text
ai-technical-support-assistant/
│
├── .env
├── .gitignore
├── requirements.txt
└── main.py
```

### 4.3 Create a Virtual Environment

Open a terminal in the project directory.

Run:

```bash
python -m venv .venv
```

Activate the environment on Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

On macOS or Linux:

```bash
source .venv/bin/activate
```

A virtual environment isolates the project's Python dependencies from other applications.

### 4.4 Install Dependencies

Create `requirements.txt`:

```text
openai
python-dotenv
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

The `openai` package provides the API client, while `python-dotenv` loads configuration from the `.env` file.

## 5. Configure API Credentials

Create a `.env` file in the project root.

```text
OPENAI_API_KEY=your-api-key
OPENAI_MODEL=your-model-name
```

Replace the example values with your actual API credentials and a model available to your account.

The application will read these values at startup.

Create a `.gitignore` file:

```text
.env
.venv/
__pycache__/
*.pyc
```

This prevents local credentials and unnecessary Python files from being committed to Git.

For production deployment, use the hosting platform's secure environment-variable or secrets-management mechanism rather than relying on a local `.env` file.

## 6. Implement the Application

We will build the application step by step.

### 6.1 Import Required Libraries

Open `main.py`.

Add:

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
```

These libraries provide:

- Environment-variable access.
- Configuration loading.
- LLM API communication.
- Basic API error handling.

### 6.2 Load Application Configuration

Add:

```python
load_dotenv()

API_KEY = os.getenv("OPENAI_API_KEY")
MODEL_NAME = os.getenv("OPENAI_MODEL")

if not API_KEY:
    raise RuntimeError("OPENAI_API_KEY is not configured.")

if not MODEL_NAME:
    raise RuntimeError("OPENAI_MODEL is not configured.")
```

This code loads the configuration and checks whether the required values exist.

The application stops immediately if essential configuration is missing.

### 6.3 Initialize the LLM Client

Add:

```python
client = OpenAI(
    api_key=API_KEY,
    timeout=60.0,
    max_retries=2
)
```

The client provides the interface used to communicate with the API.

The timeout limits how long an individual request can wait, while the retry setting allows the SDK to retry certain transient failures.

### 6.4 Define System Instructions

The system instruction establishes the assistant's role and behavior.

Add:

```python
SYSTEM_MESSAGE = {
    "role": "system",
    "content": """
You are an AI technical support assistant specializing in networking devices.

Your responsibilities:
1. Explain networking concepts clearly.
2. Provide practical troubleshooting guidance.
3. Organize configuration procedures into steps.
4. Use simple and professional language.
5. Distinguish general networking knowledge from verified product specifications.
6. Never invent product-specific settings, features, or specifications.
7. If information is unavailable, clearly state that it cannot be verified.
8. Ask a clarification question when important technical details are missing.

Do not claim to have accessed product documentation or device information
unless that information has actually been provided to you.
"""
}
```

These instructions help define consistent application behavior.

However, a system instruction cannot guarantee factual accuracy. Without access to verified documentation, the model may still generate incorrect product-specific information.

### 6.5 Initialize Conversation History

Create an empty conversation history containing the system instruction.

```python
messages = [
    SYSTEM_MESSAGE.copy()
]
```

The application will append user messages and assistant responses to this list.

### 6.6 Implement the Streaming Function

Now create a function that sends conversation messages to the LLM API and processes streaming output.

```python
def stream_response(messages):
    stream = client.chat.completions.create(
        model=MODEL_NAME,
        messages=messages,
        stream=True
    )

    full_response = ""

    for chunk in stream:
        content = chunk.choices[0].delta.content

        if content:
            print(content, end="", flush=True)
            full_response += content

    return full_response
```

This function performs several operations:

1. Sends the conversation history to the API.
2. Requests streaming output.
3. Receives response chunks.
4. Extracts text from each chunk.
5. Displays the text immediately.
6. Collects the complete response.
7. Returns the complete answer after the stream finishes.

Collecting the complete response is important because the application needs to save it to conversation history.

### 6.7 Implement Conversation Management

Create a function to process each user question.

```python
def chat(question):
    messages.append({
        "role": "user",
        "content": question
    })

    try:
        answer = stream_response(messages)

        if not answer:
            messages.pop()
            print("\nNo text response was returned.")
            return

        messages.append({
            "role": "assistant",
            "content": answer
        })

    except Exception:
        messages.pop()
        raise
```

This function:

- Adds the user's question to the conversation.
- Sends the complete history to the model.
- Receives the generated answer.
- Saves the assistant response.
- Removes the unanswered user message if the request fails.

The application now supports multi-turn conversations.

### 6.8 Implement the Command-Line Interface

The command-line interface accepts user input and controls the conversation.

Add:

```python
def main():
    print("=" * 50)
    print("AI Technical Support Assistant")
    print("=" * 50)

    print("Ask questions about networking devices.")
    print("Commands:")
    print("  exit  - Quit the application")
    print("  clear - Start a new conversation")

    while True:
        question = input("\nYou: ").strip()

        if question.lower() == "exit":
            print("Goodbye.")
            break

        if question.lower() == "clear":
            messages.clear()
            messages.append(SYSTEM_MESSAGE.copy())

            print("Conversation history cleared.")
            continue

        if not question:
            print("Please enter a question.")
            continue

        print("\nAssistant: ")

        try:
            chat(question)

        except AuthenticationError:
            print("\nAuthentication failed. Check your API key.")

        except RateLimitError:
            print("\nAPI rate limit reached. Please try again later.")

        except APIConnectionError:
            print("\nUnable to connect to the API service.")

        except APIStatusError as error:
            print(f"\nAPI request failed: {error.status_code}")

        except Exception as error:
            print(f"\nUnexpected error: {error}")

        print()


if __name__ == "__main__":
    main()
```

The application now supports:

- Repeated user questions.
- Multi-turn conversation history.
- Streaming responses.
- Conversation reset.
- Basic API error handling.

## 7. Complete Application Code

The following is the complete `main.py` file.

You can copy it directly into your project.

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


# --------------------------------------------------
# 1. Load Configuration
# --------------------------------------------------

load_dotenv()

API_KEY = os.getenv("OPENAI_API_KEY")
MODEL_NAME = os.getenv("OPENAI_MODEL")

if not API_KEY:
    raise RuntimeError("OPENAI_API_KEY is not configured.")

if not MODEL_NAME:
    raise RuntimeError("OPENAI_MODEL is not configured.")


# --------------------------------------------------
# 2. Initialize LLM Client
# --------------------------------------------------

client = OpenAI(
    api_key=API_KEY,
    timeout=60.0,
    max_retries=2
)


# --------------------------------------------------
# 3. Define System Instructions
# --------------------------------------------------

SYSTEM_MESSAGE = {
    "role": "system",
    "content": """
You are an AI technical support assistant specializing in networking devices.

Your responsibilities:
1. Explain networking concepts clearly.
2. Provide practical troubleshooting guidance.
3. Organize configuration procedures into steps.
4. Use simple and professional language.
5. Distinguish general networking knowledge from verified product specifications.
6. Never invent product-specific settings, features, or specifications.
7. If information is unavailable, clearly state that it cannot be verified.
8. Ask a clarification question when important technical details are missing.

Do not claim to have accessed product documentation or device information
unless that information has actually been provided to you.
"""
}


# --------------------------------------------------
# 4. Initialize Conversation History
# --------------------------------------------------

messages = [
    SYSTEM_MESSAGE.copy()
]


# --------------------------------------------------
# 5. Streaming Response Function
# --------------------------------------------------

def stream_response(messages):

    stream = client.chat.completions.create(
        model=MODEL_NAME,
        messages=messages,
        stream=True
    )

    full_response = ""

    for chunk in stream:

        content = chunk.choices[0].delta.content

        if content:
            print(content, end="", flush=True)
            full_response += content

    return full_response


# --------------------------------------------------
# 6. Conversation Management
# --------------------------------------------------

def chat(question):

    messages.append({
        "role": "user",
        "content": question
    })

    try:
        answer = stream_response(messages)

        if not answer:
            messages.pop()
            print("\nNo text response was returned.")
            return

        messages.append({
            "role": "assistant",
            "content": answer
        })

    except Exception:
        messages.pop()
        raise


# --------------------------------------------------
# 7. Command-Line Interface
# --------------------------------------------------

def main():

    print("=" * 50)
    print("AI Technical Support Assistant")
    print("=" * 50)

    print("Ask questions about networking devices.")
    print("Commands:")
    print("  exit  - Quit the application")
    print("  clear - Start a new conversation")

    while True:

        question = input("\nYou: ").strip()

        if question.lower() == "exit":
            print("Goodbye.")
            break

        if question.lower() == "clear":
            messages.clear()
            messages.append(SYSTEM_MESSAGE.copy())

            print("Conversation history cleared.")
            continue

        if not question:
            print("Please enter a question.")
            continue

        print("\nAssistant: ")

        try:
            chat(question)

        except AuthenticationError:
            print("\nAuthentication failed. Check your API key.")

        except RateLimitError:
            print("\nAPI rate limit reached. Please try again later.")

        except APIConnectionError:
            print("\nUnable to connect to the API service.")

        except APIStatusError as error:
            print(f"\nAPI request failed: {error.status_code}")

        except Exception as error:
            print(f"\nUnexpected error: {error}")

        print()


# --------------------------------------------------
# 8. Application Entry Point
# --------------------------------------------------

if __name__ == "__main__":
    main()
```

## 8. Run the Application

Open a terminal in the project directory.

Activate the virtual environment if it is not already active.

Run:

```bash
python main.py
```

You should see:

```text
==================================================
AI Technical Support Assistant
==================================================
Ask questions about networking devices.
Commands:
  exit  - Quit the application
  clear - Start a new conversation
```

### 8.1 Test a Single Question

Enter:

```text
What is a WAN port?
```

The application sends the question to the LLM API and displays the generated answer incrementally.

### 8.2 Test Conversation Context

Continue with:

```text
How is it different from a LAN port?
```

The application sends the previous conversation messages along with the new question.

The model can use the previous context to interpret the reference to the WAN port.

### 8.3 Test Conversation Reset

Enter:

```text
clear
```

The application removes the previous conversation history and restores the initial system instruction.

The next question starts a new conversation.

### 8.4 Test Application Exit

Enter:

```text
exit
```

The application terminates.

## 9. Test and Evaluate the Application

Building an application is only the first step.

Developers also need to test whether it behaves as expected.

For this project, testing should cover functionality, response quality, reliability, and usability.

### 9.1 Functional Testing

Check whether the application's core features work.

| Test Case | Expected Result |
|---|---|
| Submit a normal question | The application returns an answer |
| Submit an empty question | The application requests valid input |
| Ask a follow-up question | The model receives previous conversation context |
| Enter `clear` | Conversation history is reset |
| Enter `exit` | The application terminates |
| Use an invalid API key | Authentication error is handled |
| Disconnect the network | Connection failure is handled |

### 9.2 Response Quality Testing

Test the assistant with different types of questions.

| Test Category | Example Question | What to Evaluate |
|---|---|---|
| Basic knowledge | What is a WAN port? | Factual accuracy |
| Concept comparison | WAN vs. LAN | Clarity and completeness |
| Configuration | How do I configure a static IP? | Technical correctness |
| Troubleshooting | Why is my router offline? | Practical usefulness |
| Ambiguous input | My internet does not work. | Clarification behavior |
| Unsupported product detail | Does model X support feature Y? | Whether uncertainty is acknowledged |

### 9.3 Reliability Testing

Check how the application behaves when something goes wrong.

Test:

- Missing API configuration.
- Invalid credentials.
- API rate limits.
- Network interruptions.
- Long responses.
- Interrupted streaming.

The application should fail in a controlled way rather than terminating unexpectedly.

## 10. Current Limitations

The first version is intentionally simple.

It demonstrates the essential mechanics of an LLM-powered application, but it is not yet a production-ready technical support system.

| Limitation | Explanation | Possible Improvement |
|---|---|---|
| No document knowledge base | The model cannot access official product manuals | Integrate RAG |
| In-memory conversation history | Messages disappear after the application exits | Add database storage |
| Single-user interface | The application runs in one terminal session | Build a web interface |
| No authentication | Users are not individually identified | Add user authentication |
| No automated evaluation | Answer quality is not systematically measured | Build an evaluation dataset |
| No monitoring | API usage and failures are not persistently tracked | Add logging and monitoring |
| No context management | Conversation history can grow indefinitely | Add token-based context management |

These limitations represent the next engineering challenges.

## 11. Improving the Application Architecture

As the application grows, keeping all logic in one Python file becomes difficult.

A more maintainable structure separates configuration, API communication, conversation management, and the user interface.

For example:

```text
ai-technical-support-assistant/
│
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── config.py
│   ├── llm_client.py
│   ├── conversation.py
│   └── prompts.py
│
├── tests/
│   ├── test_conversation.py
│   └── test_prompts.py
│
├── .env
├── .gitignore
├── requirements.txt
└── README.md
```

Each file has a specific responsibility.

| File | Responsibility |
|---|---|
| `main.py` | Application entry point and user interaction |
| `config.py` | Load and validate application settings |
| `llm_client.py` | Handle API communication |
| `conversation.py` | Manage message history |
| `prompts.py` | Store reusable system instructions and prompt templates |
| `tests/` | Store automated tests |

This separation improves maintainability and makes future integration easier.

## 12. From a Basic LLM Application to a Knowledge Assistant

The application currently generates answers using the language model's existing knowledge.

However, a technical support assistant needs reliable access to product-specific information.

Consider this question:

> Does the WR3000 support a 2.5G WAN port?

A general-purpose LLM may generate an answer based on incomplete or outdated information.

For a technical support application, this is a serious limitation.

A better architecture retrieves information from verified product documentation before generating the answer.

This introduces Retrieval-Augmented Generation.

```mermaid
flowchart TD
    U["User Question"] --> R["Retrieve Relevant Documents"]
    R --> K["Product Documentation"]
    K --> C["Relevant Context"]
    C --> P["Build LLM Prompt"]
    P --> M["Language Model"]
    M --> A["Answer with Evidence"]
    A --> U
```

The next module will explain how to build this architecture.

The basic LLM application developed in this lesson will serve as the starting point for the RAG implementation.

## 13. Practical Exercises

### Exercise 1: Modify the Assistant Instructions

Change the system instruction to define a different assistant.

For example:

- An English learning assistant.
- A product documentation assistant.
- A programming tutor.
- A customer service assistant.

Compare how the response style changes.

### Exercise 2: Add Conversation History Limits

Modify the application to retain only a limited number of recent messages.

Preserve the system instruction while removing older conversation messages.

Consider how this affects follow-up questions.

### Exercise 3: Add Conversation Export

Add a function that saves the conversation history to a JSON file.

The exported data should include:

- Message role.
- Message content.
- Message order.

### Exercise 4: Add Response Metadata

Extend the application to record:

- Model name.
- Request timestamp.
- Token usage, where available.
- Response duration.

Use this information to understand application performance and API consumption.

### Exercise 5: Build a Simple Web Interface

Replace the command-line interface with a basic web interface.

You can explore:

- Streamlit for rapid prototyping.
- Gradio for interactive AI demos.
- FastAPI for backend API development.

Keep the API key on the backend rather than exposing it in browser code.

### Exercise 6: Prepare for RAG Integration

Collect a small set of technical documents, such as:

- Router user guides.
- Quick installation guides.
- Product specifications.
- Troubleshooting FAQs.

Consider how the application could retrieve relevant passages from these documents before generating an answer.

Do not simply add the entire document collection to every prompt. The next module will introduce a more scalable retrieval approach.

## 14. Key Takeaways

- An LLM application combines a user interface, application logic, and an LLM API.
- Python provides the programming foundation for connecting these components.
- System instructions help define the assistant's behavior.
- Conversation history allows the model to respond to follow-up questions.
- Streaming improves perceived responsiveness.
- Error handling and configuration management improve application reliability.
- Functional and response-quality testing are both necessary.
- A basic LLM application does not automatically have access to private or product-specific knowledge.
- RAG can extend an LLM application by connecting it to an external knowledge base.
- A simple working application provides the foundation for more advanced AI engineering.

## 15. Further Reading

- [OpenAI API Documentation](https://platform.openai.com/docs/overview)
- [OpenAI Python SDK](https://github.com/openai/openai-python)
- [OpenAI Chat Completions API](https://platform.openai.com/docs/api-reference/chat)
- [Python Official Documentation](https://docs.python.org/3/)
- [Python-dotenv Documentation](https://pypi.org/project/python-dotenv/)
- [Streamlit Documentation](https://docs.streamlit.io/)
- [Gradio Documentation](https://www.gradio.app/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)

## Module Summary

You have completed Module 3 — LLM Application Development.

The module covered seven lessons:

1. Introduction to LLM APIs
2. Python Fundamentals for AI Applications
3. Calling LLM APIs
4. Conversation Management and Chat History
5. Streaming Responses
6. Structured Data Extraction
7. Building Your First LLM Application

You have now learned how to connect a language model to a Python application and implement its basic interaction capabilities.

The next step is to make the application more knowledgeable and reliable by connecting it to external information sources.

## Next Module

[Module 4 — RAG Engineering](../rag-engineering/introduction-to-retrieval-augmented-generation.md)
