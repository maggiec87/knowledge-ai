---
title: "Structured Outputs and JSON Generation"
sidebar_position: 6
---

# Structured Outputs and JSON Generation

## 1. Overview

LLMs usually generate natural-language responses.

However, many AI applications need data that can be processed by software rather than displayed only as text.

For example, an application may need an LLM to:

- Extract product specifications.
- Classify support requests.
- Identify entities in documents.
- Generate structured troubleshooting results.
- Return data for a database.
- Provide arguments for a tool call.

Structured output makes these tasks easier to integrate into application workflows.

JSON is one of the most common formats because it is widely supported by programming languages, APIs, databases, and web applications.

This lesson explains how to request, generate, and validate structured LLM outputs.

### Learning Objectives

By the end of this lesson, you should be able to:

- Explain structured output.
- Understand JSON objects, arrays, and data types.
- Design a JSON schema.
- Generate JSON using prompt instructions.
- Understand schema-constrained output.
- Validate model-generated data.
- Handle missing, invalid, and inconsistent values.
- Integrate structured outputs into an AI application.

## 2. What Is Structured Output?

Structured output is a response that follows a predefined data format.

Instead of returning a paragraph, the model returns information organized into fields.

### 2.1 Natural-Language Output

Prompt:

```text
Extract the specifications from this product description:

The WR3000 supports Wi-Fi 6, four Gigabit LAN ports,
one Gigabit WAN port, and WPA3 security.
```

Possible response:

```text
The WR3000 supports Wi-Fi 6, four Gigabit LAN ports,
one Gigabit WAN port, and WPA3 security.
```

This response is understandable to a person but requires additional processing if an application needs individual values.

### 2.2 Structured Output

The same task can return:

```json
{
  "model": "WR3000",
  "wireless_standard": "Wi-Fi 6",
  "lan_ports": 4,
  "wan_ports": 1,
  "security": ["WPA3"]
}
```

The application can access each field directly.

## 3. Understanding JSON

JSON stands for JavaScript Object Notation.

It is a lightweight data format commonly used to exchange structured information between applications.

### 3.1 JSON Objects

A JSON object contains key-value pairs.

```json
{
  "model": "WR3000",
  "wireless_standard": "Wi-Fi 6",
  "lan_ports": 4
}
```

The keys identify fields, while the values contain the corresponding data.

### 3.2 JSON Data Types

JSON supports the following basic data types:

| Data Type | Example |
|---|---|
| String | `"WR3000"` |
| Number | `4` |
| Boolean | `true` |
| Null | `null` |
| Object | `{ "model": "WR3000" }` |
| Array | `["WPA2", "WPA3"]` |

### 3.3 JSON Arrays

An array contains an ordered collection of values.

```json
{
  "supported_security": [
    "WPA2",
    "WPA3"
  ]
}
```

### 3.4 Nested Objects

JSON can contain objects inside other objects.

```json
{
  "model": "WR3000",
  "network_interfaces": {
    "wan": {
      "count": 1,
      "speed": "Gigabit"
    },
    "lan": {
      "count": 4,
      "speed": "Gigabit"
    }
  }
}
```

Nested objects are useful when data has multiple related properties.

## 4. Designing a JSON Output Structure

Before asking an LLM to generate JSON, define the required data structure.

Consider a product information extraction task.

### 4.1 Define the Fields

Required fields:

- Model name.
- Wireless standard.
- WAN port count.
- LAN port count.
- Supported security standards.

### 4.2 Define Data Types

| Field | Type | Required |
|---|---|---|
| model | String | Yes |
| wireless_standard | String | No |
| wan_ports | Integer | No |
| lan_ports | Integer | No |
| security | Array of strings | No |

### 4.3 Define Missing-Value Behavior

The application must decide how to represent unavailable information.

Common options include:

- `null` for unknown or unavailable values.
- An empty array when no list values are available.
- A separate status field to indicate whether extraction succeeded.

Avoid using arbitrary strings such as `"N/A"` when the application expects numeric values.

### 4.4 Example Output Contract

```json
{
  "model": "string",
  "wireless_standard": "string or null",
  "wan_ports": "integer or null",
  "lan_ports": "integer or null",
  "security": ["string"]
}
```

This is a conceptual example of a data contract, not a valid JSON Schema.

## 5. JSON Schema

JSON Schema defines the expected structure and constraints of JSON data.

It can specify:

- Required properties.
- Data types.
- Allowed values.
- Minimum and maximum values.
- Array item types.
- Nested object structures.
- Additional property restrictions.

### 5.1 Example JSON Schema

