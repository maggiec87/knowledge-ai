---
title: Tool Calling and Function Calling
sidebar_position: 4
---

# Tool Calling and Function Calling

## 1. Overview

An LLM can generate text, interpret instructions, and analyze information. However, it cannot automatically access a database, search a private document repository, or perform an operation in an external application.

To interact with external systems, an agent needs tools.

Tool calling allows an AI model to request that an application execute a predefined operation. Function calling is a common mechanism for describing these operations and receiving structured arguments from the model.

For example, a technical knowledge assistant may have access to tools such as:

- `search_product_manual`
- `get_firmware_information`
- `lookup_product_specification`
- `create_support_ticket`

When a user asks a question, the model can determine which tool is appropriate and request its execution.

The application then validates the request, executes the tool, and returns the result to the model.

The distinction is important: the model proposes a tool call, while the application controls whether and how that call is executed.

## 2. What Is a Tool?

A tool is an external capability made available to an AI agent.

A tool may be:

- A function in the application.
- An API endpoint.
- A database operation.
- A search service.
- A document retrieval operation.
- An external application action.

A tool typically has three main elements:

1. **Name:** Identifies the capability.
2. **Description:** Explains what the tool does and when it should be used.
3. **Input Schema:** Defines the arguments required by the tool.

A tool may also define an output structure so that the agent can interpret the result.

### Example Tool Definition

A documentation search tool might be described conceptually as:

```json
{
  "name": "search_product_manual",
  "description": "Search product documentation for installation and troubleshooting information.",
  "parameters": {
    "product_model": "string",
    "query": "string",
    "document_type": "optional string"
  }
}
```

This definition tells the model what the tool can do and what information it needs.

The actual tool implementation remains in the application.

## 3. What Is Function Calling?

Function calling is a model interaction pattern in which the model produces a structured request to invoke a predefined function.

Instead of generating a natural-language instruction such as:

"Please search the WR5000 user guide for installation information."

The model may return a structured tool request containing:

- The function name.
- The input arguments.
- The requested operation.

The application interprets this request and decides whether to execute it.

Function calling is especially useful because structured arguments are easier for software systems to validate and process than free-form text.

## 4. The Tool Calling Process

A typical tool calling process contains the following steps:

```mermaid
sequenceDiagram
    participant U as User
    participant A as Application
    participant L as LLM
    participant T as Tool
    participant E as External System

    U->>A: Submit request
    A->>L: Send request and tool definitions
    L-->>A: Return tool call with arguments
    A->>A: Validate tool call
    A->>T: Execute approved function
    T->>E: Interact with external system
    E-->>T: Return result
    T-->>A: Return structured output
    A->>L: Send tool result
    L-->>A: Generate final response
    A-->>U: Display response
```

### Step 1: Define Available Tools

The application provides tool definitions to the model.

Each definition should clearly explain:

- The tool's purpose.
- Required inputs.
- Optional inputs.
- Expected output.
- Usage constraints.

Poor descriptions can cause the model to select the wrong tool or provide unsuitable arguments.

### Step 2: Interpret the Request

The model analyzes the user request and determines whether a tool is required.

For example:

"Find the WAN configuration instructions for the WR5000."

The model may identify that it needs to search the product documentation.

### Step 3: Generate a Tool Call

The model returns a structured request specifying the tool and its arguments.

The model does not automatically execute the underlying operation.

### Step 4: Validate the Request

The application checks whether:

- The tool exists.
- The arguments match the schema.
- Required fields are present.
- Values are valid.
- The user has permission.
- The requested action is allowed.

### Step 5: Execute the Tool

If the request passes validation, the application invokes the corresponding function or service.

### Step 6: Return the Result

The tool returns its result to the application.

The application may then provide the result to the model as additional context.

### Step 7: Generate the Response

The model interprets the tool result and determines whether to provide a final answer or request another action.

## 5. Tool Selection

An agent may have access to multiple tools.

It must determine which tool is most appropriate for the current request.

Consider these available tools:

| Tool | Purpose |
| --- | --- |
| `search_user_guide` | Search user guides |
| `search_qig` | Search quick installation guides |
| `search_release_notes` | Search firmware release notes |
| `lookup_product_specs` | Retrieve product specifications |
| `check_firmware_version` | Check firmware information |

For the question:

"Does the WR5000 support the latest firmware version?"

The agent may need to:

1. Identify the product model.
2. Check the available firmware information.
3. Retrieve compatibility details.
4. Compare the available information.
5. Explain the result.

The correct tool depends on the information required, not simply on the wording of the request.

### Tool Selection Considerations

- Relevance to the user request.
- Availability of required input information.
- Reliability of the tool.
- Tool permissions.
- Expected output.
- Cost and execution time.
- Potential consequences of the operation.

## 6. Categories of Tools

### 6.1 Information Retrieval Tools

Used to obtain information from documents, websites, databases, or knowledge bases.

Examples:

