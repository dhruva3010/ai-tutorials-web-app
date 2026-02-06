export const content = `
# Few-Shot Learning

Large language models are remarkably good at learning from examples embedded directly in the prompt. Instead of writing elaborate instructions describing what you want, you can simply **show** the model a few examples and let it infer the pattern. This technique -- called few-shot learning -- is one of the most reliable ways to get consistent, high-quality outputs.

## Zero-Shot, One-Shot, and Few-Shot

These terms describe how many examples you provide to the model before asking it to perform a task:

| Approach | Examples Given | Best For |
|----------|---------------|----------|
| **Zero-shot** | None | Simple, well-understood tasks the model already knows |
| **One-shot** | 1 | Clarifying a specific format or style |
| **Few-shot** | 2-6 | Complex tasks, custom formats, domain-specific patterns |

**Zero-shot** relies entirely on the model's training data. You give an instruction with no examples. This works well for common tasks like summarization or translation, but struggles with custom or nuanced requirements.

**One-shot** provides a single example. This is often enough to establish a format or pattern, but the model may overfit to quirks in that one example.

**Few-shot** provides multiple examples, allowing the model to identify the underlying pattern rather than memorizing a single instance. This is the sweet spot for most production use cases.

## How to Structure Examples

The most effective few-shot format uses a clear, consistent delimiter between examples. Each example should include both the input and the expected output so the model can see the complete pattern.

\`\`\`playground-python title="Few-Shot Classification"
from openai import OpenAI
client = OpenAI()

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You classify customer feedback into categories."},
        # Example 1
        {"role": "user", "content": "Feedback: The app crashes every time I try to upload a photo."},
        {"role": "assistant", "content": "Category: Bug Report\\nPriority: High\\nComponent: Upload"},
        # Example 2
        {"role": "user", "content": "Feedback: It would be great if you added dark mode."},
        {"role": "assistant", "content": "Category: Feature Request\\nPriority: Low\\nComponent: UI"},
        # Example 3
        {"role": "user", "content": "Feedback: Your customer support team was incredibly helpful!"},
        {"role": "assistant", "content": "Category: Praise\\nPriority: None\\nComponent: Support"},
        # Actual input
        {"role": "user", "content": "Feedback: The search function returns irrelevant results most of the time."},
    ],
    temperature=0.0
)

print(response.choices[0].message.content)
\`\`\`

Notice the structure: each example uses the \`user\` role for input and the \`assistant\` role for output. This mirrors a natural conversation and helps the model understand exactly what is expected.

## Choosing Good Examples

The quality of your examples matters far more than the quantity. Here are the principles for selecting effective examples:

**1. Cover the output space.** If you have five categories, include at least one example from each. Do not provide three examples that all map to the same category.

**2. Use representative inputs.** Choose examples that resemble the real inputs the model will encounter. If your production data includes typos and informal language, your examples should too.

**3. Show edge cases.** Include at least one example that is tricky or ambiguous. This teaches the model how to handle uncertainty rather than only easy cases.

**4. Keep examples consistent.** Every example should follow the exact same format. If one example uses "Category:" and another uses "Type:", the model will be confused about which convention to follow.

**5. Order matters.** Place your clearest, most straightforward examples first. Put edge cases or complex examples later. The model tends to weight earlier examples slightly more.

## Formatting Patterns

Several formatting approaches work well for few-shot prompts:

**Chat-style (recommended for APIs):** Uses alternating user/assistant messages as shown above. This is the most natural format for chat-based models.

**Delimiter-based:** Uses clear markers to separate examples within a single prompt.

**Labeled format:** Uses explicit labels like "Input:" and "Output:" to mark boundaries.

Whichever format you choose, **consistency is everything**. The model learns the pattern from the structure, so any variation between examples introduces noise.

## When Few-Shot Beats Zero-Shot

Few-shot learning provides the greatest advantage in these scenarios:

- **Custom formats:** When you need output in a specific structure that the model would not guess on its own (proprietary classification schemes, internal ticket formats, domain-specific notation).
- **Ambiguous tasks:** When the task could reasonably be interpreted in multiple ways, examples disambiguate your intent far better than instructions alone.
- **Tone matching:** When you need the model to match a specific writing style, voice, or level of formality.
- **Domain-specific reasoning:** When the model needs to apply rules or logic unique to your field (legal citation formats, medical coding, financial categorization).

For simple, well-defined tasks like "translate this to French" or "summarize in one sentence," zero-shot usually works just as well and saves tokens.

\`\`\`playground-python title="Few-Shot Data Extraction"
from openai import OpenAI
import json

client = OpenAI()

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": (
            "Extract structured data from product descriptions. "
            "Respond with JSON only."
        )},
        # Example 1
        {"role": "user", "content": (
            "The Nike Air Max 90 in white/black is available in sizes 8-13 "
            "and retails for $130. Free shipping on orders over $50."
        )},
        {"role": "assistant", "content": json.dumps({
            "product": "Nike Air Max 90",
            "color": "white/black",
            "sizes": "8-13",
            "price": 130.00,
            "shipping": "Free over $50"
        })},
        # Example 2
        {"role": "user", "content": (
            "Grab the Sony WH-1000XM5 noise-canceling headphones in midnight blue. "
            "On sale now at $279.99, down from $399.99. Ships in 2-3 days."
        )},
        {"role": "assistant", "content": json.dumps({
            "product": "Sony WH-1000XM5",
            "color": "midnight blue",
            "sizes": "N/A",
            "price": 279.99,
            "shipping": "2-3 days"
        })},
        # Actual input
        {"role": "user", "content": (
            "Check out the Patagonia Better Sweater in new navy, "
            "available in XS through XXL. Just $139 with standard "
            "shipping included at no extra cost."
        )}
    ],
    temperature=0.0
)

result = json.loads(response.choices[0].message.content)
print(json.dumps(result, indent=2))
\`\`\`

## Limitations

Few-shot learning is powerful but not without constraints:

- **Token cost:** Each example consumes tokens from your context window. With expensive models, 5-6 long examples can add meaningful cost per request.
- **Context window limits:** Very long examples or many examples may not fit, especially with large input data.
- **Not a substitute for fine-tuning:** If you need the model to learn hundreds of complex patterns, few-shot prompting will not scale. Fine-tuning is more appropriate for deep behavioral changes.
- **Overfitting risk:** If your examples are too similar, the model may copy surface features (like specific words) rather than learning the underlying pattern.

## Key Takeaways

- Few-shot learning teaches models by example rather than instruction
- Use 2-6 diverse, representative, consistently formatted examples
- Structure examples as user/assistant message pairs for chat APIs
- Few-shot is strongest for custom formats, ambiguous tasks, and domain-specific work
- Balance example quality against token cost -- fewer good examples beat many mediocre ones
`;