```json
{
  "type": "object",
  "properties": {
    "model": {
      "type": "string"
    },
    "wireless_standard": {
      "type": ["string", "null"]
    },
    "wan_ports": {
      "type": ["integer", "null"],
      "minimum": 0
    },
    "lan_ports": {
      "type": ["integer", "null"],
      "minimum": 0
    },
    "security": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  },
  "required": [
    "model",
    "wireless_standard",
    "wan_ports",
    "lan_ports",
    "security"
  ],
  "additionalProperties": false
}
```

This schema defines the expected output structure.

It requires all five fields but allows some values to be `null`.

### 5.2 Why Schema Validation Matters

A model may return:

```json
{
  "model": "WR3000",
  "lan_ports": "four"
}
```

The value `"four"` is a string, but the application may expect an integer.

The JSON is syntactically valid, but it does not satisfy the intended data contract.

Schema validation can identify this problem before the data enters the application.

## 6. Prompting an LLM to Generate JSON

A basic prompt can describe the required fields and output rules.

Example:

```text
Extract product specifications from the supplied text.

Return a JSON object with these fields:

- model: string
- wireless_standard: string or null
- wan_ports: integer or null
- lan_ports: integer or null
- security: array of strings

Rules:

1. Use only information explicitly stated in the text.
2. Do not infer missing specifications.
3. Use null for unavailable scalar values.
4. Return an empty array when no security standards are specified.
5. Do not include explanations outside the JSON object.

Product description:

{{product_description}}
```

This approach can work with models that follow formatting instructions reliably.

However, prompt-only JSON generation does not guarantee valid output.

## 7. Schema-Constrained Structured Outputs

Some LLM providers support structured output modes that constrain generation to a specified schema.

This is generally more reliable than asking for JSON using natural-language instructions alone.

A typical workflow is:

1. Define a schema.
2. Submit the schema through the provider's supported API.
3. Request a structured response.
4. Parse the returned data.
5. Validate application-specific rules.

```mermaid
flowchart TD
    A["Define JSON Schema"] --> B["Send API Request"]
    B --> C["LLM Generates Structured Output"]
    C --> D["Parse JSON"]
    D --> E["Schema Validation"]
    E --> F{"Valid?"}
    F -->|No| G["Handle Error"]
    F -->|Yes| H["Business Rule Validation"]
    H --> I{"Valid Business Data?"}
    I -->|No| G
    I -->|Yes| J["Use Application Data"]
```

The exact API configuration differs across providers.

Also distinguish schema-constrained output from ordinary JSON mode:

- JSON mode generally targets valid JSON syntax.
- Schema-constrained output targets a defined structure.
- Neither automatically guarantees that the returned facts are true.

## 8. Python Example: Parsing and Validating JSON

Python provides built-in JSON support.

The following example demonstrates how to parse and validate model-generated JSON.

### 8.1 Parse JSON

```python
import json

response = '''
{
    "model": "WR3000",
    "wireless_standard": "Wi-Fi 6",
    "wan_ports": 1,
    "lan_ports": 4,
    "security": ["WPA2", "WPA3"]
}
'''

data = json.loads(response)

print(data["model"])
print(data["lan_ports"])
```

Expected output:

```text
WR3000
4
```

### 8.2 Handle Invalid JSON

```python
import json

response = '{"model": "WR3000", "lan_ports": 4'

try:
    data = json.loads(response)
except json.JSONDecodeError as error:
    print("Invalid JSON:", error)
```

This prevents an application from crashing when the model returns malformed JSON.

### 8.3 Validate with Pydantic

Pydantic is a Python library for validating data against defined models.

Install it:

```bash
pip install pydantic
```

Example:

```python
from pydantic import BaseModel, Field
from typing import Optional


class ProductSpec(BaseModel):
    model: str
    wireless_standard: Optional[str] = None
    wan_ports: Optional[int] = Field(default=None, ge=0)
    lan_ports: Optional[int] = Field(default=None, ge=0)
    security: list[str] = []


data = {
    "model": "WR3000",
    "wireless_standard": "Wi-Fi 6",
    "wan_ports": 1,
    "lan_ports": 4,
    "security": ["WPA2", "WPA3"]
}

product = ProductSpec.model_validate(data)

print(product.model)
print(product.lan_ports)
```

For production code, use a default factory for mutable collection fields:

```python
from pydantic import BaseModel, Field
from typing import Optional


class ProductSpec(BaseModel):
    model: str
    wireless_standard: Optional[str] = None
    wan_ports: Optional[int] = Field(default=None, ge=0)
    lan_ports: Optional[int] = Field(default=None, ge=0)
    security: list[str] = Field(default_factory=list)
```

Pydantic validates the data types and defined constraints.

Additional business rules may still be necessary.

## 9. Schema Validation vs. Semantic Validation

A structured response can be valid JSON and still contain incorrect information.

Consider:

