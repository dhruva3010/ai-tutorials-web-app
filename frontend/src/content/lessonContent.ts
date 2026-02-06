// Lesson content index - imports all lesson markdown content
// Content is stored as template literal strings in individual files

import { content as aiWhatIsAi } from "./ai-fundamentals/what-is-ai";
import { content as aiNeuralNetworks } from "./ai-fundamentals/neural-networks";
import { content as aiTrainingBasics } from "./ai-fundamentals/training-basics";
import { content as aiEmbeddingsTokens } from "./ai-fundamentals/embeddings-and-tokens";
import { content as aiTransformers } from "./ai-fundamentals/transformers";

import { content as ragWhatIsRag } from "./rag/what-is-rag";
import { content as ragVectorDatabases } from "./rag/vector-databases";
import { content as ragDocumentChunking } from "./rag/document-chunking";
import { content as ragEmbeddingModels } from "./rag/embedding-models";
import { content as ragRetrievalPipelines } from "./rag/retrieval-pipelines";

import { content as llmWhyLocal } from "./local-llm/why-local-llms";
import { content as llmOllama } from "./local-llm/ollama-setup";
import { content as llmLlamaCpp } from "./local-llm/llama-cpp";
import { content as llmQuantization } from "./local-llm/quantization";
import { content as llmHardware } from "./local-llm/hardware-selection";

import { content as pePromptBasics } from "./prompt-engineering/prompt-basics";
import { content as peSystemPrompts } from "./prompt-engineering/system-prompts";
import { content as peFewShot } from "./prompt-engineering/few-shot-learning";
import { content as peChainOfThought } from "./prompt-engineering/chain-of-thought";
import { content as peStructuredOutputs } from "./prompt-engineering/structured-outputs";

const allContent: Record<string, Record<string, string>> = {
  "ai-fundamentals": {
    "what-is-ai": aiWhatIsAi,
    "neural-networks": aiNeuralNetworks,
    "training-basics": aiTrainingBasics,
    "embeddings-and-tokens": aiEmbeddingsTokens,
    transformers: aiTransformers,
  },
  rag: {
    "what-is-rag": ragWhatIsRag,
    "vector-databases": ragVectorDatabases,
    "document-chunking": ragDocumentChunking,
    "embedding-models": ragEmbeddingModels,
    "retrieval-pipelines": ragRetrievalPipelines,
  },
  "local-llm": {
    "why-local-llms": llmWhyLocal,
    "ollama-setup": llmOllama,
    "llama-cpp": llmLlamaCpp,
    quantization: llmQuantization,
    "hardware-selection": llmHardware,
  },
  "prompt-engineering": {
    "prompt-basics": pePromptBasics,
    "system-prompts": peSystemPrompts,
    "few-shot-learning": peFewShot,
    "chain-of-thought": peChainOfThought,
    "structured-outputs": peStructuredOutputs,
  },
};

export function getLessonContent(moduleSlug: string, lessonSlug: string): string {
  return allContent[moduleSlug]?.[lessonSlug] ?? "# Content Not Found\n\nThis lesson content is not yet available.";
}
