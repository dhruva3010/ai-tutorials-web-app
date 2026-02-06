import { QuizQuestion } from "@/lib/types";

export const quizzes: Record<string, QuizQuestion[]> = {
  "prompt-basics": [
    {
      id: "pb-q1",
      question: "Which of the following makes a prompt more effective?",
      options: [
        "Being as vague as possible to give the model freedom",
        "Being specific and clear about the desired task, format, and context",
        "Using all capital letters",
        "Making the prompt as short as possible",
      ],
      correctIndex: 1,
      explanation:
        "Clear, specific prompts with explicit instructions about the task, desired format, and relevant context consistently produce better results than vague or ambiguous prompts.",
    },
    {
      id: "pb-q2",
      question: "What does the 'temperature' parameter control?",
      options: [
        "How fast the model generates text",
        "The randomness/creativity of the model's output - higher means more random",
        "The length of the output",
        "The language of the output",
      ],
      correctIndex: 1,
      explanation:
        "Temperature controls the randomness of token selection. Lower values (0-0.3) produce focused, deterministic outputs. Higher values (0.7-1.0) produce more creative, varied responses.",
    },
    {
      id: "pb-q3",
      question: "What is 'iterative refinement' in prompt engineering?",
      options: [
        "Running the same prompt multiple times",
        "Progressively improving your prompt based on the model's outputs until you get desired results",
        "Using multiple models simultaneously",
        "Translating prompts between languages",
      ],
      correctIndex: 1,
      explanation:
        "Iterative refinement means analyzing the model's output, identifying gaps or issues, and adjusting your prompt accordingly. It's the core practice of effective prompt engineering.",
    },
    {
      id: "pb-q4",
      question: "Which component is typically NOT part of a well-structured prompt?",
      options: [
        "Clear instructions for the task",
        "Relevant context or background information",
        "The model's internal architecture details",
        "The desired output format",
      ],
      correctIndex: 2,
      explanation:
        "A good prompt includes instructions, context, input data, and output format specifications. The model's internal architecture is not something the user needs to include.",
    },
  ],
  "system-prompts": [
    {
      id: "sp-q1",
      question: "What is the primary purpose of a system prompt?",
      options: [
        "To debug the model",
        "To set the model's behavior, persona, and constraints before the conversation begins",
        "To speed up inference",
        "To change the model's training data",
      ],
      correctIndex: 1,
      explanation:
        "System prompts establish the model's role, behavior guidelines, and constraints upfront, shaping how it responds to all subsequent user messages in the conversation.",
    },
    {
      id: "sp-q2",
      question: "In the chat message format, what are the three typical roles?",
      options: [
        "Admin, User, Bot",
        "System, User, Assistant",
        "Input, Process, Output",
        "Client, Server, Database",
      ],
      correctIndex: 1,
      explanation:
        "Most LLM APIs use three roles: System (sets behavior/context), User (the human's messages), and Assistant (the model's responses).",
    },
    {
      id: "sp-q3",
      question: "What are guardrails in system prompts?",
      options: [
        "Physical barriers around servers",
        "Instructions that define what the model should NOT do or topics to avoid",
        "A type of encryption",
        "A testing framework",
      ],
      correctIndex: 1,
      explanation:
        "Guardrails are explicit constraints in system prompts that define boundaries for the model's behavior, such as topics to avoid, response length limits, or content policies.",
    },
    {
      id: "sp-q4",
      question: "Which is the best practice for system prompts?",
      options: [
        "Keep them as short as possible - one sentence maximum",
        "Include clear role definition, expected behavior, constraints, and output format",
        "Write them in code rather than natural language",
        "Change the system prompt with every user message",
      ],
      correctIndex: 1,
      explanation:
        "Effective system prompts clearly define the role, expected behavior patterns, constraints/guardrails, and output format. They should be thorough but focused.",
    },
  ],
  "few-shot-learning": [
    {
      id: "fs-q1",
      question: "What is few-shot prompting?",
      options: [
        "Training a model from scratch with few data points",
        "Providing a small number of examples in the prompt to guide the model's behavior",
        "Using the model for only a few queries",
        "A method to make models smaller",
      ],
      correctIndex: 1,
      explanation:
        "Few-shot prompting includes examples of input-output pairs directly in the prompt, teaching the model the desired pattern without any parameter updates or fine-tuning.",
    },
    {
      id: "fs-q2",
      question: "How many examples does 'zero-shot' prompting use?",
      options: ["Zero", "One", "Three to five", "Hundreds"],
      correctIndex: 0,
      explanation:
        "Zero-shot prompting provides no examples - just the instruction and input. The model relies entirely on its pre-training to understand and complete the task.",
    },
    {
      id: "fs-q3",
      question: "When does few-shot prompting work best?",
      options: [
        "When you need the model to follow a specific output format or classification pattern",
        "When the task is extremely simple",
        "When you have millions of examples",
        "When you want the model to be creative",
      ],
      correctIndex: 0,
      explanation:
        "Few-shot prompting excels when you need consistent output formatting, specific classification labels, or particular reasoning patterns that are hard to describe but easy to demonstrate.",
    },
    {
      id: "fs-q4",
      question: "What is a key consideration when choosing few-shot examples?",
      options: [
        "Always use the longest examples possible",
        "Examples should be diverse, representative, and clearly demonstrate the desired pattern",
        "Use only examples where the model previously failed",
        "Only use examples in English",
      ],
      correctIndex: 1,
      explanation:
        "Good few-shot examples should be diverse (covering different cases), representative of real inputs, and clearly demonstrate the desired input-to-output mapping.",
    },
  ],
  "chain-of-thought": [
    {
      id: "cot-q1",
      question: "What is Chain-of-Thought (CoT) prompting?",
      options: [
        "Connecting multiple models in sequence",
        "Asking the model to show its reasoning step-by-step before giving a final answer",
        "A way to chain multiple API calls",
        "A technique for faster inference",
      ],
      correctIndex: 1,
      explanation:
        "Chain-of-Thought prompting asks the model to break down its reasoning into explicit steps, which often leads to more accurate answers, especially for complex reasoning tasks.",
    },
    {
      id: "cot-q2",
      question: "Adding 'Let's think step by step' to a prompt is an example of:",
      options: [
        "Few-shot prompting",
        "Zero-shot Chain-of-Thought prompting",
        "System prompting",
        "Fine-tuning",
      ],
      correctIndex: 1,
      explanation:
        "Adding 'Let's think step by step' without providing examples is zero-shot CoT. It triggers the model to reason through the problem without needing demonstration examples.",
    },
    {
      id: "cot-q3",
      question: "Chain-of-Thought prompting is most helpful for:",
      options: [
        "Simple factual lookups",
        "Math, logic, and multi-step reasoning problems",
        "Creative writing",
        "Translation tasks",
      ],
      correctIndex: 1,
      explanation:
        "CoT provides the biggest improvements on tasks requiring multi-step reasoning: math word problems, logical deduction, complex analysis, and any task where intermediate steps matter.",
    },
    {
      id: "cot-q4",
      question: "What is self-consistency in the context of CoT?",
      options: [
        "Always using the same prompt",
        "Generating multiple reasoning paths and selecting the most common answer",
        "Making sure the model never contradicts itself",
        "Using the same temperature every time",
      ],
      correctIndex: 1,
      explanation:
        "Self-consistency generates multiple Chain-of-Thought reasoning paths for the same problem and picks the answer that appears most frequently, improving reliability.",
    },
    {
      id: "cot-q5",
      question: "Tree-of-Thought extends CoT by:",
      options: [
        "Using only tree-related examples",
        "Exploring multiple reasoning branches and evaluating which paths are most promising",
        "Organizing prompts in a tree data structure",
        "Using decision trees instead of neural networks",
      ],
      correctIndex: 1,
      explanation:
        "Tree-of-Thought extends CoT by allowing the model to explore multiple reasoning branches at each step, evaluate their promise, and backtrack from unpromising paths.",
    },
  ],
  "structured-outputs": [
    {
      id: "so-q1",
      question: "Why are structured outputs important for AI applications?",
      options: [
        "They make responses look prettier",
        "They allow programmatic parsing and integration with other systems",
        "They reduce model size",
        "They speed up inference",
      ],
      correctIndex: 1,
      explanation:
        "Structured outputs (JSON, XML, etc.) can be reliably parsed by code, enabling integration with databases, APIs, and downstream processing pipelines in production applications.",
    },
    {
      id: "so-q2",
      question: "Which technique helps ensure consistent JSON output from an LLM?",
      options: [
        "Using higher temperature",
        "Providing a JSON schema in the prompt and showing an example of the desired format",
        "Asking in a different language",
        "Using a smaller model",
      ],
      correctIndex: 1,
      explanation:
        "Providing a clear JSON schema and example in the prompt helps the model understand exactly what structure to produce, significantly improving consistency.",
    },
    {
      id: "so-q3",
      question: "What is function calling in the context of LLMs?",
      options: [
        "The model executing code on a server",
        "A structured way for models to indicate they want to call a specific function with typed parameters",
        "Calling the API from a function",
        "A debugging technique",
      ],
      correctIndex: 1,
      explanation:
        "Function calling is a feature where models can output structured function invocations with typed parameters, enabling reliable tool use and structured output generation.",
    },
    {
      id: "so-q4",
      question: "What is the benefit of using XML tags in prompts for structured outputs?",
      options: [
        "XML is faster to process",
        "Tags provide clear delimiters that help the model organize different parts of its response",
        "XML is required by all LLMs",
        "It makes the output smaller",
      ],
      correctIndex: 1,
      explanation:
        "XML tags provide clear, unambiguous delimiters that help organize different sections of the response. Models can reliably place content within tagged sections.",
    },
  ],
};
