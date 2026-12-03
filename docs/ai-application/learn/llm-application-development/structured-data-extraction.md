---
title: Structured Data Extraction
sidebar_position: 6
---

# Structured Data Extraction

## 1. Overview

Large Language Models are good at understanding natural language, but many software applications need information in a structured format.

For example, consider the following technical support message:

> My WR3000 router cannot connect to the internet. The WAN light is off, but the LAN connection works normally. I have already restarted the device.

A human can quickly identify several important details:

- Product model: WR3000
- Problem: Cannot connect to the internet
- WAN indicator: Off
- LAN connection: Working
- Previous action: Restarted the device

However, an application cannot reliably process this information as individual fields unless it converts the text into a structured representation.

Structured data extraction uses an LLM to identify relevant information in unstructured text and return it in a predefined format.

This capability is useful for customer support automation, document processing, information classification, data analysis, and workflow automation.

In this lesson, you will learn how to extract structured information using LLMs, generate JSON outputs, define schemas, and validate the results.

## 2. Learning Objectives

After completing this lesson, you will be able to:

- Explain the difference between structured and unstructured data.
- Understand how LLMs extract information from natural language.
- Design structured output schemas.
- Generate JSON using an LLM API.
- Use Pydantic to validate extracted data.
- Handle missing or uncertain information.
- Build a reusable structured extraction function.
- Understand the limitations of LLM-based extraction.

## 3. Structured Data vs. Unstructured Data

Data can be represented in different formats.

### 3.1 Unstructured Data

Unstructured data does not follow a fixed predefined format.

Examples include:

- Customer support messages.
- Product descriptions.
- Technical documentation.
- Emails.
- Meeting notes.
- User reviews.

Example:

```text
The router cannot connect to the internet.
The WAN indicator is off.
The user has already restarted the router.
```

Although the information is understandable, an application must process the text before it can use individual details reliably.

### 3.2 Structured Data

Structured data follows a predefined format, usually with identifiable fields.

The same information can be represented as JSON:

```json
{
  "device": "router",
  "internet_status": "disconnected",
  "wan_indicator": "off",
  "restart_attempted": true
}
```

The application can now access each field directly.

### 3.3 Comparison

| Aspect | Unstructured Data | Structured Data |
|---|---|---|
| Format | Free-form text or media | Predefined fields and types |
| Organization | Flexible | Consistent |
| Processing | Often requires interpretation | Easier for software to process |
| Validation | Difficult to standardize | Can be validated against a schema |
| Example | Customer support message | JSON object |

The purpose of structured extraction is to transform useful information from flexible input into a format that software can process.

## 4. How LLM-Based Data Extraction Works

An LLM can interpret natural language and identify information according to instructions.

The application provides:

1. The source text.
2. Extraction instructions.
3. A predefined output structure.
4. Requirements for handling missing information.

The model generates a structured result.

```mermaid
flowchart TD
    A["Unstructured Input"] --> B["LLM Extraction Instructions"]
    B --> C["Language Model"]
    C --> D["Structured Output"]
    D --> E["Schema Validation"]
    E --> F["Validated Data"]
    F --> G["Application or Database"]
```

For example:

**Input:**

```text
My WR3000 router has no internet connection.
The WAN light is off.
I restarted it, but the problem remains.
```

**Expected output:**

```json
{
  "product_model": "WR3000",
  "issue_category": "internet_connectivity",
  "wan_indicator": "off",
  "troubleshooting_actions": [
    "Restarted the router"
  ],
  "problem_resolved": false
}
```

The application can use this information to classify the support request or trigger a troubleshooting workflow.

## 5. Designing an Extraction Schema

A schema defines the structure of the expected output.

It specifies:

- Field names.
- Data types.
- Required fields.
- Allowed values.
- Optional fields.
- Validation rules.

A good schema makes model output more predictable and easier to process.

### 5.1 Example Schema

Consider an application that extracts product issue information.

| Field | Data Type | Description |
|---|---|---|
| product_model | String | Identifies the product model |
| issue_category | String | Classifies the problem |
| issue_description | String | Describes the reported issue |
| wan_indicator | String or null | Describes the WAN indicator state |
| troubleshooting_actions | Array of strings | Lists actions already attempted |
| problem_resolved | Boolean | Indicates whether the problem is resolved |

### 5.2 Choosing Appropriate Data Types

