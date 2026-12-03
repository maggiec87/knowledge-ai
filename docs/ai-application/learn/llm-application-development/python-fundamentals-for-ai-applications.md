---
title: Python Fundamentals for AI Applications
sidebar_position: 2
---

# Python Fundamentals for AI Applications

## 1. Overview

Python is one of the most widely used programming languages in AI development. Its simple syntax, extensive libraries, and strong ecosystem make it suitable for building applications powered by Large Language Models.

You do not need to become an advanced Python developer before building AI applications. However, you should understand several core programming concepts to work effectively with APIs, process data, manage conversations, and integrate external services.

This lesson introduces the Python fundamentals used throughout the AI Application Engineering curriculum.

The focus is practical: learning the Python concepts that directly support LLM application development.

## 2. Learning Objectives

After completing this lesson, you will be able to:

- Understand the basic structure of a Python program.
- Work with variables and common data types.
- Use lists and dictionaries to organize application data.
- Write functions to organize reusable logic.
- Import and use external Python packages.
- Read and write JSON data.
- Handle common programming errors.
- Use environment variables to manage application configuration.
- Understand how these concepts are applied in LLM applications.

## 3. Python in AI Application Development

An LLM application is not simply a prompt sent to a model. It is a software system that receives input, processes data, communicates with an API, and returns results.

Python provides the programming capabilities needed to implement these operations.

A simplified application workflow looks like this:

```mermaid
flowchart TD
    A["Receive User Input"] --> B["Process Input"]
    B --> C["Build Prompt"]
    C --> D["Call LLM API"]
    D --> E["Process Response"]
    E --> F["Return Result"]
```

Different Python concepts support different parts of this workflow.

| Python Concept | Application Use |
|---|---|
| Variables | Store user input, API responses, and configuration |
| Data types | Represent text, numbers, and Boolean values |
| Lists | Store conversation messages and collections |
| Dictionaries | Represent API requests and responses |
| Functions | Organize reusable application logic |
| Modules | Separate application functionality |
| JSON | Exchange structured data with APIs |
| Exception handling | Manage API and application errors |
| Environment variables | Store configuration and API credentials |

## 4. Variables and Data Types

### 4.1 Variables

A variable is a named reference used to store a value.

For example:

```python
user_question = "How do I configure a WAN connection?"
model_name = "example-model"
temperature = 0.3
```

Variables allow an application to store and reuse information.

In an LLM application, common variables include:

- User questions.
- System instructions.
- Model identifiers.
- API keys.
- Conversation history.
- Generated responses.

Python does not require developers to declare variable types explicitly.

### 4.2 Common Data Types

Python provides several built-in data types.

| Data Type | Description | Example |
|---|---|---|
| str | Text | `"Hello"` |
| int | Integer | `100` |
| float | Decimal number | `0.3` |
| bool | Boolean value | `True` |
| NoneType | Represents the absence of a value | `None` |

Examples:

```python
user_name = "Alex"
message_count = 5
temperature = 0.3
is_enabled = True
api_response = None
```

You can check the type of a variable using `type()`.

```python
print(type(user_name))
print(type(message_count))
print(type(temperature))
```

### 4.3 Type Conversion

Sometimes an application needs to convert one data type into another.

```python
number = "100"

number = int(number)

print(number + 50)
```

Common conversion functions include:

| Function | Conversion |
|---|---|
| `str()` | Convert to string |
| `int()` | Convert to integer |
| `float()` | Convert to floating-point number |
| `bool()` | Convert to Boolean |

Type conversion is useful when processing user input or data returned by external services.

## 5. Lists and Dictionaries

Lists and dictionaries are particularly important in AI application development because API requests and conversation histories often contain collections of structured data.

### 5.1 Lists

A list stores multiple values in an ordered collection.

```python
questions = [
    "What is a WAN port?",
    "What is a LAN port?",
    "How do I reset my router?"
]
```

You can access individual elements by their index.

```python
print(questions[0])
print(questions[1])
```

Python list indexes start at zero.

You can also add new elements:

```python
questions.append("How do I update the firmware?")
```

A conversation history is commonly represented as a list of messages.

```python
messages = [
    {"role": "user", "content": "What is a WAN port?"},
    {"role": "assistant", "content": "A WAN port connects a router to an external network."}
]
```

### 5.2 Dictionaries

A dictionary stores data as key-value pairs.

```python
user = {
    "name": "Alex",
    "role": "administrator",
    "language": "English"
}
```

You can access a value by its key.

```python
print(user["name"])
print(user["language"])
```

You can also update values:

```python
user["language"] = "Chinese"
```

Dictionaries are commonly used to represent:

- API request parameters.
- API response data.
- Application configuration.
- User profiles.
- Individual conversation messages.

For example:

```python
message = {
    "role": "user",
    "content": "How do I configure a static IP address?"
}
```

### 5.3 Lists of Dictionaries

Many AI application data structures combine lists and dictionaries.

For example, a chat request may contain a list of message dictionaries.

