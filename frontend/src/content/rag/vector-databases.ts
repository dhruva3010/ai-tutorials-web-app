export const content = `
# Vector Databases: Storing and Searching Embeddings

At the heart of every RAG system lies a **vector database** — a specialized storage engine designed to index, store, and search high-dimensional vectors at scale. Traditional databases excel at exact matches and range queries, but they cannot answer questions like "find the documents most similar in meaning to this query." Vector databases make this possible by turning semantic similarity into a mathematical operation.

## What Are Vectors?

In the context of AI, a **vector** (or **embedding**) is a list of floating-point numbers that represents the meaning of a piece of text. An embedding model converts text like "The cat sat on the mat" into something like \`[0.021, -0.037, 0.118, ...]\` — typically a list of 384 to 3072 numbers, depending on the model.

The crucial property is that **texts with similar meanings produce vectors that are close together** in this high-dimensional space. "The cat sat on the mat" and "A feline rested on the rug" will have vectors pointing in nearly the same direction, even though they share almost no words.

## Similarity Search

Once you have vectors, you need a way to measure how "close" two vectors are. Three distance metrics dominate:

**Cosine Similarity** — Measures the angle between two vectors. A value of 1.0 means identical direction (most similar), 0.0 means orthogonal (unrelated), and -1.0 means opposite. This is the most commonly used metric because it is insensitive to vector magnitude, focusing purely on direction.

**Dot Product** — Multiplies corresponding elements and sums the results. Similar to cosine similarity but also considers vector magnitude. Useful when the length of the vector carries meaningful information, such as document importance.

**Euclidean Distance** — Measures the straight-line distance between two points in space. Smaller values mean more similar. Less common in NLP tasks but standard in image and spatial search.

\`\`\`playground-python title="Computing Vector Similarity"
import numpy as np

# Two similar sentences would have similar embeddings
# (These are simplified 5-dimensional vectors for demonstration)
vec_a = np.array([0.8, 0.2, 0.5, 0.1, 0.9])   # "How do I reset my password?"
vec_b = np.array([0.75, 0.25, 0.48, 0.12, 0.88]) # "I need to change my password"
vec_c = np.array([0.1, 0.9, 0.2, 0.8, 0.05])    # "What are your business hours?"

# Cosine similarity
def cosine_sim(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

# Euclidean distance (smaller = more similar)
def euclidean_dist(a, b):
    return np.linalg.norm(a - b)

print("Cosine Similarity:")
print(f"  A vs B (similar): {cosine_sim(vec_a, vec_b):.4f}")
print(f"  A vs C (different): {cosine_sim(vec_a, vec_c):.4f}")

print("\\nEuclidean Distance:")
print(f"  A vs B (similar): {euclidean_dist(vec_a, vec_b):.4f}")
print(f"  A vs C (different): {euclidean_dist(vec_a, vec_c):.4f}")

print("\\nDot Product:")
print(f"  A vs B (similar): {np.dot(vec_a, vec_b):.4f}")
print(f"  A vs C (different): {np.dot(vec_a, vec_c):.4f}")
\`\`\`

## Popular Vector Databases

The vector database landscape has matured rapidly. Here are the leading options:

### Chroma
An open-source, lightweight vector database that runs in-memory or with persistent storage. Excellent for prototyping and small-to-medium workloads. It embeds natively into Python applications with minimal configuration.

### Pinecone
A fully managed cloud-native vector database. No infrastructure to manage — you get an API endpoint and start inserting vectors. Offers serverless and pod-based architectures, with strong performance at scale. Ideal for production workloads where operational simplicity matters.

### Weaviate
An open-source vector database with a rich feature set including built-in vectorization modules, GraphQL API, and hybrid search. Supports multi-modal data (text, images, etc.) and offers both self-hosted and managed cloud options.

### pgvector
A PostgreSQL extension that adds vector similarity search to your existing Postgres database. If your application already uses PostgreSQL, pgvector lets you store embeddings alongside your relational data without introducing a new database into your stack.

### Qdrant
A high-performance open-source vector database written in Rust. Known for its speed, advanced filtering capabilities, and production-ready features. Supports on-disk storage for large datasets that do not fit in memory.

## Indexing Algorithms

Searching through millions of vectors by comparing every single one to your query (brute-force search) is too slow for production. Vector databases use **Approximate Nearest Neighbor (ANN)** algorithms that trade a small amount of accuracy for dramatic speed improvements.

### HNSW (Hierarchical Navigable Small World)
The most popular indexing algorithm. It builds a multi-layered graph structure where each node is a vector. Search starts at the top layer (sparse, long-range connections) and navigates down to lower layers (dense, short-range connections). HNSW offers excellent recall (typically 95%+) with millisecond query times. It is the default algorithm in most vector databases.

### IVF (Inverted File Index)
Partitions the vector space into clusters using k-means. At query time, only the nearest clusters are searched instead of the entire dataset. Faster to build than HNSW but generally offers lower recall at the same speed. Often combined with product quantization (IVF-PQ) to compress vectors and reduce memory usage.

### Flat Index
Brute-force exact search. Guarantees perfect recall but does not scale. Useful for small datasets (under 10,000 vectors) or as a baseline for benchmarking.

## Metadata Filtering

Raw vector similarity is not always enough. In practice, you need to combine semantic search with traditional filters. For example: "Find documents similar to this query, but only from the engineering team, created in the last 30 days."

Most vector databases support **metadata filtering** — attaching key-value pairs to each vector and filtering on them during search. This is sometimes called "pre-filtering" (filter first, then search within results) or "post-filtering" (search first, then filter), with pre-filtering generally preferred for accuracy.

\`\`\`playground-python title="Vector Database with Metadata Filtering (Chroma)"
import chromadb

# Create an in-memory Chroma client
client = chromadb.Client()
collection = client.create_collection(
    name="support_docs",
    metadata={"hnsw:space": "cosine"}  # Use cosine similarity
)

# Add documents with metadata
collection.add(
    documents=[
        "To reset your password, go to Settings > Security > Change Password.",
        "Billing invoices are sent on the 1st of each month via email.",
        "Our API rate limit is 1000 requests per minute for Pro plans.",
        "Password requirements: minimum 8 characters, one uppercase, one number.",
        "To upgrade your plan, visit Settings > Billing > Change Plan.",
    ],
    metadatas=[
        {"category": "account", "audience": "all_users"},
        {"category": "billing", "audience": "all_users"},
        {"category": "api", "audience": "developers"},
        {"category": "account", "audience": "all_users"},
        {"category": "billing", "audience": "all_users"},
    ],
    ids=["doc1", "doc2", "doc3", "doc4", "doc5"]
)

# Query with metadata filter
results = collection.query(
    query_texts=["How do I change my password?"],
    n_results=3,
    where={"category": "account"}  # Only search account-related docs
)

print("Query: How do I change my password?")
print("Filter: category = 'account'\\n")
for i, doc in enumerate(results["documents"][0]):
    distance = results["distances"][0][i]
    print(f"  Result {i+1} (distance: {distance:.4f}):")
    print(f"    {doc}\\n")
\`\`\`

## Choosing the Right Vector Database

When selecting a vector database, consider these factors:

- **Scale** — How many vectors will you store? For under 100K, Chroma or pgvector work well. For millions or billions, consider Pinecone, Weaviate, or Qdrant.
- **Operational complexity** — Do you want to manage infrastructure? If not, choose a managed service like Pinecone.
- **Existing stack** — If you already use PostgreSQL, pgvector minimizes architectural complexity.
- **Feature requirements** — Do you need multi-tenancy, hybrid search, or built-in vectorization? Compare feature matrices carefully.
- **Latency requirements** — For real-time applications, benchmark your specific workload. HNSW-based databases generally offer the best query latency.

The vector database is the foundation of your RAG system. It determines how quickly and accurately you can retrieve relevant context. In the next lessons, we will explore how to prepare your documents for storage through chunking, and how to choose the right embedding model to convert text into those all-important vectors.
`;
