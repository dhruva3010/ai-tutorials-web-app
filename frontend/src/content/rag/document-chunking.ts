export const content = `
# Document Chunking: Strategies for Splitting Documents

Before you can store documents in a vector database, you need to break them into smaller pieces. This process, called **chunking**, is one of the most impactful decisions in a RAG pipeline. Chunk too large and your retrieval loses precision — irrelevant content dilutes the useful information. Chunk too small and you lose context — the fragment becomes meaningless on its own. Getting this right is often the difference between a RAG system that works and one that frustrates users.

## Why Chunking Matters

Embedding models have **token limits** — most can process between 512 and 8192 tokens at a time. Even if your model supports longer inputs, shorter texts tend to produce more focused, precise embeddings. A 50-page PDF embedded as a single vector would produce a vague "average meaning" that matches many queries poorly.

Equally important, the LLM that generates the final answer has a **context window limit**. You cannot paste an entire database into the prompt. You need to retrieve only the most relevant chunks, and relevance depends heavily on how you split the original documents.

## Fixed-Size Chunking

The simplest approach: split text into chunks of a fixed number of characters or tokens, regardless of content boundaries.

**Pros:** Simple to implement, predictable chunk sizes, works with any text.
**Cons:** Splits mid-sentence or mid-paragraph, breaking semantic coherence. A chunk might start in the middle of an explanation and end in the middle of another.

Fixed-size chunking is a reasonable baseline, but you should almost always add overlap (discussed below) to mitigate the boundary problem.

## Recursive Text Splitting

The most popular chunking strategy in production RAG systems. Recursive splitting attempts to break text along natural boundaries in a hierarchy of separators: first by double newlines (paragraphs), then by single newlines, then by sentences, and finally by characters if necessary.

This approach preserves document structure. Paragraphs stay intact when possible. If a paragraph is too long, it splits at sentence boundaries. The result is chunks that are both size-constrained and semantically coherent.

\`\`\`playground-python title="Recursive Text Splitting with LangChain"
from langchain.text_splitter import RecursiveCharacterTextSplitter

document = """
# Introduction to Machine Learning

Machine learning is a subset of artificial intelligence that enables systems
to learn and improve from experience without being explicitly programmed.
It focuses on developing algorithms that can access data and use it to
learn for themselves.

## Types of Machine Learning

There are three main types of machine learning:

### Supervised Learning
In supervised learning, the algorithm learns from labeled training data.
Each training example consists of an input and a desired output. The
algorithm learns a mapping function from inputs to outputs. Common
applications include image classification, spam detection, and
price prediction.

### Unsupervised Learning
Unsupervised learning works with unlabeled data. The algorithm tries
to find hidden patterns or structures in the data without guidance.
Clustering and dimensionality reduction are common techniques used
in unsupervised learning.

### Reinforcement Learning
In reinforcement learning, an agent learns to make decisions by
interacting with an environment. The agent receives rewards or
penalties based on its actions and learns to maximize cumulative
reward over time.
"""

splitter = RecursiveCharacterTextSplitter(
    chunk_size=300,        # Maximum characters per chunk
    chunk_overlap=50,      # Overlap between consecutive chunks
    separators=["\\n\\n", "\\n", ". ", " ", ""],
    length_function=len,
)

chunks = splitter.split_text(document)

for i, chunk in enumerate(chunks):
    print(f"--- Chunk {i+1} ({len(chunk)} chars) ---")
    print(chunk.strip())
    print()
\`\`\`

## Semantic Chunking

Rather than splitting by characters or structure, semantic chunking uses **embeddings** to decide where to split. The idea is to group consecutive sentences that are semantically similar and create a new chunk when the topic shifts.

The algorithm works by:
1. Splitting text into sentences
2. Computing embeddings for each sentence
3. Measuring cosine similarity between consecutive sentences
4. Splitting where similarity drops below a threshold (indicating a topic change)

Semantic chunking produces the most contextually meaningful chunks but is significantly more expensive because it requires embedding every sentence during the chunking phase.

## Chunk Overlap

Overlap is a critical parameter that mitigates information loss at chunk boundaries. When you split a document, important information often spans the boundary between two chunks. By overlapping consecutive chunks — typically by 10-20% of the chunk size — you ensure that boundary content appears in at least one retrievable chunk.

For example, with a chunk size of 500 characters and an overlap of 100 characters:
- Chunk 1: characters 0-500
- Chunk 2: characters 400-900
- Chunk 3: characters 800-1300

The trade-off is storage: more overlap means more chunks and more vectors to store and search. For most applications, 10-15% overlap offers a good balance.

## Chunk Size Considerations

Choosing the right chunk size depends on several factors:

| Chunk Size | Pros | Cons |
|------------|------|------|
| **Small (100-200 tokens)** | Highly specific retrieval, precise matching | Lacks context, may need more chunks in prompt |
| **Medium (200-500 tokens)** | Good balance of precision and context | Most common choice for general RAG |
| **Large (500-1000 tokens)** | Rich context per chunk, fewer chunks needed | Less precise retrieval, may include irrelevant content |

**General guidelines:**
- For Q&A over documentation, **200-400 tokens** works well
- For summarization tasks, **500-1000 tokens** preserves more narrative context
- For code, chunk by logical units (functions, classes) rather than fixed sizes
- Always benchmark with your specific data and queries

## Handling Different Document Types

Not all documents should be chunked the same way:

**Markdown/HTML:** Use heading-based splitting. Each section under a heading becomes a natural chunk. Preserve the heading as metadata or prepend it to the chunk so the embedding captures the topic.

**Code:** Split by functions, classes, or logical blocks. Never split mid-function. Include the function signature and docstring even if the body exceeds the chunk size.

**Tables:** Keep table rows together. A single row split across chunks loses its meaning. Consider converting tables to natural language descriptions.

**PDFs:** Extract text first (using libraries like PyMuPDF or pdfplumber), handle headers/footers, and watch for multi-column layouts that produce garbled text when extracted linearly.

**Conversations/Chat logs:** Chunk by conversation turns or topic threads, preserving speaker attribution.

\`\`\`playground-python title="Markdown-Aware Chunking with Metadata"
from langchain.text_splitter import MarkdownHeaderTextSplitter

markdown_doc = """
# User Guide

## Authentication

### API Keys
To authenticate with our API, generate an API key from your dashboard
under Settings > API Keys. Include it in the Authorization header
of every request. API keys do not expire but can be revoked at any time.

### OAuth 2.0
For user-facing applications, we support OAuth 2.0 authorization code flow.
Register your application to receive a client ID and secret. Redirect
users to our authorization endpoint to obtain an access token.

## Rate Limits

All API endpoints are rate limited. Free tier accounts are limited to
100 requests per minute. Pro accounts get 1000 requests per minute.
Enterprise accounts have custom limits.

### Handling Rate Limit Errors
When you exceed the rate limit, the API returns a 429 status code.
The response includes a Retry-After header indicating how many
seconds to wait before retrying.
"""

# Split by markdown headers — each section becomes a chunk
headers_to_split_on = [
    ("#", "h1"),
    ("##", "h2"),
    ("###", "h3"),
]

splitter = MarkdownHeaderTextSplitter(headers_to_split_on=headers_to_split_on)
chunks = splitter.split_text(markdown_doc)

for i, chunk in enumerate(chunks):
    print(f"--- Chunk {i+1} ---")
    print(f"Metadata: {chunk.metadata}")
    print(f"Content: {chunk.page_content[:120]}...")
    print()
\`\`\`

## Practical Tips

- **Always include metadata** — Attach the source filename, page number, section heading, and creation date to every chunk. This enables filtering at query time and source attribution in responses.
- **Prepend context** — Add the document title or section heading to the beginning of each chunk so the embedding captures the broader topic, not just the fragment.
- **Deduplicate** — If your corpus has repeated content (e.g., boilerplate paragraphs across documents), deduplicate chunks to avoid retrieval noise.
- **Iterate and evaluate** — There is no universally optimal chunk size or strategy. Start with recursive splitting at 400 tokens with 50-token overlap, then evaluate retrieval quality on real queries and adjust.

Chunking is where information retrieval meets content structure. Getting it right requires understanding both your data and your users' queries. In the next lesson, we will explore the embedding models that convert your chunks into the vectors that power similarity search.
`;