```python
messages = [
    {
        "role": "system",
        "content": "You are a technical support assistant."
    },
    {
        "role": "user",
        "content": "How do I reset my router?"
    }
]
```

This structure is important because many LLM APIs accept conversation messages in a similar format.

## 6. Conditional Statements and Loops

### 6.1 Conditional Statements

Conditional statements allow a program to make decisions.

```python
user_input = "hello"

if user_input:
    print("User input received.")
else:
    print("Please enter a question.")
```

An application can use conditions to validate user input or determine how to process a request.

Example:

```python
question = "What is a WAN port?"

if len(question) > 500:
    print("The question is too long.")
else:
    print("The question is ready to process.")
```

Common comparison operators include:

| Operator | Meaning |
|---|---|
| `==` | Equal to |
| `!=` | Not equal to |
| `>` | Greater than |
| `<` | Less than |
| `>=` | Greater than or equal to |
| `<=` | Less than or equal to |

### 6.2 Loops

Loops allow a program to repeat operations.

A `for` loop is commonly used to process items in a collection.

```python
questions = [
    "What is a WAN port?",
    "What is a LAN port?",
    "What is WPS?"
]

for question in questions:
    print(question)
```

A `while` loop repeats an operation while a condition remains true.

```python
count = 0

while count < 3:
    print("Processing...")
    count += 1
```

In AI applications, loops can be used to:

- Process multiple documents.
- Iterate through search results.
- Handle batches of questions.
- Execute repeated agent actions.

## 7. Functions

A function is a reusable block of code designed to perform a specific task.

Functions help developers organize application logic and avoid unnecessary code duplication.

### 7.1 Defining a Function

```python
def greet_user(name):
    return f"Hello, {name}!"
```

Call the function:

```python
result = greet_user("Alex")

print(result)
```

### 7.2 Function Parameters and Return Values

Functions can accept multiple parameters and return processed results.

```python
def build_prompt(role, question):
    prompt = f"""
    You are {role}.

    User question:
    {question}
    """

    return prompt
```

Use the function:

```python
prompt = build_prompt(
    "a technical support assistant",
    "How do I configure a WAN connection?"
)

print(prompt)
```

### 7.3 Organizing AI Application Functions

A basic LLM application can be divided into several functions.

```python
def get_user_input():
    return input("Enter your question: ")


def build_prompt(question):
    return f"Answer this technical question: {question}"


def process_response(response):
    return response.strip()
```

This approach makes the application easier to maintain and test.

Later lessons will expand this structure by adding API communication and conversation management.

## 8. Modules and Packages

### 8.1 Modules

A Python module is a file containing Python code that can be imported into another program.

For example, Python provides built-in modules such as `os` and `json`.

```python
import os
import json
```

You can use functions from an imported module:

```python
import os

current_directory = os.getcwd()

print(current_directory)
```

### 8.2 Packages

A package is a collection of related Python modules.

Many AI applications depend on external packages to communicate with APIs, process data, or build web services.

Examples include:

| Package | Purpose |
|---|---|
| `openai` | Communicate with the OpenAI API |
| `requests` | Send HTTP requests |
| `fastapi` | Build backend APIs |
| `pydantic` | Validate structured data |
| `python-dotenv` | Load environment variables from `.env` files |

### 8.3 Installing Packages with pip

`pip` is the standard package installer for Python.

For example:

```bash
pip install openai
```

You can install multiple packages:

```bash
pip install openai python-dotenv fastapi
```

For a project, it is useful to record dependencies in a `requirements.txt` file.

Example:

```text
openai
python-dotenv
fastapi
```

Install the listed dependencies with:

```bash
pip install -r requirements.txt
```

Using a virtual environment is recommended to isolate project dependencies.

Create one:

```bash
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Activate it on macOS or Linux:

```bash
source .venv/bin/activate
```

## 9. Working with JSON

JSON stands for JavaScript Object Notation.

It is a lightweight data format widely used for exchanging structured information between applications.

Most LLM APIs use JSON for request and response bodies.

### 9.1 JSON Structure

A JSON object contains key-value pairs.

```json
{
  "model": "example-model",
  "temperature": 0.3,
  "messages": [
    {
      "role": "user",
      "content": "What is a WAN port?"
    }
  ]
}
```

JSON supports several data types:

- Strings.
- Numbers.
- Booleans.
- Arrays.
- Objects.
- Null values.

### 9.2 Python Dictionaries and JSON

Python provides the built-in `json` module to convert between Python objects and JSON strings.

Convert a Python dictionary into a JSON string:

```python
import json

data = {
    "role": "user",
    "content": "Explain WAN and LAN ports."
}

json_string = json.dumps(data, indent=2)

print(json_string)
```

Convert a JSON string into a Python dictionary:

```python
import json

json_string = '{"role": "user", "content": "What is WPS?"}'

data = json.loads(json_string)

print(data["content"])
```

The two commonly used functions are:

| Function | Purpose |
|---|---|
| `json.dumps()` | Convert a Python object into a JSON string |
| `json.loads()` | Convert a JSON string into a Python object |

JSON is essential for API integration because it provides a standardized way to exchange structured data.

## 10. Exception Handling

Applications must handle errors instead of assuming that every operation will succeed.

Python uses `try`, `except`, and `finally` to handle exceptions.

### 10.1 Basic Exception Handling

```python
try:
    number = int(input("Enter a number: "))
    print(number * 2)

