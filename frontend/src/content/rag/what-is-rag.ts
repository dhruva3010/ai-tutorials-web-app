export const content = `
# What is Retrieval-Augmented Generation (RAG)?

Large Language Models are impressive, but they have a fundamental limitation: they can only work with what they learned during training. Ask an LLM about your company's internal documentation, last week's meeting notes, or the latest research paper, and it will either confess ignorance or, worse, confidently fabricate an answer. **Retrieval-Augmented Generation (RAG)** is the most widely adopted solution to this problem, and understanding it is essential for building production AI systems.

## The Hallucination Problem

LLMs generate text by predicting the most probable next token. They have no mechanism to verify whether their output is factually correct. This leads to **hallucinations** — plausible-sounding but fabricated information. The consequences range from mildly embarrassing to legally dangerous:

- A customer support bot citing a return policy that does not exist
- A legal assistant referencing case law that was never written
- A medical chatbot inventing drug interactions

Hallucinations are not bugs that will be fixed with a bigger model. They are an inherent property of how generative models work. RAG addresses this by grounding the model's responses in real, retrievable data.

## What RAG Solves

RAG gives an LLM access to **external knowledge at inference time** without retraining the model. Instead of hoping the model memorized the right answer, you retrieve relevant documents from a knowledge base and include them in the prompt. The model then generates a response based on the provided context rather than relying solely on its parametric memory.

Key benefits of RAG include:

- **Reduced hallucinations** — the model can cite and reference actual source material
- **Up-to-date information** — your knowledge base can be updated independently of the model
- **Domain specificity** — connect any LLM to your proprietary data without expensive fine-tuning
- **Transparency** — you can show users exactly which sources informed the answer
- **Cost efficiency** — far cheaper than fine-tuning a model every time your data changes

## The RAG Architecture: Retrieve, Augment, Generate

Every RAG system follows a three-stage pipeline:

**1. Retrieve** — Given a user query, search a knowledge base (typically a vector database) to find the most relevant documents or passages. This step converts the query into an embedding and performs similarity search.

**2. Augment** — Take the retrieved documents and inject them into the LLM's prompt as context. This is where prompt engineering meets information retrieval. A well-constructed prompt template tells the model to answer based on the provided context.

**3. Generate** — The LLM produces a response grounded in the retrieved context. Because the relevant information is right there in the prompt, the model is far less likely to hallucinate.

\`\`\`playground-python title="Simple RAG Pipeline"
from openai import OpenAI

client = OpenAI()

# Step 1: Retrieve — find relevant documents
def retrieve(query, knowledge_base):
    """Simulate retrieval by keyword matching.
    In production, use vector similarity search."""
    results = []
    for doc in knowledge_base:
        if any(word.lower() in doc.lower() for word in query.split()):
            results.append(doc)
    return results[:3]  # Return top 3 matches

# Our knowledge base
docs = [
    "The return policy allows returns within 30 days of purchase with a valid receipt.",
    "Shipping is free for orders over $50 within the continental US.",
    "Premium members receive 20% off all purchases and free expedited shipping.",
    "Gift cards cannot be returned or exchanged for cash.",
]

query = "What is the return policy?"
retrieved_docs = retrieve(query, docs)

# Step 2: Augment — build the prompt with context
context = "\\n".join(f"- {doc}" for doc in retrieved_docs)
prompt = f"""Answer the question based ONLY on the following context.
If the context does not contain the answer, say "I don't know."

Context:
{context}

Question: {query}"""

# Step 3: Generate — let the LLM respond
response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": prompt}]
)
print(response.choices[0].message.content)
\`\`\`

## RAG vs Fine-Tuning: When to Use Each

A common question is whether to use RAG or fine-tuning. They solve different problems:

| Aspect | RAG | Fine-Tuning |
|--------|-----|-------------|
| **Best for** | Factual Q&A over specific data | Teaching new behaviors or styles |
| **Data updates** | Instant — update the knowledge base | Requires retraining |
| **Cost** | Low — only embedding + retrieval | High — GPU hours for training |
| **Transparency** | High — sources are traceable | Low — knowledge is baked into weights |
| **Hallucination control** | Strong — grounded in retrieved docs | Moderate — can still hallucinate |

**Use RAG** when you need the model to answer questions about a specific corpus of documents that changes over time. **Use fine-tuning** when you need the model to adopt a particular tone, follow a complex format, or learn a specialized reasoning pattern. In many production systems, the best results come from combining both approaches.

## Real-World Use Cases

RAG is used across virtually every industry where AI interacts with proprietary or dynamic data:

- **Customer support** — chatbots that answer questions using product documentation and knowledge bases
- **Legal research** — searching case law and contracts to draft legal briefs
- **Healthcare** — querying medical literature to assist with clinical decision-making
- **Enterprise search** — employees asking questions across thousands of internal documents
- **Education** — tutoring systems that reference textbooks and course materials
- **Software engineering** — code assistants that reference internal APIs and documentation

\`\`\`playground-python title="RAG with Source Attribution"
# Demonstrating how RAG enables source attribution
knowledge_base = [
    {"id": 1, "source": "employee_handbook.pdf", "page": 12,
     "text": "Employees are entitled to 15 days of paid time off per year."},
    {"id": 2, "source": "employee_handbook.pdf", "page": 14,
     "text": "Unused PTO can be carried over up to a maximum of 5 days."},
    {"id": 3, "source": "benefits_guide.pdf", "page": 3,
     "text": "Health insurance coverage begins on the first day of employment."},
]

query = "How many vacation days do I get?"

# Simulate retrieval with relevance scores
results = [
    {"doc": knowledge_base[0], "score": 0.92},
    {"doc": knowledge_base[1], "score": 0.85},
]

# Build response with citations
print("Answer: You are entitled to 15 days of paid time off per year.")
print("Unused PTO can be carried over up to 5 days.\\n")
print("Sources:")
for r in results:
    doc = r["doc"]
    print(f"  [{doc['source']}, page {doc['page']}] (relevance: {r['score']:.0%})")
    print(f"    \\"{doc['text']}\\"")
\`\`\`

## Key Takeaways

RAG is not just a technique — it is the **standard architecture** for connecting LLMs to external knowledge. Before diving into vector databases, chunking strategies, and embedding models in the upcoming lessons, remember the core insight: instead of making the model smarter, make the prompt better by filling it with the right information at the right time. The rest of this module will teach you how to do exactly that at scale.
`;
