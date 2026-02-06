export const content = `
# Chain-of-Thought Prompting

Large language models generate text one token at a time, predicting each next word based on everything that came before it. By default, the model jumps straight to an answer. But for complex problems -- math, logic, multi-step reasoning -- this shortcut often leads to errors. **Chain-of-Thought (CoT) prompting** asks the model to show its work, and this simple change dramatically improves accuracy on reasoning tasks.

## What Is Chain-of-Thought?

Chain-of-Thought prompting is a technique where you instruct the model to break a problem into intermediate reasoning steps before arriving at a final answer. Instead of asking "What is the answer?", you ask "Walk through this step by step, then give the answer."

The intuition is straightforward: when humans solve complex problems, we do not jump to the conclusion. We work through sub-problems, check intermediate results, and build toward the answer. CoT prompting encourages the model to do the same.

**Without CoT:** The model sees the problem and immediately generates an answer, sometimes skipping critical reasoning steps.

**With CoT:** The model generates its reasoning process as text, which becomes part of its context for generating the next token. Each reasoning step informs the next, leading to more accurate conclusions.

## The Magic Phrase

The simplest form of CoT is appending a single instruction to your prompt:

> "Let's think step by step."

This phrase, introduced in research by Kojima et al. (2022), is surprisingly effective. It triggers the model to decompose problems into sequential steps without requiring any examples. This is called **zero-shot CoT** because it requires no demonstrations -- just the instruction to reason explicitly.

Other effective trigger phrases include:
- "Work through this problem step by step."
- "Explain your reasoning before giving the final answer."
- "Break this down into sub-problems."
- "Think carefully and show each step."

\`\`\`playground-python title="Chain-of-Thought for Math Problems"
from openai import OpenAI
client = OpenAI()

problem = (
    "A store sells notebooks for $4 each. If you buy 5 or more, "
    "you get a 20% discount on the entire purchase. "
    "Tax is 8%. How much does it cost to buy 7 notebooks?"
)

# Without CoT -- model may skip steps and get wrong answer
direct = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "user", "content": f"{problem}\\nGive the final answer only."}
    ],
    temperature=0.0
)

# With CoT -- model reasons through each step
cot = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "user", "content": (
            f"{problem}\\n\\n"
            "Let's solve this step by step:\\n"
            "1. Calculate the base price\\n"
            "2. Apply any discounts\\n"
            "3. Calculate tax\\n"
            "4. Find the total"
        )}
    ],
    temperature=0.0
)

print("=== Direct Answer ===")
print(direct.choices[0].message.content)
print("\\n=== Chain-of-Thought ===")
print(cot.choices[0].message.content)
\`\`\`

## Explicit Reasoning Chains

For critical applications, you can go beyond "think step by step" and define the exact reasoning structure you want the model to follow. This gives you more control and more consistent outputs.

**Template approach:**

Instead of letting the model decide how to reason, provide a skeleton:

- Step 1: Identify the key variables in the problem
- Step 2: Determine which formula or rule applies
- Step 3: Plug in the values and calculate
- Step 4: Verify the result makes sense
- Step 5: State the final answer

This is especially valuable in production systems where you need the reasoning to follow a predictable, auditable path.

## Self-Consistency

A powerful extension of CoT is **self-consistency** (Wang et al., 2022). The idea is simple: instead of generating one chain of thought, generate several (using higher temperature), then take the majority answer.

Different reasoning paths may make different errors, but the correct answer tends to appear most frequently. This is analogous to polling a group of experts -- individual mistakes cancel out.

**How to implement self-consistency:**
1. Set temperature to 0.7-1.0
2. Generate 5-10 responses to the same CoT prompt
3. Extract the final answer from each response
4. Take the most common answer as the final result

This approach trades compute cost for accuracy and is particularly effective on math and logic problems where there is one correct answer.

## Tree-of-Thought

**Tree-of-Thought (ToT)** extends CoT further by exploring multiple reasoning branches at each step, not just at the end. Instead of following a single linear chain, the model considers several possible next steps, evaluates which are most promising, and continues down the best paths.

Think of it as the difference between walking down a single hallway (CoT) versus navigating a maze where you explore multiple corridors and backtrack from dead ends (ToT).

ToT is most useful for:
- Planning and strategy problems
- Puzzles with multiple valid approaches
- Creative tasks where exploration is valuable
- Problems where early mistakes are costly and hard to recover from

## When CoT Helps Most

Chain-of-Thought prompting does not help equally on all tasks. It provides the biggest improvements on:

| Task Type | Why CoT Helps | Improvement |
|-----------|---------------|-------------|
| **Arithmetic** | Forces the model to compute each operation | Very high |
| **Multi-step logic** | Prevents skipping intermediate conclusions | High |
| **Word problems** | Helps extract relevant information before solving | High |
| **Code debugging** | Encourages systematic checking of each line | Moderate |
| **Common sense reasoning** | Makes implicit knowledge explicit | Moderate |
| **Simple factual recall** | Model already knows the answer directly | Low / none |

For straightforward tasks like "What is the capital of France?", CoT adds unnecessary tokens without improving accuracy. Reserve it for problems that genuinely require multi-step reasoning.

\`\`\`playground-python title="CoT for Logical Reasoning"
from openai import OpenAI
client = OpenAI()

logic_problem = (
    "In a group of 30 students: "
    "18 play basketball, 15 play soccer, and 10 play both. "
    "How many students play neither sport?"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": (
            "You are a math tutor. For every problem, follow this "
            "exact reasoning structure:\\n"
            "GIVEN: List the known information\\n"
            "APPROACH: State the method or formula you will use\\n"
            "STEPS: Show each calculation\\n"
            "CHECK: Verify the answer makes sense\\n"
            "ANSWER: State the final result"
        )},
        {"role": "user", "content": logic_problem}
    ],
    temperature=0.0
)

print(response.choices[0].message.content)
\`\`\`

## Combining CoT with Other Techniques

Chain-of-Thought works well in combination with other prompting strategies:

- **CoT + Few-Shot:** Provide examples that include reasoning steps, not just input-output pairs. This teaches the model both *what* to reason about and *how* to reason.
- **CoT + System Prompts:** Use the system prompt to enforce a reasoning template across all interactions.
- **CoT + Structured Output:** Ask the model to reason in a scratchpad section, then output the final answer in a structured format like JSON.

A common production pattern is to separate the reasoning from the answer: the model thinks in a "reasoning" field and responds in an "answer" field. This lets you log the reasoning for debugging while serving only the answer to the user.

## Key Takeaways

- Chain-of-Thought prompting asks models to show their reasoning before answering
- Even "Let's think step by step" significantly boosts accuracy on reasoning tasks
- Explicit reasoning templates give you more control over the thought process
- Self-consistency (multiple reasoning paths, majority vote) further improves reliability
- CoT helps most with math, logic, and multi-step problems -- not simple factual recall
- Combine CoT with few-shot examples and structured outputs for production-grade results
`;
