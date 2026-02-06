import { Module } from "@/lib/types";

export const modules: Module[] = [
  {
    slug: "ai-fundamentals",
    title: "AI/ML Fundamentals",
    description:
      "Learn the core concepts behind artificial intelligence and machine learning, from neural networks to transformers.",
    icon: "Cpu",
    color: "indigo",
    lessons: [
      {
        slug: "what-is-ai",
        title: "What is AI?",
        description: "An introduction to artificial intelligence, its history, and key concepts.",
        order: 1,
      },
      {
        slug: "neural-networks",
        title: "Neural Networks",
        description: "Understanding how artificial neural networks work, layer by layer.",
        order: 2,
      },
      {
        slug: "training-basics",
        title: "Training Basics",
        description: "Loss functions, gradient descent, and how models learn from data.",
        order: 3,
      },
      {
        slug: "embeddings-and-tokens",
        title: "Embeddings & Tokens",
        description: "How text becomes numbers that AI models can understand.",
        order: 4,
      },
      {
        slug: "transformers",
        title: "Transformers",
        description: "The architecture behind modern language models like GPT and Claude.",
        order: 5,
      },
    ],
  },
  {
    slug: "rag",
    title: "RAG",
    description:
      "Master Retrieval-Augmented Generation to build AI apps that use your own data for accurate answers.",
    icon: "Database",
    color: "emerald",
    lessons: [
      {
        slug: "what-is-rag",
        title: "What is RAG?",
        description: "Introduction to Retrieval-Augmented Generation and why it matters.",
        order: 1,
      },
      {
        slug: "vector-databases",
        title: "Vector Databases",
        description: "Storing and searching high-dimensional embeddings efficiently.",
        order: 2,
      },
      {
        slug: "document-chunking",
        title: "Document Chunking",
        description: "Strategies for splitting documents into effective retrieval units.",
        order: 3,
      },
      {
        slug: "embedding-models",
        title: "Embedding Models",
        description: "Choosing and using models to convert text into vector representations.",
        order: 4,
      },
      {
        slug: "retrieval-pipelines",
        title: "Retrieval Pipelines",
        description: "Building end-to-end RAG pipelines that combine retrieval with generation.",
        order: 5,
      },
    ],
  },
  {
    slug: "local-llm",
    title: "Local LLM Setup",
    description:
      "Set up and run large language models locally on your own hardware for privacy and control.",
    icon: "BookOpen",
    color: "amber",
    lessons: [
      {
        slug: "why-local-llms",
        title: "Why Local LLMs?",
        description: "Benefits of running language models locally: privacy, cost, and customization.",
        order: 1,
      },
      {
        slug: "ollama-setup",
        title: "Ollama Setup",
        description: "Installing and running models with Ollama, the easiest local LLM tool.",
        order: 2,
      },
      {
        slug: "llama-cpp",
        title: "llama.cpp",
        description: "Running quantized models with llama.cpp for maximum performance.",
        order: 3,
      },
      {
        slug: "quantization",
        title: "Quantization",
        description: "Understanding model quantization: GGUF, GPTQ, AWQ, and trade-offs.",
        order: 4,
      },
      {
        slug: "hardware-selection",
        title: "Hardware & Model Selection",
        description: "Matching models to your hardware: RAM, VRAM, and performance guide.",
        order: 5,
      },
    ],
  },
  {
    slug: "prompt-engineering",
    title: "Prompt Engineering",
    description:
      "Learn techniques to write effective prompts that get the best results from AI models.",
    icon: "MessageSquare",
    color: "rose",
    lessons: [
      {
        slug: "prompt-basics",
        title: "Prompt Basics",
        description: "Fundamentals of communicating effectively with language models.",
        order: 1,
      },
      {
        slug: "system-prompts",
        title: "System Prompts",
        description: "Using system-level instructions to shape model behavior and persona.",
        order: 2,
      },
      {
        slug: "few-shot-learning",
        title: "Few-Shot Learning",
        description: "Teaching models by example with few-shot and one-shot prompting.",
        order: 3,
      },
      {
        slug: "chain-of-thought",
        title: "Chain-of-Thought",
        description: "Getting better reasoning by asking models to think step-by-step.",
        order: 4,
      },
      {
        slug: "structured-outputs",
        title: "Structured Outputs",
        description: "Getting consistent JSON, tables, and formatted responses from models.",
        order: 5,
      },
    ],
  },
];

export function getModule(slug: string): Module | undefined {
  return modules.find((m) => m.slug === slug);
}

export function getLesson(moduleSlug: string, lessonSlug: string) {
  const mod = getModule(moduleSlug);
  if (!mod) return undefined;
  return mod.lessons.find((l) => l.slug === lessonSlug);
}

export function getAdjacentLessons(moduleSlug: string, lessonSlug: string) {
  const mod = getModule(moduleSlug);
  if (!mod) return { prev: undefined, next: undefined };
  const idx = mod.lessons.findIndex((l) => l.slug === lessonSlug);
  return {
    prev: idx > 0 ? mod.lessons[idx - 1] : undefined,
    next: idx < mod.lessons.length - 1 ? mod.lessons[idx + 1] : undefined,
  };
}