Different fields require different data types.

| Data Type | Example | Typical Use |
|---|---|---|
| String | `"WR3000"` | Names and descriptions |
| Integer | `3` | Counts and quantities |
| Number | `2.5` | Measurements |
| Boolean | `true` | Yes/no conditions |
| Array | `["Restarted", "Checked cable"]` | Multiple values |
| Object | `{"status": "off"}` | Nested information |
| Null | `null` | Unknown or unavailable values |

A schema should reflect the actual meaning of the information rather than forcing every field into a string.

### 5.3 Handling Missing Information

Not every input contains every required detail.

For example:

```text
My router cannot connect to the internet.
```

The user does not identify the product model or WAN indicator state.

The extraction process should not invent these values.

A better output is:

```json
{
  "product_model": null,
  "issue_category": "internet_connectivity",
  "wan_indicator": null,
  "troubleshooting_actions": [],
  "problem_resolved": false
}
```

Using `null` or another explicitly defined unknown value helps distinguish missing information from actual data.

## 6. Extracting JSON with Prompt Instructions

One basic approach is to ask the model to return JSON.

Example:

```python
from openai import OpenAI

client = OpenAI()

text = """
My WR3000 router cannot connect to the internet.
The WAN light is off.
I restarted the device, but the problem remains.
"""

response = client.responses.create(
    model="YOUR_MODEL_NAME",
    instructions="""
    Extract the following information:
    - Product model
    - Issue category
    - WAN indicator state
    - Troubleshooting actions
    - Whether the problem is resolved

    Return only a valid JSON object.
    Use null when information is unavailable.
    Do not invent missing information.
    """,
    input=text
)

print(response.output_text)
```

This approach uses natural-language instructions to define the expected structure.

However, asking for JSON in a prompt does not guarantee that the output will always be valid JSON.

The model may return:

- Additional explanatory text.
- Missing fields.
- Incorrect data types.
- Invalid JSON syntax.
- Values that do not match the intended meaning.

For applications that depend on consistent machine-readable output, structured output features and schema validation are preferable.

## 7. Using Structured Outputs

Structured Outputs allow an application to specify a schema that the model should follow.

Unlike a prompt-only approach, schema-constrained output provides stronger guarantees about the response structure when supported by the selected API and model.

The exact supported schema features depend on the provider.

For OpenAI, the Responses API supports structured output formats through its text configuration.

Example:

```python
from openai import OpenAI

client = OpenAI()

response = client.responses.create(
    model="YOUR_MODEL_NAME",
    instructions=(
        "Extract product support information from the supplied text. "
        "Do not invent missing values."
    ),
    input="""
    My WR3000 router cannot connect to the internet.
    The WAN light is off.
    I restarted the device, but the problem remains.
    """,
    text={
        "format": {
            "type": "json_schema",
            "name": "support_issue",
            "strict": True,
            "schema": {
                "type": "object",
                "properties": {
                    "product_model": {
                        "type": ["string", "null"]
                    },
                    "issue_category": {
                        "type": "string",
                        "enum": [
                            "internet_connectivity",
                            "wireless_connectivity",
                            "device_hardware",
                            "other"
                        ]
                    },
                    "wan_indicator": {
                        "type": ["string", "null"]
                    },
                    "troubleshooting_actions": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    },
                    "problem_resolved": {
                        "type": "boolean"
                    }
                },
                "required": [
                    "product_model",
                    "issue_category",
                    "wan_indicator",
                    "troubleshooting_actions",
                    "problem_resolved"
                ],
                "additionalProperties": False
            }
        }
    }
)

print(response.output_text)
```

Replace the model identifier with one that supports the required structured output feature.

### 7.1 Why Use JSON Schema?

JSON Schema describes the expected structure and constraints of JSON data.

For example:

```json
{
  "type": "object",
  "properties": {
    "product_model": {
      "type": ["string", "null"]
    },
    "problem_resolved": {
      "type": "boolean"
    }
  },
  "required": [
    "product_model",
    "problem_resolved"
  ],
  "additionalProperties": false
}
```

This schema defines:

- The output must be an object.
- `product_model` must be a string or null.
- `problem_resolved` must be a Boolean.
- Both fields are required.
- Additional properties are not allowed.

Strict structured output modes may impose additional schema restrictions. Always check the provider's current documentation.

