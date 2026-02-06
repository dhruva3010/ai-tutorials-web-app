export const content = `
# Transformers

The Transformer architecture, introduced in the 2017 paper "Attention Is All You Need," has become the foundation of virtually every state-of-the-art language model. GPT, BERT, Claude, LLaMA, and T5 are all Transformers at their core. In this lesson, we will demystify how Transformers work -- from the attention mechanism to the full architecture and its variants.

## The Problem Transformers Solved

Before Transformers, sequence modeling relied on **Recurrent Neural Networks (RNNs)** and their variants (LSTMs, GRUs). These models process tokens one at a time, sequentially, which created two major problems:

- **Slow training:** Sequential processing cannot be parallelized across GPUs
- **Long-range dependencies:** Information from early tokens fades as the sequence grows (the vanishing gradient problem)

Transformers solved both problems by replacing recurrence with **attention** -- a mechanism that lets every token directly attend to every other token, regardless of distance, and processes the entire sequence in parallel.

## The Attention Mechanism

Attention answers a simple question: **"When processing this token, how much should I focus on each other token?"**

Consider the sentence: "The animal didn't cross the street because **it** was too tired."

What does "it" refer to? A human reader understands "it" means "the animal." Attention allows the model to learn this by assigning a high attention weight from "it" to "animal" and a low weight to "street."

### Queries, Keys, and Values

Attention operates through three learned projections of each token's embedding:

- **Query (Q):** "What am I looking for?" -- represents the current token's search
- **Key (K):** "What do I contain?" -- represents what each token offers
- **Value (V):** "What information do I provide?" -- the actual content to retrieve

The attention score between two tokens is the dot product of the Query of one with the Key of the other. High scores mean high relevance.

### Scaled Dot-Product Attention

The full formula:

**Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V**

Step by step:

1. **Q * K^T:** Compute similarity scores between all pairs of tokens
2. **/ sqrt(d_k):** Scale down to prevent extremely large values (d_k = dimension of keys)
3. **softmax:** Convert scores to probabilities (they sum to 1)
4. **Multiply by V:** Weight the value vectors by the attention probabilities

\`\`\`playground-python title="Self-Attention from Scratch"
import math

# Simplified self-attention for a 4-token sequence
# Each token has a 3-dimensional embedding
tokens = ["The", "cat", "sat", "down"]
embeddings = [
    [1.0, 0.5, 0.2],   # The
    [0.8, 0.9, 0.1],   # cat
    [0.3, 0.2, 0.8],   # sat
    [0.1, 0.4, 0.7],   # down
]

# In practice, Q, K, V are learned projections
# Here we use the embeddings directly for simplicity
Q = embeddings  # queries
K = embeddings  # keys
V = embeddings  # values

d_k = len(embeddings[0])  # dimension of keys

def dot_product(a, b):
    return sum(x * y for x, y in zip(a, b))

def softmax(values):
    max_val = max(values)
    exp_vals = [math.exp(v - max_val) for v in values]
    total = sum(exp_vals)
    return [v / total for v in exp_vals]

print("Self-Attention Computation:")
print("=" * 50)

# Compute attention for each token
for i, token in enumerate(tokens):
    # Step 1: Compute attention scores (Q_i dot K_j for all j)
    scores = [dot_product(Q[i], K[j]) / math.sqrt(d_k) for j in range(len(tokens))]

    # Step 2: Apply softmax to get attention weights
    weights = softmax(scores)

    # Step 3: Weighted sum of value vectors
    output = [0.0] * d_k
    for j in range(len(tokens)):
        for d in range(d_k):
            output[d] += weights[j] * V[j][d]

    print(f"\\nToken: '{token}'")
    print(f"  Attention weights: {' '.join(f'{tokens[j]}={w:.3f}' for j, w in enumerate(weights))}")
    print(f"  Output vector: [{', '.join(f'{v:.3f}' for v in output)}]")

# Show the full attention matrix
print("\\n\\nFull Attention Matrix:")
print(f"{'':>6}", end="")
for t in tokens:
    print(f"{t:>8}", end="")
print()
for i, ti in enumerate(tokens):
    scores = [dot_product(Q[i], K[j]) / math.sqrt(d_k) for j in range(len(tokens))]
    weights = softmax(scores)
    print(f"{ti:>6}", end="")
    for w in weights:
        print(f"{w:>8.3f}", end="")
    print()
\`\`\`

## Multi-Head Attention

A single attention operation captures one type of relationship. **Multi-head attention** runs multiple attention operations in parallel, each with different learned projections, allowing the model to capture different types of relationships simultaneously:

- **Head 1** might focus on syntactic relationships (subject-verb)
- **Head 2** might capture coreference (pronoun-noun)
- **Head 3** might track positional patterns

Each head operates on a smaller dimension (d_model / num_heads), and their outputs are concatenated and linearly projected:

**MultiHead(Q, K, V) = Concat(head_1, ..., head_h) * W_o**

GPT-3, for example, uses 96 attention heads across 96 layers with a model dimension of 12,288.

## The Transformer Block

A single Transformer block consists of:

1. **Multi-head self-attention** -- tokens attend to each other
2. **Add & Normalize** -- residual connection + layer normalization
3. **Feed-forward network (FFN)** -- two linear layers with an activation (usually GELU or ReLU)
4. **Add & Normalize** -- another residual connection + layer normalization

The **residual connections** (adding the input back to the output) are critical -- they allow gradients to flow directly through the network, enabling training of very deep models. The **layer normalization** stabilizes training by normalizing activations.

A full Transformer model stacks many of these blocks. GPT-3 has 96 blocks; smaller models might have 6-12.

## Encoder-Decoder Architecture

The original Transformer in "Attention Is All You Need" has two halves:

### Encoder
- Processes the **input** sequence (e.g., a sentence in French)
- Uses **bidirectional** self-attention -- each token can attend to all other tokens
- Builds a rich contextual representation of the input

### Decoder
- Generates the **output** sequence (e.g., the English translation), one token at a time
- Uses **masked (causal) self-attention** -- each token can only attend to previous tokens (no peeking at the future)
- Also uses **cross-attention** to attend to the encoder's output

This encoder-decoder structure is natural for sequence-to-sequence tasks like translation and summarization.

## Architecture Variants

Different tasks have led to different Transformer variants:

| Architecture | Example Models | Attention Type | Best For |
|---|---|---|---|
| **Encoder-Decoder** | T5, BART, original Transformer | Bidirectional (encoder) + Causal (decoder) | Translation, summarization |
| **Encoder-Only** | BERT, RoBERTa, DeBERTa | Bidirectional | Classification, NER, understanding tasks |
| **Decoder-Only** | GPT, Claude, LLaMA, PaLM | Causal (left-to-right) | Text generation, chat, code |

### GPT (Decoder-Only)
GPT models use only the decoder stack with **causal masking**. They are trained to predict the next token given all previous tokens. This simple objective, scaled to enormous datasets and model sizes, produces remarkably capable language models.

### BERT (Encoder-Only)
BERT uses only the encoder stack with **bidirectional attention**. It is trained with a masked language modeling objective -- predicting randomly hidden tokens using both left and right context. This makes BERT excellent at understanding tasks but unsuitable for open-ended text generation.

\`\`\`playground-python title="Causal (GPT-style) vs Bidirectional (BERT-style) Attention"
import math

tokens = ["I", "love", "deep", "learning"]

embeddings = [
    [0.9, 0.1, 0.3],
    [0.2, 0.8, 0.5],
    [0.5, 0.3, 0.9],
    [0.4, 0.7, 0.6],
]

def dot_product(a, b):
    return sum(x * y for x, y in zip(a, b))

def softmax(values):
    max_val = max(values)
    exp_vals = [math.exp(v - max_val) for v in values]
    total = sum(exp_vals)
    return [v / total for v in exp_vals]

d_k = len(embeddings[0])

def compute_attention(mask_type):
    """Compute attention with different masking strategies."""
    n = len(tokens)
    attention_matrix = []

    for i in range(n):
        scores = []
        for j in range(n):
            score = dot_product(embeddings[i], embeddings[j]) / math.sqrt(d_k)

            if mask_type == "causal" and j > i:
                score = -float('inf')  # mask future tokens

            scores.append(score)

        weights = softmax(scores)
        attention_matrix.append(weights)

    return attention_matrix

# GPT-style: Causal (each token sees only previous tokens + itself)
print("GPT-style CAUSAL Attention (decoder-only):")
print("Each token can only attend to itself and previous tokens")
print(f"{'':>10}", end="")
for t in tokens:
    print(f"{t:>10}", end="")
print()

causal = compute_attention("causal")
for i, row in enumerate(causal):
    print(f"{tokens[i]:>10}", end="")
    for j, w in enumerate(row):
        marker = f"{w:.3f}" if j <= i else "  ----"
        print(f"{marker:>10}", end="")
    print()

# BERT-style: Bidirectional (each token sees all tokens)
print("\\nBERT-style BIDIRECTIONAL Attention (encoder-only):")
print("Each token can attend to all tokens in the sequence")
print(f"{'':>10}", end="")
for t in tokens:
    print(f"{t:>10}", end="")
print()

bidirectional = compute_attention("bidirectional")
for i, row in enumerate(bidirectional):
    print(f"{tokens[i]:>10}", end="")
    for w in row:
        print(f"{w:.3f}":>10, end="")
    print()

# Key difference
print("\\nKey Insight:")
print("  Causal: 'deep' attends to ['I', 'love', 'deep'] only")
print("  Bidirectional: 'deep' attends to ALL tokens including 'learning'")
print("  This is why GPT generates text left-to-right,")
print("  while BERT understands context from both directions.")
\`\`\`

## Scaling Laws

A remarkable discovery about Transformers is that their performance follows predictable **scaling laws**. As you increase three factors -- model parameters, training data, and compute -- performance improves smoothly and predictably.

The key findings from scaling research:

- **Performance scales as a power law** with model size, dataset size, and compute budget
- **Larger models are more sample-efficient** -- they extract more learning from each data point
- **Compute-optimal training (Chinchilla scaling):** The optimal strategy is to scale model size and data proportionally. A 70B parameter model trained on 1.4T tokens outperforms a 280B model trained on 300B tokens

| Model | Parameters | Training Tokens | Year |
|---|---|---|---|
| GPT-2 | 1.5B | ~40B | 2019 |
| GPT-3 | 175B | 300B | 2020 |
| Chinchilla | 70B | 1.4T | 2022 |
| LLaMA 2 | 70B | 2T | 2023 |
| GPT-4 | ~1.8T (est.) | ~13T (est.) | 2023 |

## Key Takeaways

- **Attention** lets every token directly relate to every other token, solving the long-range dependency problem.
- **Self-attention** uses Query, Key, and Value projections to compute relevance-weighted representations.
- **Multi-head attention** captures multiple types of relationships in parallel.
- **Encoder-decoder**, **encoder-only** (BERT), and **decoder-only** (GPT) are the three main architectural variants.
- **Causal masking** in decoder-only models prevents tokens from attending to future positions, enabling autoregressive text generation.
- **Scaling laws** show that Transformer performance improves predictably with more parameters, data, and compute.

Transformers are the foundation upon which the entire modern AI landscape is built. Understanding them is essential for working with large language models, fine-tuning, prompt engineering, and building AI-powered applications.
`;
