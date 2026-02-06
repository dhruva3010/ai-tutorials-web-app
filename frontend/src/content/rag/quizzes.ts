import { QuizQuestion } from "@/lib/types";

export const quizzes: Record<string, QuizQuestion[]> = {
  "what-is-rag": [
    {
      id: "rag1-q1",
      question: "What problem does RAG primarily solve?",
      options: [
        "Making models run faster",
        "Reducing hallucinations by grounding responses in retrieved documents",
        "Making models smaller",
        "Translating between languages",
      ],
      correctIndex: 1,
      explanation:
        "RAG reduces hallucinations by retrieving relevant documents and using them as context for generation, grounding the model's responses in factual source material.",
    },
    {
      id: "rag1-q2",
      question: "What are the three main steps in a RAG pipeline?",
      options: [
        "Train, Test, Deploy",
        "Retrieve, Augment, Generate",
        "Encode, Decode, Output",
        "Index, Search, Rank",
      ],
      correctIndex: 1,
      explanation:
        "RAG follows three steps: Retrieve relevant documents from a knowledge base, Augment the prompt with retrieved context, and Generate a response using the augmented prompt.",
    },
    {
      id: "rag1-q3",
      question: "When is RAG preferred over fine-tuning?",
      options: [
        "When you need to change the model's writing style",
        "When you need the model to access frequently updated or domain-specific knowledge",
        "When you want the model to be smaller",
        "When you need faster inference speed",
      ],
      correctIndex: 1,
      explanation:
        "RAG is preferred when knowledge changes frequently or is domain-specific because you only need to update the document store. Fine-tuning bakes knowledge into the model weights, making updates expensive.",
    },
    {
      id: "rag1-q4",
      question: "Which of these is NOT a typical RAG use case?",
      options: [
        "Customer support chatbot over company docs",
        "Question answering over research papers",
        "Image generation from text prompts",
        "Code assistant with access to internal repositories",
      ],
      correctIndex: 2,
      explanation:
        "Image generation is not a RAG use case. RAG is used for text-based tasks where the model needs access to external knowledge to generate accurate responses.",
    },
  ],
  "vector-databases": [
    {
      id: "vdb-q1",
      question: "What is cosine similarity used for in vector databases?",
      options: [
        "Compressing vectors to save space",
        "Measuring the angle between two vectors to determine their similarity",
        "Converting text to vectors",
        "Sorting vectors alphabetically",
      ],
      correctIndex: 1,
      explanation:
        "Cosine similarity measures the cosine of the angle between two vectors, giving a value between -1 and 1. Vectors pointing in similar directions (similar meaning) have cosine similarity close to 1.",
    },
    {
      id: "vdb-q2",
      question: "What does HNSW stand for and what is it used for?",
      options: [
        "High Network Speed Wireless - for fast data transfer",
        "Hierarchical Navigable Small World - for approximate nearest neighbor search",
        "Hash-based Numeric Search Wrapper - for exact matching",
        "Hybrid Neural Search Weights - for ranking results",
      ],
      correctIndex: 1,
      explanation:
        "HNSW (Hierarchical Navigable Small World) is a graph-based algorithm for approximate nearest neighbor search. It builds a multi-layer graph structure for efficient similarity search.",
    },
    {
      id: "vdb-q3",
      question: "Which of the following is a vector database?",
      options: ["MySQL", "MongoDB", "Chroma", "Redis"],
      correctIndex: 2,
      explanation:
        "Chroma is a purpose-built vector database designed for storing and searching embeddings. While Redis has vector search capabilities, Chroma is specifically designed for this use case.",
    },
    {
      id: "vdb-q4",
      question: "Metadata filtering in vector search allows you to:",
      options: [
        "Make vectors smaller",
        "Narrow search results by attributes like date, category, or source",
        "Increase the number of dimensions",
        "Speed up embedding generation",
      ],
      correctIndex: 1,
      explanation:
        "Metadata filtering lets you combine semantic similarity search with attribute-based filtering, such as only searching documents from a specific date range or category.",
    },
  ],
  "document-chunking": [
    {
      id: "dc-q1",
      question: "Why is document chunking important in RAG?",
      options: [
        "To make documents look prettier",
        "To create appropriately-sized pieces that fit context windows and improve retrieval accuracy",
        "To encrypt the documents",
        "To translate documents into different languages",
      ],
      correctIndex: 1,
      explanation:
        "Chunking creates pieces that are small enough to fit in context windows and focused enough to be relevant when retrieved, improving both retrieval accuracy and generation quality.",
    },
    {
      id: "dc-q2",
      question: "What is chunk overlap and why is it used?",
      options: [
        "When chunks are stored in multiple databases",
        "Including some shared text between adjacent chunks to preserve context at boundaries",
        "When multiple users access the same chunk",
        "A way to compress chunks",
      ],
      correctIndex: 1,
      explanation:
        "Chunk overlap means adjacent chunks share some text at their boundaries. This prevents important information from being split across chunks and losing context.",
    },
    {
      id: "dc-q3",
      question: "What is semantic chunking?",
      options: [
        "Splitting text at fixed character counts",
        "Splitting text based on meaning and topic boundaries",
        "Randomly splitting text",
        "Splitting text by file format",
      ],
      correctIndex: 1,
      explanation:
        "Semantic chunking splits text based on meaning, using embeddings or NLP to identify natural topic boundaries. This creates more coherent chunks than fixed-size splitting.",
    },
    {
      id: "dc-q4",
      question: "What is a typical recommended chunk size for RAG applications?",
      options: [
        "10-50 characters",
        "256-1024 tokens",
        "50,000-100,000 tokens",
        "Exactly 1 sentence",
      ],
      correctIndex: 1,
      explanation:
        "A chunk size of 256-1024 tokens is commonly recommended. This balances having enough context for meaningful retrieval while staying focused enough for relevance.",
    },
  ],
  "embedding-models": [
    {
      id: "em-q1",
      question: "What do embedding models output?",
      options: [
        "Human-readable text summaries",
        "Dense numerical vectors that represent semantic meaning",
        "Binary classification labels",
        "Translated text",
      ],
      correctIndex: 1,
      explanation:
        "Embedding models convert text into dense numerical vectors (arrays of floating-point numbers) where semantic meaning is encoded in the vector space.",
    },
    {
      id: "em-q2",
      question: "What is the MTEB benchmark?",
      options: [
        "A model training framework",
        "A comprehensive benchmark for evaluating embedding model quality across tasks",
        "A vector database",
        "A chunking strategy",
      ],
      correctIndex: 1,
      explanation:
        "MTEB (Massive Text Embedding Benchmark) evaluates embedding models across multiple tasks including retrieval, classification, clustering, and semantic similarity.",
    },
    {
      id: "em-q3",
      question: "Why might you choose a local embedding model over an API-based one?",
      options: [
        "Local models are always more accurate",
        "For data privacy, lower latency, no per-request costs, and offline capability",
        "Local models have more dimensions",
        "API models don't support English",
      ],
      correctIndex: 1,
      explanation:
        "Local embedding models keep data private, eliminate per-request API costs, offer lower latency, and work offline. The trade-off is needing local compute resources.",
    },
    {
      id: "em-q4",
      question: "What does embedding dimensionality affect?",
      options: [
        "Only the color of visualizations",
        "Storage requirements, search speed, and the amount of information captured",
        "The language the model supports",
        "The number of documents you can embed",
      ],
      correctIndex: 1,
      explanation:
        "Higher dimensionality can capture more nuanced information but requires more storage and slower search. Common dimensions range from 384 to 1536.",
    },
  ],
  "retrieval-pipelines": [
    {
      id: "rp-q1",
      question: "What is hybrid search in RAG?",
      options: [
        "Searching in two databases simultaneously",
        "Combining keyword-based (BM25) and semantic (vector) search for better retrieval",
        "Using two different LLMs",
        "Searching in both English and another language",
      ],
      correctIndex: 1,
      explanation:
        "Hybrid search combines traditional keyword matching (like BM25) with semantic vector search, capturing both exact term matches and conceptual similarity.",
    },
    {
      id: "rp-q2",
      question: "What does a re-ranker do in a RAG pipeline?",
      options: [
        "Generates the final response",
        "Re-orders initial search results using a more powerful model for better relevance",
        "Splits documents into chunks",
        "Creates embeddings",
      ],
      correctIndex: 1,
      explanation:
        "A re-ranker takes the initial set of retrieved documents and re-orders them using a more computationally expensive but accurate model, improving the quality of context provided to the LLM.",
    },
    {
      id: "rp-q3",
      question: "Why is context window management important in RAG?",
      options: [
        "To make the UI look better",
        "To ensure retrieved context fits within the LLM's token limit while maximizing relevance",
        "To speed up embedding generation",
        "To reduce database storage costs",
      ],
      correctIndex: 1,
      explanation:
        "LLMs have fixed context windows. Managing which and how much retrieved content to include ensures you stay within token limits while providing the most relevant context for generation.",
    },
    {
      id: "rp-q4",
      question: "What metric measures whether the generated answer is supported by the retrieved context?",
      options: ["Precision", "Recall", "Faithfulness", "F1 Score"],
      correctIndex: 2,
      explanation:
        "Faithfulness measures whether the generated response is actually supported by and consistent with the retrieved context, rather than being hallucinated.",
    },
    {
      id: "rp-q5",
      question: "In a RAG ingestion pipeline, what is the typical order of operations?",
      options: [
        "Embed -> Chunk -> Store -> Load",
        "Load -> Chunk -> Embed -> Store",
        "Store -> Load -> Embed -> Chunk",
        "Chunk -> Load -> Store -> Embed",
      ],
      correctIndex: 1,
      explanation:
        "The typical ingestion order is: Load documents from sources, Chunk them into smaller pieces, Embed each chunk into vectors, and Store the vectors in a vector database.",
    },
  ],
};