```json
{
  "model": "WR3000",
  "wireless_standard": "Wi-Fi 7",
  "wan_ports": 4,
  "lan_ports": 1,
  "security": ["WPA3"]
}
```

This may satisfy a basic schema.

However, the specifications could be factually incorrect.

Two types of validation are therefore necessary.

### 9.1 Structural Validation

Checks whether the data follows the expected format.

Examples:

- Required fields exist.
- Values have the correct types.
- Numbers are within allowed ranges.
- No unexpected fields are present.

### 9.2 Semantic Validation

Checks whether the data makes sense in the application domain.

Examples:

- The model name exists.
- The number of ports matches an authoritative product record.
- A wireless standard is supported by that product.
- Security values are consistent with the product specifications.

```mermaid
flowchart TD
    A["LLM JSON Output"] --> B["JSON Parsing"]
    B --> C["Schema Validation"]
    C --> D["Semantic Validation"]
    D --> E["Source Verification"]
    E --> F["Accepted Data"]
```

Structural validity does not imply factual accuracy.

## 10. Common JSON Generation Problems

### 10.1 Markdown Code Fences

The model may return:

```text
```json
{
  "model": "WR3000"
}
```
```

This is Markdown-formatted JSON rather than a raw JSON string.

Some applications can extract the JSON content, but structured output modes are preferable when available.

### 10.2 Missing Fields

The model may omit a field that the application expects.

Define required fields in the schema and validate them.

### 10.3 Incorrect Data Types

The model may return:

```json
{
  "lan_ports": "4"
}
```

when the application expects:

```json
{
  "lan_ports": 4
}
```

Use schema validation and controlled type conversion where appropriate.

### 10.4 Additional Fields

The model may add fields that were not requested.

Use schema restrictions such as `additionalProperties: false` where supported.

### 10.5 Incorrect Values

A structurally valid response may contain fabricated information.

Verify important values against trusted sources.

### 10.6 Incomplete Responses

A response may be truncated because of output limits or an interrupted request.

The application should detect incomplete output and handle it safely rather than assuming that every response is complete.

## 11. Structured Output in AI Applications

Structured output is useful in many application workflows.

| Application | Structured Output |
|---|---|
| Support classification | Category and priority |
| Product extraction | Product specifications |
| Document processing | Title, author, date, and metadata |
| Knowledge assistant | Answer and source references |
| Workflow automation | Action type and arguments |
| Data transformation | Normalized records |
| Content review | Issue type and suggested revision |

### Example: Support Request Classification

```json
{
  "category": "Connectivity",
  "priority": "Medium",
  "summary": "The router cannot access the Internet.",
  "requires_human_review": false
}
```

The application can use the returned category to route the request.

However, routing and priority decisions should be validated against business rules.

## 12. Practical Exercise

### Exercise 1: Design a JSON Schema

Create a schema for a router product with these fields:

- Model name.
- Product category.
- Wireless standard.
- WAN interface count.
- LAN interface count.
- Supported security standards.
- Firmware version.

Define required and optional fields.

### Exercise 2: Extract Product Specifications

Use an LLM to extract information from three product descriptions.

Test:

- Complete specifications.
- Missing specifications.
- Conflicting information.
- Different wording.
- Incorrectly formatted input.

Validate all outputs using Python.

### Exercise 3: Compare JSON Generation Methods

Compare:

1. Prompt-only JSON generation.
2. JSON mode, if supported by the provider.
3. Schema-constrained structured output.

Measure:

- JSON parsing success rate.
- Schema compliance.
- Missing fields.
- Incorrect data types.
- Factual accuracy.

### Exercise 4: Build a Validation Pipeline

Design a pipeline that:

1. Receives a model response.
2. Parses JSON.
3. Validates the schema.
4. Checks business rules.
5. Verifies important values against a trusted source.
6. Stores accepted records.

Explain how invalid records should be handled.

## 13. Key Takeaways

- Structured output converts natural-language responses into machine-readable data.
- JSON is widely used for application integration.
- JSON supports objects, arrays, strings, numbers, booleans, and null values.
- JSON Schema defines the expected structure and constraints.
- Prompt-only JSON generation does not guarantee valid output.
- Schema-constrained generation can improve structural reliability.
- Python libraries such as `json` and Pydantic help parse and validate data.
- Structural validation does not guarantee factual accuracy.
- Semantic validation and source verification are important for production applications.

## 14. Further Reading

1. JSON — [Introducing JSON](https://www.json.org/)
2. JSON Schema — [Official Documentation](https://json-schema.org/learn/getting-started-step-by-step)
3. Python — [JSON Module](https://docs.python.org/3/library/json.html)
4. Pydantic — [Documentation](https://docs.pydantic.dev/latest/)
5. OpenAI — [Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs)

---

**Next Lesson:** Prompt Testing and Optimization