## 8. Parsing JSON in Python

After receiving a JSON response, the application needs to convert it into a Python object.

The built-in `json` module provides this functionality.

```python
import json

json_text = """
{
    "product_model": "WR3000",
    "issue_category": "internet_connectivity",
    "problem_resolved": false
}
"""

data = json.loads(json_text)

print(data["product_model"])
print(data["issue_category"])
print(data["problem_resolved"])
```

The result is a Python dictionary.

### 8.1 Handling Invalid JSON

If the response is not valid JSON, `json.loads()` raises a `JSONDecodeError`.

```python
import json

try:
    data = json.loads(json_text)

except json.JSONDecodeError as error:
    print(f"Invalid JSON: {error}")
```

Applications should not assume that every model response can be parsed successfully.

Structured output reduces formatting problems, but applications should still handle API errors, incomplete responses, and unexpected conditions.

## 9. Validating Structured Data with Pydantic

JSON parsing checks whether the text is valid JSON.

It does not necessarily verify that the data matches the application's business requirements.

For example, this is valid JSON:

```json
{
  "product_model": 123,
  "problem_resolved": "yes"
}
```

However, it may violate the expected data types.

Pydantic is a Python library that validates data against predefined models.

### 9.1 Define a Pydantic Model

Install Pydantic:

```bash
pip install pydantic
```

Define the expected structure:

```python
from pydantic import BaseModel

class SupportIssue(BaseModel):
    product_model: str | None
    issue_category: str
    wan_indicator: str | None
    troubleshooting_actions: list[str]
    problem_resolved: bool
```

### 9.2 Validate Data

```python
import json
from pydantic import ValidationError

json_text = """
{
    "product_model": "WR3000",
    "issue_category": "internet_connectivity",
    "wan_indicator": "off",
    "troubleshooting_actions": ["Restarted the router"],
    "problem_resolved": false
}
"""

try:
    data = json.loads(json_text)

    issue = SupportIssue.model_validate(data)

    print(issue.product_model)
    print(issue.issue_category)

except (json.JSONDecodeError, ValidationError) as error:
    print(f"Data validation failed: {error}")
```

Pydantic checks whether the data conforms to the defined model.

### 9.3 Why Validation Matters

Validation is important because model output may be used by other software components.

For example:

- A support ticket system may require a valid product identifier.
- A workflow may depend on a predefined issue category.
- A database may require specific field types.
- An automated process may use a Boolean value to determine the next step.

Without validation, incorrect model output can cause downstream errors.

## 10. Structured Extraction Use Cases

Structured data extraction is useful in many application scenarios.

### 10.1 Customer Support Classification

Input:

```text
My router keeps disconnecting from Wi-Fi.
The internet connection works when I use an Ethernet cable.
```

Possible output:

```json
{
  "category": "wireless_connectivity",
  "severity": "medium",
  "ethernet_status": "working",
  "reported_symptom": "Wi-Fi disconnects repeatedly"
}
```

### 10.2 Product Specification Extraction

Input:

```text
The device supports dual-band Wi-Fi 6, four Gigabit LAN ports,
one Gigabit WAN port, and WPA3 security.
```

Possible output:

```json
{
  "wireless_standard": "Wi-Fi 6",
  "bands": ["2.4 GHz", "5 GHz"],
  "lan_ports": 4,
  "wan_ports": 1,
  "security": ["WPA3"]
}
```

### 10.3 Document Metadata Extraction

Input:

```text
WR3000 User Guide
Version 1.2
Published in March 2026
```

Possible output:

```json
{
  "document_title": "WR3000 User Guide",
  "version": "1.2",
  "publication_date": "2026-03"
}
```

### 10.4 Workflow Automation

Extracted information can trigger application actions.

For example:

```mermaid
flowchart TD
    A["Customer Message"] --> B["LLM Extraction"]
    B --> C["Validate JSON"]
    C --> D{"Valid Data?"}
    D -->|No| E["Request Correction or Review"]
    D -->|Yes| F["Classify Support Issue"]
    F --> G["Create Support Ticket"]
    G --> H["Assign to Support Team"]
```

The LLM extracts information, while the application validates the result and controls subsequent actions.

This separation is important: the model proposes structured information, but the application remains responsible for validating and executing business operations.

## 11. Structured Output vs. Function Calling