- Search documentation.
- Retrieve product specifications.
- Query an internal knowledge base.
- Search technical support articles.

These tools generally have read-oriented behavior.

### 6.2 Data Processing Tools

Used to transform or analyze information.

Examples:

- Calculate values.
- Convert file formats.
- Extract structured data.
- Compare product specifications.
- Validate configuration parameters.

### 6.3 Communication Tools

Used to exchange information with other systems or people.

Examples:

- Send notifications.
- Create support tickets.
- Prepare email drafts.
- Post approved messages.

These tools may have external side effects and therefore require additional controls.

### 6.4 Action Tools

Used to perform operations that change the state of a system.

Examples:

- Update a database record.
- Change an application setting.
- Submit an order.
- Restart a service.
- Modify a network configuration.

Action tools generally require stricter permission checks and, where appropriate, human approval.

## 7. Read Operations vs. Write Operations

One of the most important distinctions in tool design is whether an operation reads information or changes system state.

| Operation | Description | Example | Risk Level |
| --- | --- | --- | --- |
| Read | Retrieves information | Search a manual | Usually lower |
| Analyze | Processes existing information | Compare firmware versions | Depends on data and impact |
| Write | Changes stored information | Update a support record | Higher |
| Execute | Performs an operation | Restart a device | Potentially high |
| Delete | Removes information | Delete a database record | Potentially high |

The risk level depends on the environment and the consequences of the action.

A read-only search tool may still expose sensitive information. A write operation may be safe in a test environment but dangerous in production.

Tool permissions should reflect actual operational risk.

## 8. Tool Design Principles

### Clear and Specific Descriptions

A tool should have one clearly defined responsibility.

Avoid vague tools such as `handle_request` when several specialized operations are required.

### Structured Inputs

Use explicit input schemas with appropriate data types, required fields, and validation rules.

### Predictable Outputs

Return structured results that the agent can interpret consistently.

For example, a firmware lookup tool might return:

- Product model.
- Current firmware version.
- Available firmware version.
- Release date.
- Source reference.
- Compatibility status.

### Narrow Permissions

A tool should have only the permissions necessary for its purpose.

A documentation search tool should not have permission to modify the document repository.

### Error Handling

Tool results should distinguish between:

- Successful execution.
- No matching information.
- Invalid input.
- Permission denied.
- External service unavailable.
- Execution timeout.

An agent needs to understand these states to respond appropriately.

### Idempotency

An operation is idempotent when repeating it produces the same intended state as performing it once.

Read operations are often naturally repeatable. Some write operations can be designed to be idempotent, while others may create duplicate records or trigger repeated actions.

Idempotency is important when an agent retries operations after uncertain failures.

## 9. Tool Calling vs. Direct Code Execution

Tool calling and direct code execution are different mechanisms.

With tool calling:

- Developers define available capabilities.
- The model selects a predefined tool.
- The application validates the request.
- The application executes the function.

With unrestricted code execution:

- The system may allow generated code to run in an execution environment.
- The code may perform a broader range of operations.
- The potential impact depends heavily on sandboxing and permissions.

For most business applications, predefined tools provide a more controlled interface.

If code execution is required, it should take place in an isolated environment with explicit resource, network, and permission restrictions.

## 10. Common Tool Calling Problems

### Incorrect Tool Selection

The agent selects a tool that does not match the user's request.

Possible causes:

- Similar tool names.
- Unclear descriptions.
- Overlapping responsibilities.
- Insufficient context.

### Invalid Arguments

The model provides incomplete or incorrectly formatted input.

Possible causes:

- Ambiguous user requests.
- Poorly defined schemas.
- Missing required information.

### Tool Execution Failure

The selected tool cannot complete the operation.

Possible causes:

- Network errors.
- Service downtime.
- Authentication failures.
- Invalid external data.

### Misinterpreted Results

The tool returns valid information, but the model misunderstands it.

Possible causes:

- Unclear output structure.
- Missing units or field descriptions.
- Conflicting values.
- Incomplete evidence.

### Repeated Tool Calls

The agent repeatedly invokes a tool without making meaningful progress.

This may occur when there are no execution limits or when the agent cannot recognize that an operation has already failed.

## 11. Key Takeaways

- Tools extend an agent's capabilities beyond the language model.
- Function calling allows models to request structured operations.
- The application, not the model, controls actual tool execution.
- Tool definitions should include clear descriptions and input schemas.
- Tool selection depends on task requirements and available information.
- Read operations and state-changing operations require different levels of control.
- Validation, permissions, predictable outputs, and error handling are essential.
- Predefined tools generally provide a more controlled interface than unrestricted execution.

## Further Reading

- [OpenAI: Function Calling](https://platform.openai.com/docs/guides/function-calling)
- [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)
- [Anthropic: Tool Use](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview)
- [Model Context Protocol](https://modelcontextprotocol.io/introduction)

## Next Lesson

[Planning and Reasoning](./planning-and-reasoning.md)
