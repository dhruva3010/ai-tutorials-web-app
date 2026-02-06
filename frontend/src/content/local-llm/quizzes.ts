import { QuizQuestion } from "@/lib/types";

export const quizzes: Record<string, QuizQuestion[]> = {
  "why-local-llms": [
    {
      id: "ll1-q1",
      question: "What is the primary privacy advantage of running LLMs locally?",
      options: [
        "Local models are encrypted",
        "Your data never leaves your machine, avoiding third-party data exposure",
        "Local models can't generate personal information",
        "Local models automatically anonymize data",
      ],
      correctIndex: 1,
      explanation:
        "When running models locally, all data processing happens on your hardware. No data is sent to external servers, eliminating concerns about data exposure to third parties.",
    },
    {
      id: "ll1-q2",
      question: "Which is a significant trade-off of local LLMs compared to cloud APIs?",
      options: [
        "Local models can't process text",
        "Local models require significant hardware resources and are often less capable than the largest cloud models",
        "Local models only work on Linux",
        "Local models require constant internet access",
      ],
      correctIndex: 1,
      explanation:
        "Local LLMs require your own GPU/CPU resources and are typically smaller than the largest cloud models (like GPT-4 or Claude), which means they may be less capable at complex tasks.",
    },
    {
      id: "ll1-q3",
      question: "When is running a local LLM most advantageous?",
      options: [
        "When you need the absolute best model quality regardless of cost",
        "When you have strict data privacy requirements or need offline access",
        "When you only need to run one query per day",
        "When you don't have any GPU hardware",
      ],
      correctIndex: 1,
      explanation:
        "Local LLMs are most valuable when data privacy is critical (healthcare, legal, finance), when offline access is needed, or when you have high-volume usage that makes API costs prohibitive.",
    },
    {
      id: "ll1-q4",
      question: "What is data sovereignty in the context of local LLMs?",
      options: [
        "The model owns your data",
        "Keeping data within specific legal jurisdictions by processing it on local infrastructure",
        "A type of encryption",
        "A licensing agreement",
      ],
      correctIndex: 1,
      explanation:
        "Data sovereignty means keeping data within specific jurisdictions to comply with regulations like GDPR. Local LLMs help by ensuring data is processed on infrastructure you control.",
    },
  ],
  "ollama-setup": [
    {
      id: "ol-q1",
      question: "What is Ollama?",
      options: [
        "A cloud AI service",
        "A tool for easily running open-source LLMs locally with a simple CLI interface",
        "A programming language",
        "A vector database",
      ],
      correctIndex: 1,
      explanation:
        "Ollama is a tool that simplifies running open-source LLMs locally. It handles model downloading, quantization, and provides a simple CLI and API interface.",
    },
    {
      id: "ol-q2",
      question: "Which command pulls and runs a model in Ollama?",
      options: [
        "ollama download llama3",
        "ollama run llama3.2",
        "ollama install llama3",
        "ollama start llama3",
      ],
      correctIndex: 1,
      explanation:
        "The 'ollama run' command both downloads (if not cached) and starts a model. For example, 'ollama run llama3.2' will pull the model if needed and start an interactive chat.",
    },
    {
      id: "ol-q3",
      question: "What port does Ollama's API server run on by default?",
      options: ["3000", "8080", "11434", "5000"],
      correctIndex: 2,
      explanation:
        "Ollama runs its REST API on port 11434 by default. You can interact with it at http://localhost:11434/api/generate or /api/chat.",
    },
    {
      id: "ol-q4",
      question: "What is a Modelfile in Ollama?",
      options: [
        "A log file of model outputs",
        "A configuration file for customizing model parameters, system prompts, and behavior",
        "A binary file containing model weights",
        "A test file for model evaluation",
      ],
      correctIndex: 1,
      explanation:
        "A Modelfile is Ollama's configuration format (similar to Dockerfile) that lets you customize a model's parameters, system prompt, template, and other settings.",
    },
  ],
  "llama-cpp": [
    {
      id: "lc-q1",
      question: "What is the primary advantage of llama.cpp?",
      options: [
        "It only works with Llama models",
        "It enables efficient CPU and GPU inference for GGUF quantized models with minimal dependencies",
        "It's a cloud service",
        "It requires Python",
      ],
      correctIndex: 1,
      explanation:
        "llama.cpp is a C/C++ implementation that enables efficient inference on CPUs and GPUs with minimal dependencies, supporting the GGUF format for quantized models.",
    },
    {
      id: "lc-q2",
      question: "What is the GGUF format?",
      options: [
        "A programming language",
        "A file format for storing quantized model weights that replaced GGML",
        "A GPU architecture",
        "A type of neural network",
      ],
      correctIndex: 1,
      explanation:
        "GGUF (GPT-Generated Unified Format) is a binary file format for storing quantized LLM weights. It replaced the older GGML format and includes metadata within the file.",
    },
    {
      id: "lc-q3",
      question: "The -ngl flag in llama.cpp controls:",
      options: [
        "The number of tokens to generate",
        "The number of model layers offloaded to GPU for faster inference",
        "The number of threads",
        "The context window size",
      ],
      correctIndex: 1,
      explanation:
        "The -ngl (number of GPU layers) flag controls how many model layers are offloaded to the GPU. More layers on GPU means faster inference but requires more VRAM.",
    },
    {
      id: "lc-q4",
      question: "llama.cpp server mode is useful for:",
      options: [
        "Training new models",
        "Providing an OpenAI-compatible API endpoint for applications to connect to",
        "Downloading models from the internet",
        "Converting models between formats",
      ],
      correctIndex: 1,
      explanation:
        "Server mode runs llama.cpp as an HTTP server with an OpenAI-compatible API, allowing applications to connect to it as if it were a cloud API endpoint.",
    },
  ],
  quantization: [
    {
      id: "qt-q1",
      question: "What is model quantization?",
      options: [
        "Making a model larger for better accuracy",
        "Reducing the precision of model weights (e.g., 32-bit to 4-bit) to decrease size and speed up inference",
        "Adding more training data",
        "Splitting a model across multiple machines",
      ],
      correctIndex: 1,
      explanation:
        "Quantization reduces the numerical precision of model weights (e.g., from FP16 to INT4), significantly reducing memory requirements and often improving inference speed with minimal quality loss.",
    },
    {
      id: "qt-q2",
      question: "A Q4_K_M quantized model compared to FP16 is approximately:",
      options: [
        "The same size",
        "About 75% smaller (roughly 4x reduction)",
        "Only 10% smaller",
        "Twice as large",
      ],
      correctIndex: 1,
      explanation:
        "Q4_K_M uses ~4.5 bits per weight compared to 16 bits for FP16, resulting in roughly a 3.5-4x size reduction. A 14GB FP16 model becomes about 4GB at Q4.",
    },
    {
      id: "qt-q3",
      question: "Which quantization format is most commonly used with llama.cpp?",
      options: ["GPTQ", "AWQ", "GGUF", "ONNX"],
      correctIndex: 2,
      explanation:
        "GGUF is the standard format for llama.cpp. GPTQ and AWQ are primarily used with GPU-only frameworks like vLLM or Hugging Face Transformers.",
    },
    {
      id: "qt-q4",
      question: "As quantization becomes more aggressive (fewer bits), what trade-off occurs?",
      options: [
        "Models become larger",
        "Model quality degrades, especially for complex reasoning tasks",
        "Models require more VRAM",
        "Inference becomes slower",
      ],
      correctIndex: 1,
      explanation:
        "More aggressive quantization (lower bit counts) reduces quality, particularly for tasks requiring nuanced reasoning. Q4 is a common sweet spot balancing size and quality.",
    },
    {
      id: "qt-q5",
      question: "What does perplexity measure in the context of quantization?",
      options: [
        "How fast the model runs",
        "How well the model predicts text - lower means the quantized model better preserves original quality",
        "The size of the model file",
        "How many GPUs are needed",
      ],
      correctIndex: 1,
      explanation:
        "Perplexity measures how surprised the model is by test text. Lower perplexity means better predictions. Comparing perplexity between quantized and original models shows how much quality was lost.",
    },
  ],
  "hardware-selection": [
    {
      id: "hw-q1",
      question: "For running a 7B parameter model at Q4 quantization, approximately how much RAM/VRAM is needed?",
      options: [
        "512 MB",
        "About 4-6 GB",
        "About 32 GB",
        "About 128 GB",
      ],
      correctIndex: 1,
      explanation:
        "A 7B model at Q4 quantization is roughly 4GB, plus overhead for context and KV cache. You'll need approximately 4-6 GB of RAM or VRAM to run it comfortably.",
    },
    {
      id: "hw-q2",
      question: "Why is GPU inference generally faster than CPU inference for LLMs?",
      options: [
        "GPUs have faster clock speeds",
        "GPUs have thousands of cores for parallel matrix operations and higher memory bandwidth",
        "CPUs can't run AI models",
        "GPUs have more storage space",
      ],
      correctIndex: 1,
      explanation:
        "GPUs excel at the parallel matrix multiplications that LLMs require. They have thousands of cores and much higher memory bandwidth than CPUs, leading to significantly faster inference.",
    },
    {
      id: "hw-q3",
      question: "What is tokens per second (tok/s) a measure of?",
      options: [
        "How fast a model trains",
        "The inference speed - how many tokens the model generates per second",
        "The number of tokens in the model's vocabulary",
        "The cost per API call",
      ],
      correctIndex: 1,
      explanation:
        "Tokens per second measures inference speed - how quickly the model generates output. Higher tok/s means faster, more responsive text generation. 30+ tok/s feels interactive.",
    },
    {
      id: "hw-q4",
      question: "Which model family is known for being particularly efficient on limited hardware?",
      options: [
        "GPT-4",
        "Microsoft's Phi series (small but capable models)",
        "Claude",
        "PaLM",
      ],
      correctIndex: 1,
      explanation:
        "Microsoft's Phi models (Phi-2, Phi-3) are designed to be small (2-4B parameters) but surprisingly capable, making them excellent for limited hardware scenarios.",
    },
  ],
};