Structured output and function calling are related but serve different purposes.

**Structured Output**

The model generates data that follows a specified format.

Example:

```json
{
  "issue_category": "internet_connectivity",
  "priority": "high"
}
```

**Function Calling**

The model requests that the application execute a predefined function with specific arguments.

For example, the model may request a function that creates a support ticket.

```json
{
  "name": "create_support_ticket",
  "arguments": {
    "product_model": "WR3000",
    "issue_category": "internet_connectivity"
  }
}
```

The application receives the function call, validates its arguments, and decides whether to execute it.

| Aspect | Structured Output | Function Calling |
|---|---|---|
| Main purpose | Generate structured data | Request application actions |
| Output | Data matching a schema | Function name and arguments |
| Execution | Usually processed by application logic | Requires application-side execution |
| Typical use | Extraction, classification, data generation | Search, database operations, external tools |

Structured output focuses on the format of generated information.

Function calling connects model-generated decisions to application capabilities.

Function calling will be explored in detail in Module 5 — AI Agent Engineering.

## 12. Limitations and Best Practices

LLM-based extraction is powerful, but it is not automatically reliable.

### Common Limitations

| Limitation | Explanation |
|---|---|
| Missing information | The source text may not contain all required fields. |
| Hallucination | The model may generate information that is not supported by the input. |
| Ambiguity | A statement may have multiple interpretations. |
| Incorrect classification | The model may select the wrong category. |
| Schema limitations | A predefined schema may not represent every possible situation. |
| Incomplete output | A response may be interrupted or fail before completion. |

### Best Practices

1. Define the output schema before writing extraction prompts.
2. Use clear field names and descriptions.
3. Specify how missing information should be represented.
4. Use allowed values for fields with predefined categories.
5. Use structured output features when supported.
6. Validate results before using them in application workflows.
7. Preserve the original source text when traceability is important.
8. Add human review for high-impact or uncertain decisions.
9. Evaluate extraction accuracy using representative test data.

A useful principle is to separate extraction from execution.

The LLM extracts information. The application validates it. The application then decides what actions are permitted.

## 13. Practical Project: Extract Product Information

Build a small application that extracts product information from natural-language descriptions.

### Input

```text
The WR3000 is a dual-band Wi-Fi 6 router.
It supports WPA3 security and has four Gigabit LAN ports
and one Gigabit WAN port.
```

### Expected Output

```json
{
  "model": "WR3000",
  "product_type": "router",
  "wireless_standard": "Wi-Fi 6",
  "wireless_bands": [
    "2.4 GHz",
    "5 GHz"
  ],
  "security": [
    "WPA3"
  ],
  "lan_ports": 4,
  "wan_ports": 1
}
```

### Tasks

1. Define the required JSON schema.
2. Write extraction instructions.
3. Send the source text to an LLM.
4. Generate structured output.
5. Parse the JSON response.
6. Validate the data using Pydantic.
7. Display the extracted fields.

### Extension

Test the application with incomplete input:

```text
The WR3000 is a Wi-Fi 6 router with WPA3 security.
```

Observe how the model handles missing port information.

The application should represent unknown values consistently rather than inventing specifications.

## 14. Key Takeaways

- Structured data extraction converts unstructured text into machine-readable information.
- LLMs can identify entities, attributes, categories, and relationships in natural-language input.
- A schema defines the expected output structure and data types.
- JSON is a common format for structured LLM responses.
- Prompt-only JSON generation does not guarantee valid output.
- Structured Outputs provide stronger schema adherence when supported.
- Pydantic validates data against application-defined models.
- Structured extraction can support classification, document processing, and workflow automation.
- Function calling is different from structured output because it connects model decisions to application actions.
- Applications should validate extracted information before using it in downstream processes.

## 15. Further Reading

- [OpenAI Structured Outputs Guide](https://platform.openai.com/docs/guides/structured-outputs)
- [OpenAI Responses API](https://platform.openai.com/docs/api-reference/responses)
- [JSON Official Website](https://www.json.org/)
- [JSON Schema Documentation](https://json-schema.org/learn/getting-started-step-by-step)
- [Pydantic Documentation](https://docs.pydantic.dev/latest/)
- [Python JSON Documentation](https://docs.python.org/3/library/json.html)

## Next Lesson

[Building Your First LLM Application](./building-your-first-llm-application.md)
