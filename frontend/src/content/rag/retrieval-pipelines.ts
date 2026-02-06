export const content = `
# Retrieval Pipelines: Building End-to-End RAG

Individual components — vector databases, chunking strategies, embedding models — are building blocks. A **retrieval pipeline** orchestrates them into a coherent system that takes a user's question and produces a grounded, accurate answer. This lesson covers how to design, build, and evaluate production-grade RAG pipelines, from document ingestion to response generation.

## The Ingestion Pipeline

Before users can ask questions, your documents must be processed and stored. The ingestion pipeline runs offline (or on a schedule) and consists of these steps:

1. **Load** — Read documents from their source (files, databases, APIs, web scrapes)
2. **Transform** — Clean the text, remove boilerplate, normalize formatting
3. **Chunk** — Split documents into appropriately-sized pieces (see the chunking lesson)
4. **Embed** — Convert each chunk into a vector using your embedding model
5. **Store** — Insert the vectors and metadata into your vector database

A well-designed ingestion pipeline is **idempotent** (re-running it does not create duplicates), **incremental** (it processes only new or updated documents), and **observable** (it logs statistics about chunks created, embeddings generated, and errors encountered).

## The Query Pipeline

When a user asks a question, the query pipeline executes in real time:

1. **Process the query** — Optionally rewrite or expand the query for better retrieval
2. **Embed the query** — Convert it to a vector using the same embedding model as ingestion
3. **Retrieve** — Search the vector database for the most similar chunks
4. **Re-rank** — Optionally re-score results with a more powerful model
5. **Augment the prompt** — Inject the top chunks into the LLM prompt as context
6. **Generate** — The LLM produces a response grounded in the retrieved context

\`\`\`playground-python title="End-to-End RAG Pipeline with LangChain"
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

# --- Ingestion Pipeline ---

# Source documents
raw_docs = [
    "The Transformer architecture was introduced in the paper 'Attention Is All You Need' "
    "by Vaswani et al. in 2017. It replaced recurrent networks with self-attention mechanisms, "
    "enabling much greater parallelization during training.",

    "BERT (Bidirectional Encoder Representations from Transformers) was released by Google in "
    "2018. It introduced masked language modeling and next sentence prediction as pre-training "
    "objectives. BERT achieved state-of-the-art results on 11 NLP benchmarks.",

    "GPT-3, released by OpenAI in 2020, demonstrated that scaling language models to 175 "
    "billion parameters enables few-shot learning. Users can prompt the model with examples "
    "and it generalizes to new tasks without fine-tuning.",

    "Retrieval-Augmented Generation (RAG) was proposed by Lewis et al. in 2020. It combines "
    "a pre-trained seq2seq model with a dense retriever to access external knowledge, reducing "
    "hallucinations and improving factual accuracy.",

    "Constitutional AI (CAI) is an approach developed by Anthropic to train AI systems that are "
    "helpful, harmless, and honest. It uses a set of principles to guide the model's behavior "
    "during training through self-critique and revision.",
]

# Chunk the documents
splitter = RecursiveCharacterTextSplitter(chunk_size=200, chunk_overlap=30)
chunks = []
for doc in raw_docs:
    chunks.extend(splitter.split_text(doc))

# Create embeddings and store in vector DB
embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
vectorstore = Chroma.from_texts(texts=chunks, embedding=embeddings)
retriever = vectorstore.as_retriever(search_kwargs={"k": 3})

# --- Query Pipeline ---
query = "What is RAG and why was it developed?"
retrieved_docs = retriever.invoke(query)

print(f"Query: {query}\\n")
print("Retrieved chunks:")
for i, doc in enumerate(retrieved_docs):
    print(f"  {i+1}. {doc.page_content[:100]}...")

# Build prompt with context
context = "\\n".join(doc.page_content for doc in retrieved_docs)
prompt = f"""Answer based on the context below. If unsure, say you don't know.

Context:
{context}

Question: {query}

Answer:"""

print(f"\\nFinal prompt length: {len(prompt)} characters")
print("(In production, this prompt would be sent to an LLM for generation)")
\`\`\`

## Hybrid Search: Keyword + Semantic

Pure vector search sometimes misses results that contain exact keywords the user expects. **Hybrid search** combines traditional keyword search (BM25) with semantic vector search, taking the best of both approaches.

- **Keyword search (BM25)** excels at exact matches: product IDs, error codes, proper nouns, and technical terms that must match precisely.
- **Semantic search** excels at conceptual matches: paraphrased questions, synonyms, and queries expressed differently from the source text.

Hybrid search typically uses **Reciprocal Rank Fusion (RRF)** to merge results from both methods. Each result receives a score based on its rank in each list, and the combined scores determine the final ranking. Many vector databases (Weaviate, Qdrant, pgvector with tsvector) support hybrid search natively.

## Re-Ranking

Initial retrieval is fast but imprecise. **Re-ranking** applies a more powerful (and slower) model to the top-N retrieved results to improve the final ordering. The retriever acts as a broad filter, and the re-ranker acts as a precision sorter.

Popular re-rankers include Cohere Rerank, the open-source \`cross-encoder\` models from sentence-transformers, and Jina Reranker. A typical flow is:

1. Retrieve 20-50 candidates using vector search
2. Re-rank them with a cross-encoder model
3. Pass the top 3-5 to the LLM

Re-ranking often provides the single biggest improvement in retrieval quality. Cross-encoder models consider the query and document together (rather than independently, as bi-encoders do), enabling much finer-grained relevance judgments.

## Context Window Management

Even with good retrieval, you must carefully manage what goes into the LLM's prompt:

- **Token budgeting** — Reserve tokens for the system prompt, user query, and expected response length. Fill the remaining space with retrieved context, prioritized by relevance score.
- **Deduplication** — Retrieved chunks may overlap (especially with chunk overlap). Deduplicate before inserting into the prompt to avoid wasting tokens on repeated content.
- **Ordering** — Research shows LLMs pay more attention to information at the beginning and end of the context ("lost in the middle" effect). Place the most relevant chunks first or use a structure that highlights key passages.
- **Compression** — For long contexts, consider summarizing retrieved chunks before including them, or using models with very long context windows.

## Evaluation Metrics

You cannot improve what you do not measure. RAG evaluation spans two dimensions: **retrieval quality** (did we find the right documents?) and **generation quality** (did the LLM use them correctly?).

### Retrieval Metrics
- **Recall@K** — What fraction of relevant documents appear in the top K results? High recall means you are not missing important information.
- **Precision@K** — What fraction of the top K results are actually relevant? High precision means you are not flooding the context with noise.
- **MRR (Mean Reciprocal Rank)** — How high does the first relevant result appear? Important when users see ranked lists.

### Generation Metrics
- **Faithfulness** — Does the answer only contain information supported by the retrieved context? Low faithfulness indicates hallucination.
- **Relevance** — Does the answer actually address the user's question?
- **Completeness** — Does the answer cover all aspects of the question that are present in the context?

Frameworks like **RAGAS** and **DeepEval** automate these evaluations using LLM-as-judge techniques, where a separate LLM scores the output against the retrieved context and ground truth.

\`\`\`playground-python title="Evaluating Retrieval Quality"
# Simulating retrieval evaluation metrics

def evaluate_retrieval(retrieved_ids, relevant_ids, k):
    """Calculate retrieval metrics."""
    retrieved_at_k = retrieved_ids[:k]

    # Recall@K: fraction of relevant docs found in top K
    relevant_found = len(set(retrieved_at_k) & set(relevant_ids))
    recall = relevant_found / len(relevant_ids) if relevant_ids else 0

    # Precision@K: fraction of top K that are relevant
    precision = relevant_found / k if k > 0 else 0

    # MRR: reciprocal rank of first relevant result
    mrr = 0
    for i, doc_id in enumerate(retrieved_ids):
        if doc_id in relevant_ids:
            mrr = 1.0 / (i + 1)
            break

    return {"recall": recall, "precision": precision, "mrr": mrr}

# Scenario: User asks "How does BERT handle pre-training?"
# Relevant documents are IDs: 3, 7, 12
relevant = [3, 7, 12]

# Our retriever returned these document IDs (ranked by similarity)
retrieved = [3, 15, 7, 22, 8, 12, 1, 9, 4, 10]

print("Relevant documents:", relevant)
print("Retrieved documents:", retrieved)
print()

for k in [3, 5, 10]:
    metrics = evaluate_retrieval(retrieved, relevant, k)
    print(f"--- Metrics @ K={k} ---")
    print(f"  Recall@{k}:    {metrics['recall']:.2f}  "
          f"({int(metrics['recall'] * len(relevant))}/{len(relevant)} relevant docs found)")
    print(f"  Precision@{k}: {metrics['precision']:.2f}  "
          f"({int(metrics['precision'] * k)}/{k} retrieved docs are relevant)")
    print(f"  MRR:          {metrics['mrr']:.2f}")
    print()

# Faithfulness check example
print("=== Generation Quality Check ===")
context = "BERT uses masked language modeling for pre-training."
answer = "BERT uses masked language modeling and next sentence prediction for pre-training."

print(f"Context: {context}")
print(f"Answer:  {answer}")
print(f"Issue:   Answer mentions 'next sentence prediction' which is")
print(f"         not in the retrieved context — potential hallucination.")
print(f"         (Though factually correct, faithfulness requires")
print(f"         the answer to be grounded in the provided context.)")
\`\`\`

## Putting It All Together

Building a production RAG pipeline is an iterative process. Start simple and add complexity only when evaluation metrics show a clear need:

1. **Start with a baseline** — Recursive chunking, a standard embedding model, basic vector search, and a simple prompt template. Measure retrieval and generation quality.
2. **Improve retrieval first** — Tune chunk size, add hybrid search, and implement re-ranking. Retrieval quality is the ceiling for generation quality.
3. **Optimize the prompt** — Experiment with context ordering, add instructions for handling uncertainty, and include few-shot examples if needed.
4. **Monitor in production** — Log queries, retrieved chunks, and user feedback. Use this data to identify failure modes and continuously improve the pipeline.

RAG is not a set-and-forget solution. The best systems are living pipelines that evolve with your data, your users, and your understanding of what works. With the foundations covered in this module — vector databases, chunking, embeddings, and retrieval pipelines — you have the knowledge to build, evaluate, and iterate on RAG systems that deliver real value.
`;
