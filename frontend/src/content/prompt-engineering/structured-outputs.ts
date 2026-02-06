export const content = `
# Structured Outputs

One of the biggest challenges in building applications with LLMs is getting responses in a consistent, machine-readable format. When you need to parse model output programmatically -- feeding it into a database, rendering it in a UI, or passing it to another API -- free-form text is unreliable. **Structured outputs** solve this by constraining the model to respond in a specific format like JSON, XML, or a predefined schema.

## Why Structured Outputs Matter

Consider a chatbot that extracts user information from a conversation. If the model responds with "The user's name is John and they're 30 years old," you need regex or another model call to parse that. But if the model responds with \`{"name": "John", "age": 30}\`, your code can parse it directly with \`json.loads()\`.

Structured outputs turn LLMs from conversation partners into **reliable data processing components** that integrate cleanly into software systems.

## JSON Output

JSON is the most common structured output format. There are several ways to get reliable JSON from an LLM:

**1. Prompt-based:** Ask the model to respond in JSON and describe the schema.

**2. Response format parameter:** Many APIs offer a \`response_format\` parameter that constrains the model to valid JSON.

**3. Schema enforcement:** Advanced APIs let you provide a JSON schema that the model must conform to, guaranteeing both valid JSON and correct field names/types.

\`\`\`playground-python title="Reliable JSON Extraction"
from openai import OpenAI
import json

client = OpenAI()

# Using response_format for guaranteed valid JSON
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": (
            "You extract event information from text. "
            "Always respond with a JSON object containing these fields:\\n"
            "- event_name (string): Name of the event\\n"
            "- date (string): Date in ISO 8601 format, or null if unknown\\n"
            "- location (string): Venue or location\\n"
            "- attendees (integer): Expected number of attendees, or null\\n"
            "- tags (array of strings): 2-4 relevant category tags"
        )},
        {"role": "user", "content": (
            "Hey! Just wanted to let you know that the annual Tech Summit "
            "is happening on March 15th, 2025 at the Convention Center downtown. "
            "They're expecting around 2,000 people this year. It's going to cover "
            "AI, cloud computing, and cybersecurity."
        )}
    ],
    response_format={"type": "json_object"},
    temperature=0.0
)

result = json.loads(response.choices[0].message.content)
print(json.dumps(result, indent=2))
\`\`\`

## Markdown Tables

For human-readable structured output, markdown tables work well. They are especially useful when you want output that looks good in documentation, chat interfaces, or reports while still having a somewhat parseable structure.

Prompt the model with an explicit table format:

> "Present your analysis as a markdown table with columns: Feature, Pros, Cons, Rating (1-5)"

Tables work best when you specify the exact column names, the expected data type for each column, and whether any columns are optional.

## XML Tags for Structured Sections

XML-style tags are excellent for separating distinct sections of output, especially when you need to extract specific parts programmatically. Many models, particularly Claude, respond very well to XML tag conventions.

A common pattern is to wrap different output components in descriptive tags:

- \`<thinking>\` for reasoning or scratchpad content
- \`<answer>\` for the final response
- \`<sources>\` for citations or references
- \`<confidence>\` for self-assessed reliability

This approach is especially powerful when combined with Chain-of-Thought: the model reasons inside \`<thinking>\` tags (which you can log but hide from the user) and delivers the clean answer inside \`<answer>\` tags.

## Schema Enforcement with Pydantic and Zod

For production applications, prompt-based JSON generation is not enough. You need **validation** to catch malformed responses before they break your application.

**Pydantic (Python):** Define a data model and validate the model's output against it. If the response does not match the schema, you can retry or fall back gracefully.

**Zod (TypeScript):** The TypeScript equivalent, widely used with frameworks like LangChain and Vercel AI SDK.

Libraries like Instructor (Python) and zod-to-json-schema (TypeScript) can convert your validation schemas into JSON schemas that you send to the API, closing the loop between what you ask for and what you accept.

\`\`\`playground-python title="Schema Validation with Pydantic"
from openai import OpenAI
from pydantic import BaseModel, Field
import json

client = OpenAI()

# Define the expected output schema
class BookReview(BaseModel):
    title: str = Field(description="Book title")
    author: str = Field(description="Author name")
    rating: float = Field(ge=1.0, le=5.0, description="Rating from 1-5")
    genres: list[str] = Field(description="List of genres")
    summary: str = Field(max_length=200, description="Brief summary")
    recommended: bool = Field(description="Whether you recommend the book")

# Send the schema to the model
schema_text = json.dumps(BookReview.model_json_schema(), indent=2)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": (
            f"You are a book review API. Respond with JSON matching "
            f"this exact schema:\\n{schema_text}"
        )},
        {"role": "user", "content": (
            "Review: I just finished reading 'Project Hail Mary' by Andy Weir. "
            "What an incredible sci-fi novel! The science is fascinating, the humor "
            "is perfect, and Ryland Grace is one of the best protagonists I have "
            "encountered. Absolutely could not put it down."
        )}
    ],
    response_format={"type": "json_object"},
    temperature=0.0
)

# Validate with Pydantic
review = BookReview.model_validate_json(response.choices[0].message.content)
print(f"Title: {review.title}")
print(f"Author: {review.author}")
print(f"Rating: {review.rating}/5")
print(f"Genres: {', '.join(review.genres)}")
print(f"Summary: {review.summary}")
print(f"Recommended: {'Yes' if review.recommended else 'No'}")
\`\`\`

## Function Calling

Modern LLM APIs support **function calling** (also called tool use), which is the most robust way to get structured outputs. Instead of asking the model to generate JSON and hoping it matches your schema, you define functions with typed parameters and the model returns structured arguments for those functions.

Function calling is ideal when:
- You need the model to decide which action to take (routing)
- The output must conform to a strict schema every time
- You are building agents that interact with external tools
- You want the model to extract multiple distinct pieces of information

The model does not actually call the function -- it returns the function name and arguments in a structured format, and your code executes the actual function.

## Common Patterns

Here are the structured output patterns you will use most often in production:

**Entity extraction:** Pull structured data (names, dates, amounts, addresses) from unstructured text. Combine system prompt schema definition with JSON response format.

**Classification with metadata:** Categorize input into predefined classes and return additional metadata like confidence scores and reasoning. Use an enum field in your schema for the category.

**List generation:** Produce ordered or unordered lists of items with consistent attributes. Define an array of objects in your schema, each with the same fields.

**Multi-label tagging:** Assign multiple tags or labels from a fixed set. Use an array field constrained to allowed values.

**Structured comparison:** Compare two or more items across defined dimensions. Use a table format or a JSON object with nested comparison objects.

## Handling Failures

Even with schema enforcement, structured output generation can fail. Build these defenses into your application:

1. **Validation layer:** Always validate the parsed output against your schema before using it. Never trust raw model output in production.
2. **Retry logic:** If validation fails, retry with the same prompt (or a slightly modified one) up to 2-3 times. Different samples often produce valid output.
3. **Fallback strategy:** If retries are exhausted, fall back to a simpler extraction method or flag the input for human review.
4. **Logging:** Log all validation failures with the raw model output. This data is invaluable for improving your prompts over time.

## Key Takeaways

- Structured outputs transform LLMs from conversational tools into reliable data components
- Use JSON for machine-readable output, markdown tables for human-readable, XML tags for mixed
- Enforce schemas with Pydantic (Python) or Zod (TypeScript) to catch malformed responses
- Function calling is the most robust approach for strict schema conformance
- Always validate, retry on failure, and log errors -- never trust raw model output in production
`;
