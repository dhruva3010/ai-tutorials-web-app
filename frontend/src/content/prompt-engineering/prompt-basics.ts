export const content = `
# Prompt Basics

Every interaction you have with a large language model begins with a **prompt** -- the text you send to the model to get a response. Whether you are asking a question, requesting a summary, or generating code, the quality of your prompt directly determines the quality of the output. Mastering the fundamentals of prompt construction is the single most impactful skill you can develop when working with LLMs.

## What Is a Prompt?

A prompt is simply the input text you provide to a language model. It can be as short as a single word or as long as several pages. The model reads your prompt, interprets your intent, and generates a continuation or response based on the patterns it learned during training.

Think of it like giving instructions to a highly capable but extremely literal assistant. The model does not read your mind -- it reads your text. Everything it needs to know must be present in the prompt itself.

## Anatomy of a Good Prompt

Effective prompts typically contain four components, though not every prompt needs all four:

| Component | Purpose | Example |
|-----------|---------|---------|
| **Instruction** | What you want the model to do | "Summarize the following article" |
| **Context** | Background information the model needs | "You are reviewing a technical paper on quantum computing" |
| **Input** | The data or content to process | The actual article text |
| **Output format** | How you want the response structured | "Provide your summary as 3 bullet points" |

The more clearly you define each component, the more predictable and useful the response becomes.

## Clarity and Specificity

Vague prompts produce vague results. Compare these two approaches:

- **Weak:** "Tell me about Python"
- **Strong:** "Explain three advantages of Python over Java for data science projects, with a brief code example for each"

The strong prompt specifies the topic (Python vs Java), the scope (three advantages), the domain (data science), and the format (code examples). This leaves far less room for the model to wander off course.

**Rules of thumb for clarity:**
- State exactly what you want, not what you do not want
- Specify length, format, and audience when relevant
- Use concrete nouns and action verbs
- Break complex requests into numbered steps

\`\`\`playground-python title="Vague vs. Specific Prompts"
from openai import OpenAI
client = OpenAI()

# Vague prompt -- unpredictable output
vague = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Tell me about sorting"}]
)

# Specific prompt -- focused, useful output
specific = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": (
        "Compare quicksort and mergesort in Python. "
        "For each algorithm, provide: "
        "1) Time complexity (best, average, worst), "
        "2) Space complexity, "
        "3) A 5-line code snippet. "
        "Format the response as a markdown table."
    )}]
)

print("=== Vague Prompt Result ===")
print(vague.choices[0].message.content[:300])
print("\\n=== Specific Prompt Result ===")
print(specific.choices[0].message.content[:500])
\`\`\`

## Common Mistakes

Even experienced developers fall into these traps:

1. **Overloading a single prompt.** Asking the model to do five different things at once leads to shallow treatment of each. Break complex tasks into a sequence of focused prompts.

2. **Assuming context.** The model does not remember previous conversations (unless you include them). Each prompt should be self-contained or explicitly include prior context.

3. **Ignoring output format.** If you do not specify a format, the model chooses one for you -- and it may not be what you need. Always state whether you want JSON, bullet points, a paragraph, or code.

4. **Being too polite at the expense of precision.** "Could you maybe try to possibly summarize this?" is weaker than "Summarize this in two sentences." Directness is not rude -- it is clear.

## Temperature and Top-p

Two key parameters control the randomness of model outputs:

**Temperature** (0.0 to 2.0): Controls randomness. Lower values (0.0-0.3) produce deterministic, focused output -- ideal for factual tasks, code generation, and classification. Higher values (0.7-1.2) introduce creativity and variety -- useful for brainstorming and creative writing.

**Top-p** (0.0 to 1.0): Also called "nucleus sampling." A top-p of 0.1 means the model only considers tokens in the top 10% of probability mass. Lower values increase focus; higher values increase diversity.

> **Tip:** Adjust one parameter at a time. Most practitioners set temperature and leave top-p at 1.0, or vice versa. Adjusting both simultaneously makes it harder to predict behavior.

\`\`\`playground-python title="Temperature Effects on Output"
from openai import OpenAI
client = OpenAI()

prompt = "Write a one-sentence product description for a coffee mug."

# Low temperature -- consistent, predictable
focused = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": prompt}],
    temperature=0.1
)

# High temperature -- creative, varied
creative = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": prompt}],
    temperature=1.2
)

print("Low temperature (0.1):")
print(focused.choices[0].message.content)
print("\\nHigh temperature (1.2):")
print(creative.choices[0].message.content)
\`\`\`

## Iterative Refinement

Prompt engineering is rarely a one-shot process. The most effective workflow is iterative:

1. **Start simple.** Write a basic prompt and observe the output.
2. **Identify gaps.** Is the response too long? Too vague? Missing key information? Wrong format?
3. **Add constraints.** Address each gap by adding specific instructions.
4. **Test with varied inputs.** A prompt that works for one example may fail on edge cases.
5. **Document what works.** Save effective prompts as templates for future use.

This cycle of write, test, and refine is the core practice of prompt engineering. There is no perfect prompt on the first try -- but there is always a better prompt on the next iteration.

## Key Takeaways

- A prompt is your interface to the model -- clarity in, quality out
- Structure prompts with instruction, context, input, and output format
- Be specific: state what you want, how long, in what format, for what audience
- Use temperature to control creativity vs. consistency
- Treat prompt writing as an iterative process, not a one-time task
`;