except ValueError:
    print("Please enter a valid number.")
```

If the input cannot be converted into an integer, Python raises a `ValueError`. The `except` block handles the error.

### 10.2 Handling Multiple Errors

```python
try:
    result = 10 / 0

except ZeroDivisionError:
    print("Cannot divide by zero.")

except Exception as error:
    print(f"Unexpected error: {error}")
```

Avoid catching every exception without understanding the failure. Specific exception handling makes applications easier to debug.

### 10.3 Exception Handling in AI Applications

An LLM application may encounter several types of errors:

- Network connection failures.
- API authentication errors.
- Request timeouts.
- Invalid response formats.
- Rate-limit errors.
- Unexpected application errors.

These errors should be handled at the appropriate layer of the application.

## 11. Environment Variables and Configuration

An application often needs configuration values such as API keys, endpoint URLs, and model identifiers.

Environment variables allow applications to access these values without hardcoding them in source code.

### 11.1 Reading Environment Variables

```python
import os

api_key = os.getenv("OPENAI_API_KEY")
model_name = os.getenv("LLM_MODEL", "example-model")

if not api_key:
    raise RuntimeError("API key is missing.")
```

The second argument to `os.getenv()` provides a default value when the environment variable is not configured.

### 11.2 Using a .env File

For local development, developers often use a `.env` file.

Example:

```text
OPENAI_API_KEY=your-api-key
LLM_MODEL=your-model-name
```

Install the package:

```bash
pip install python-dotenv
```

Load the configuration:

```python
import os
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")
model_name = os.getenv("LLM_MODEL")
```

Add `.env` to `.gitignore` so that credentials are not committed to a repository.

```text
.env
.venv/
__pycache__/
```

A `.env` file is a local development convenience, not a secure secrets-management solution for production.

## 12. Putting the Concepts Together

The following example demonstrates how Python variables, dictionaries, functions, environment variables, and exception handling work together.

It does not call a real LLM API yet. The next lesson will introduce API integration.

```python
import os
from dotenv import load_dotenv

load_dotenv()

MODEL_NAME = os.getenv("LLM_MODEL", "example-model")


def build_messages(question):
    messages = [
        {
            "role": "system",
            "content": "You are a networking technical support assistant."
        },
        {
            "role": "user",
            "content": question
        }
    ]

    return messages


def main():
    question = input("Enter your question: ").strip()

    if not question:
        print("Please enter a question.")
        return

    messages = build_messages(question)

    print(f"Selected model: {MODEL_NAME}")
    print("Prepared API messages:")

    for message in messages:
        print(f"{message['role']}: {message['content']}")


if __name__ == "__main__":
    main()
```

The example introduces a common Python application structure:

- Configuration is loaded at startup.
- Functions handle specific tasks.
- Input is validated.
- Data is organized using dictionaries and lists.
- The main function controls application execution.

## 13. Practical Exercises

### Exercise 1: Work with Variables

Create variables to store:

- A user's name.
- A technical question.
- A model identifier.
- A temperature value.
- An application status.

Print each variable and its data type.

### Exercise 2: Build a Conversation List

Create a list containing three dictionaries.

Each dictionary should represent a message with:

- A `role`.
- A `content`.

Include a system instruction, a user question, and an assistant response.

### Exercise 3: Write a Prompt Function

Create a function named `build_prompt()`.

It should accept two parameters:

- `role`
- `question`

The function should return a complete prompt containing both values.

### Exercise 4: Process JSON Data

Create a Python dictionary representing an LLM API request.

Convert it into a JSON string, then convert it back into a Python dictionary.

Print the model name and the user's question.

### Exercise 5: Build a Basic Command-Line Interface

Create a Python program that:

1. Accepts a question from the user.
2. Checks whether the input is empty.
3. Builds a list of conversation messages.
4. Displays the prepared messages.
5. Allows the user to exit the program.

## 14. Key Takeaways

- Python provides the programming foundation for building LLM applications.
- Variables and data types store application information.
- Lists and dictionaries organize messages and API data.
- Functions separate application logic into reusable components.
- Modules and packages extend Python functionality.
- JSON is a standard format for API communication.
- Exception handling helps applications recover from errors.
- Environment variables provide a better way to manage configuration and credentials.
- A basic understanding of these concepts is sufficient to begin integrating LLM APIs.

## 15. Further Reading

- [Python Official Tutorial](https://docs.python.org/3/tutorial/)
- [Python Data Structures](https://docs.python.org/3/tutorial/datastructures.html)
- [Python Functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions)
- [Python JSON Documentation](https://docs.python.org/3/library/json.html)
- [Python os Module](https://docs.python.org/3/library/os.html)
- [Python Packaging User Guide](https://packaging.python.org/)

## Next Lesson

[Calling LLM APIs](./calling-llm-apis.md)
