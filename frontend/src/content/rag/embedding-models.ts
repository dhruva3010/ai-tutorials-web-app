export const content = `
# Embedding Models: Converting Text into Vectors

Embedding models are the translation layer between human language and the mathematical space where similarity search operates. They take a piece of text — a sentence, a paragraph, a document chunk — and produce a dense vector of floating-point numbers that captures its semantic meaning. Two texts about the same topic will produce vectors that are close together, regardless of the specific words used. Choosing the right embedding model is one of the most consequential decisions in building a RAG system, because it directly determines whether your retrieval step finds the right documents.

## What Embedding Models Do

An embedding model is a neural network trained on massive amounts of text to learn semantic relationships. Unlike LLMs that generate text, embedding models produce a fixed-size numerical representation. The training objective is contrastive: the model learns to place similar texts close together and dissimilar texts far apart in the embedding space.

When you embed the query "How do I reset my password?" and the document chunk "To change your password, navigate to Settings and click Security," the resulting vectors will have a high cosine similarity — even though the two texts share very few words. This is the magic that makes semantic search work where keyword search fails.

## Popular Embedding Models

### OpenAI Embeddings
OpenAI offers the \`text-embedding-3-small\` and \`text-embedding-3-large\` models. The small model produces 1536-dimensional vectors and is cost-effective for most applications. The large model produces up to 3072 dimensions with higher accuracy. Both support a \`dimensions\` parameter to reduce output size with minimal quality loss — a feature called Matryoshka Representation Learning (MRL).

### Cohere Embed
Cohere's \`embed-v4\` model supports multiple input types (search queries, documents, classification) and produces 1024-dimensional vectors. It excels at multilingual tasks, supporting 100+ languages. Cohere also offers built-in compression to reduce storage costs.

### Sentence-Transformers
An open-source library built on Hugging Face Transformers. Models like \`all-MiniLM-L6-v2\` (384 dimensions) and \`all-mpnet-base-v2\` (768 dimensions) can run locally without any API calls. These models are free, private, and fast — ideal for applications where data cannot leave your infrastructure.

### Nomic Embed
Nomic's \`nomic-embed-text-v1.5\` is an open-source model with a long context window of 8192 tokens. It supports variable-length embeddings (64 to 768 dimensions) through Matryoshka training. Competitive with proprietary models while being fully open and locally runnable.

### Voyage AI
Voyage offers domain-specific embedding models: \`voyage-code-3\` for code search, \`voyage-law-2\` for legal text, and \`voyage-finance-2\` for financial documents. If your RAG application is domain-specific, a specialized model can significantly outperform general-purpose alternatives.

\`\`\`playground-python title="Comparing Embedding Models"
from sentence_transformers import SentenceTransformer
import numpy as np

# Load a local embedding model (no API key needed)
model = SentenceTransformer("all-MiniLM-L6-v2")

# Documents to embed
documents = [
    "Python is a high-level programming language known for its readability.",
    "JavaScript is the language of the web, running in every browser.",
    "Photosynthesis converts sunlight into chemical energy in plants.",
    "Machine learning models learn patterns from training data.",
]

query = "What programming languages are popular?"

# Generate embeddings
query_embedding = model.encode(query)
doc_embeddings = model.encode(documents)

print(f"Query embedding shape: {query_embedding.shape}")
print(f"Document embedding shape: {doc_embeddings.shape}\\n")

# Calculate similarities
similarities = np.dot(doc_embeddings, query_embedding) / (
    np.linalg.norm(doc_embeddings, axis=1) * np.linalg.norm(query_embedding)
)

# Rank by similarity
ranked = sorted(zip(documents, similarities), key=lambda x: x[1], reverse=True)

print("Results ranked by similarity:")
for doc, score in ranked:
    print(f"  [{score:.4f}] {doc}")
\`\`\`

## Choosing Dimensions

Embedding dimensions represent a trade-off between **quality** and **efficiency**:

- **Higher dimensions** (1536, 3072) capture more nuance and produce more accurate similarity scores, but require more storage, more memory, and slower search.
- **Lower dimensions** (256, 384) are faster and cheaper to store, but may lose fine-grained distinctions between similar texts.

Modern models with Matryoshka training let you choose your dimension at inference time. You can generate a 3072-dimensional embedding and truncate it to 256 dimensions with surprisingly small quality loss. This is powerful for building systems where you start with a lower-cost configuration and scale up if needed.

**Practical guidance:**
- For most RAG applications, 768 to 1536 dimensions provide excellent quality
- For large-scale systems (millions of documents), consider 256 to 512 dimensions to reduce costs
- Always benchmark on your specific data before committing to a dimension

## Benchmarks: MTEB

The **Massive Text Embedding Benchmark (MTEB)** is the standard leaderboard for evaluating embedding models. It tests models across multiple tasks:

- **Retrieval** — finding relevant documents for a query (most important for RAG)
- **Classification** — using embeddings for text classification
- **Clustering** — grouping similar texts
- **Semantic Textual Similarity (STS)** — measuring how well embeddings capture meaning
- **Pair Classification** — determining if two texts are semantically equivalent

When choosing a model for RAG, focus on the **retrieval** scores. A model that ranks highly overall but poorly on retrieval will underperform in your pipeline. The MTEB leaderboard is hosted on Hugging Face and is regularly updated as new models are released.

## Local vs API Embedding Models

This choice has significant implications for cost, privacy, latency, and quality.

### API-Based Models (OpenAI, Cohere, Voyage)
**Pros:** State-of-the-art quality, no GPU infrastructure needed, simple integration.
**Cons:** Per-token costs add up at scale, data leaves your network, rate limits, vendor dependency, added latency from network calls.

### Local Models (sentence-transformers, nomic-embed)
**Pros:** Zero marginal cost after hardware investment, complete data privacy, no rate limits, lower latency for batch processing.
**Cons:** Requires GPU for production-speed inference, slightly lower quality than top proprietary models, you manage model updates and infrastructure.

\`\`\`playground-python title="Local vs API Embedding — Cost Estimation"
# Cost comparison for embedding a document corpus

# Corpus statistics
num_documents = 50_000
avg_tokens_per_doc = 300
total_tokens = num_documents * avg_tokens_per_doc

print(f"Corpus: {num_documents:,} documents")
print(f"Average tokens per document: {avg_tokens_per_doc}")
print(f"Total tokens: {total_tokens:,}")
print()

# API costs (approximate)
openai_cost_per_million = 0.02   # text-embedding-3-small
cohere_cost_per_million = 0.10   # embed-v4

openai_total = (total_tokens / 1_000_000) * openai_cost_per_million
cohere_total = (total_tokens / 1_000_000) * cohere_cost_per_million

print("=== API Embedding Costs ===")
print(f"OpenAI text-embedding-3-small: \${openai_total:.4f}")
print(f"Cohere embed-v4:              \${cohere_total:.4f}")
print()

# Local costs (approximate)
gpu_cost_per_hour = 0.80  # Cloud GPU instance
docs_per_second = 100     # Typical throughput with batching
time_hours = num_documents / docs_per_second / 3600

local_total = time_hours * gpu_cost_per_hour

print("=== Local Embedding Costs ===")
print(f"Processing time: {time_hours:.2f} hours")
print(f"GPU cost (cloud): \${local_total:.4f}")
print(f"GPU cost (own hardware): \$0.00 (marginal)")
print()

print("=== Recommendation ===")
if total_tokens < 10_000_000:
    print("At this scale, API models are cost-effective and simpler.")
else:
    print("At this scale, local models offer significant cost savings.")
\`\`\`

## Best Practices

- **Use the same model for queries and documents.** Mixing embedding models produces vectors in different spaces, making similarity scores meaningless.
- **Normalize your vectors.** Most vector databases expect unit-length vectors for cosine similarity. Many models produce normalized output, but verify this.
- **Batch your embeddings.** Whether using an API or a local model, always embed in batches rather than one at a time. This dramatically improves throughput.
- **Version your embeddings.** When you switch embedding models, you must re-embed your entire corpus. Track which model version produced each vector.
- **Test on your domain.** MTEB scores reflect average performance across general benchmarks. A model that scores lower overall might outperform on your specific domain. Always evaluate with representative queries from your use case.

The embedding model is the lens through which your RAG system sees text. A poor lens produces blurry retrieval results that no amount of prompt engineering can fix. Invest time in selecting and evaluating the right model for your data, and you will build a solid foundation for the retrieval pipeline we cover in the next lesson.
`;
