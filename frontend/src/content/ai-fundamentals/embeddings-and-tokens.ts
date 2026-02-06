export const content = `
# Embeddings & Tokens

Neural networks operate on numbers, not words. So how does a language model process text like "The cat sat on the mat"? The answer involves two critical steps: **tokenization** (breaking text into pieces) and **embeddings** (converting those pieces into meaningful numerical vectors). This lesson explains the journey from raw text to the rich numerical representations that power modern NLP.

## Why We Need Tokenization

Computers cannot directly understand words. We need a systematic way to convert text into discrete units that can be mapped to numbers. These units are called **tokens**.

The simplest approach would be to split on spaces, treating each word as a token. But this creates problems:

- Vocabulary explodes (millions of unique words across languages)
- Rare words and misspellings are unrepresented
- Morphological relationships are lost ("run", "running", "runner" are treated as completely unrelated)

Modern tokenizers solve these problems by operating at the **subword** level.

## Tokenization Methods

### Byte Pair Encoding (BPE)

BPE, used by GPT models, starts with individual characters and iteratively merges the most frequent pairs:

1. Start with character-level vocabulary: \`["t", "h", "e", " ", "c", "a", ...]\`
2. Find the most common pair (e.g., "t" + "h")
3. Merge it into a new token: \`"th"\`
4. Repeat until the desired vocabulary size is reached

The result: common words like "the" become single tokens, while rare words are split into meaningful subwords. "Tokenization" might become \`["Token", "ization"]\`.

### WordPiece

Used by BERT and related models, WordPiece is similar to BPE but uses a likelihood-based criterion to choose merges. Subword pieces that are not word-starts are prefixed with \`##\`:

- "embedding" -> \`["embed", "##ding"]\`
- "unbelievable" -> \`["un", "##believ", "##able"]\`

### Comparison

| Method | Used By | Vocabulary Size | Key Difference |
|---|---|---|---|
| **BPE** | GPT-2, GPT-3, GPT-4 | 50,000-100,000 | Frequency-based merging |
| **WordPiece** | BERT, DistilBERT | 30,000 | Likelihood-based merging |
| **SentencePiece** | T5, LLaMA | Configurable | Language-agnostic, works on raw text |
| **Tiktoken** | GPT-4, Claude | 100,000+ | Optimized BPE implementation |

\`\`\`playground-python title="Simple Tokenizer: Building BPE from Scratch"
# Simplified BPE tokenizer demonstration

def get_pair_counts(tokens_list):
    """Count frequency of adjacent token pairs."""
    pairs = {}
    for tokens in tokens_list:
        for i in range(len(tokens) - 1):
            pair = (tokens[i], tokens[i+1])
            pairs[pair] = pairs.get(pair, 0) + 1
    return pairs

def merge_pair(tokens_list, pair, merged):
    """Merge all occurrences of a pair into a single token."""
    new_tokens_list = []
    for tokens in tokens_list:
        new_tokens = []
        i = 0
        while i < len(tokens):
            if i < len(tokens) - 1 and tokens[i] == pair[0] and tokens[i+1] == pair[1]:
                new_tokens.append(merged)
                i += 2
            else:
                new_tokens.append(tokens[i])
                i += 1
        new_tokens_list.append(new_tokens)
    return new_tokens_list

# Training corpus
corpus = ["the cat sat", "the cat ate", "the bat sat"]
print("Corpus:", corpus)

# Start with character-level tokens
tokens_list = [list(word) for sentence in corpus for word in sentence.split()]
print("\\nInitial tokens:", tokens_list[:4], "...")

# Perform BPE merges
num_merges = 6
merges = []

for i in range(num_merges):
    pairs = get_pair_counts(tokens_list)
    if not pairs:
        break
    best_pair = max(pairs, key=pairs.get)
    merged = best_pair[0] + best_pair[1]
    merges.append((best_pair, merged))
    tokens_list = merge_pair(tokens_list, best_pair, merged)
    print(f"\\nMerge {i+1}: {best_pair} -> '{merged}' (count: {pairs[best_pair]})")
    print(f"  Tokens: {tokens_list[:6]}")

# Tokenize a new word using learned merges
print("\\nLearned merge rules:", [(f"'{a}'+'{b}' -> '{m}'") for (a,b), m in merges])
\`\`\`

## From Tokens to Numbers: Vocabulary

After tokenization, each unique token is assigned an integer ID. This mapping is called the **vocabulary**:

- "the" -> 1024
- "cat" -> 5837
- "##ing" -> 2348

Special tokens are reserved for control purposes:

| Token | Purpose |
|---|---|
| \`[PAD]\` | Padding shorter sequences to uniform length |
| \`[UNK]\` | Unknown tokens not in vocabulary |
| \`[CLS]\` | Start of sequence (classification token) |
| \`[SEP]\` | Separator between segments |
| \`[BOS]\` / \`[EOS]\` | Beginning / End of sequence |

## What Are Embeddings?

Token IDs are just arbitrary numbers -- the model does not know that "cat" (5837) and "kitten" (12043) are related. **Embeddings** solve this by mapping each token to a dense vector of real numbers (typically 256 to 4096 dimensions).

Key properties of good embeddings:

- **Similar meaning = nearby vectors:** "king" and "queen" should be close in embedding space
- **Relationships are encoded as directions:** king - man + woman = queen (approximately)
- **Learned during training:** The model discovers which dimensions capture meaning

## Word2Vec: A Foundational Approach

**Word2Vec** (2013) was a breakthrough in learning word embeddings. It uses two approaches:

- **CBOW (Continuous Bag of Words):** Predict a word from its surrounding context
- **Skip-gram:** Predict surrounding words from a target word

Word2Vec showed that arithmetic on word vectors captures semantic relationships:

- "Paris" - "France" + "Germany" = "Berlin"
- "Walked" - "Walk" + "Swim" = "Swam"

However, Word2Vec has a critical limitation: each word gets exactly **one** embedding regardless of context. The word "bank" has the same vector whether referring to a river bank or a financial bank.

## Contextual Embeddings

Modern language models produce **contextual embeddings** -- the vector for each token depends on the entire surrounding context:

- "I went to the **bank** to deposit money" -> financial meaning
- "I sat by the river **bank** and watched the water" -> geographical meaning

Models like BERT, GPT, and their successors generate different vectors for "bank" in these two sentences. This is achieved through the **attention mechanism** (covered in the next lesson), which allows each token's representation to incorporate information from all other tokens in the sequence.

\`\`\`playground-python title="Exploring Word Embeddings and Similarity"
import math
import random

random.seed(42)

# Simulated word embeddings (normally these are learned from data)
# Each word maps to a 5-dimensional vector
embeddings = {
    "king":    [0.9,  0.6,  0.1,  0.8,  0.3],
    "queen":   [0.85, 0.65, 0.9,  0.75, 0.35],
    "man":     [0.7,  0.5,  0.1,  0.6,  0.2],
    "woman":   [0.65, 0.55, 0.9,  0.55, 0.25],
    "prince":  [0.88, 0.58, 0.15, 0.7,  0.5],
    "cat":     [0.1,  0.9,  0.5,  0.1,  0.8],
    "dog":     [0.15, 0.85, 0.45, 0.15, 0.75],
    "car":     [0.3,  0.1,  0.5,  0.9,  0.1],
}

def cosine_similarity(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    mag_a = math.sqrt(sum(x**2 for x in a))
    mag_b = math.sqrt(sum(x**2 for x in b))
    return dot / (mag_a * mag_b)

def vec_add(a, b):
    return [x + y for x, y in zip(a, b)]

def vec_sub(a, b):
    return [x - y for x, y in zip(a, b)]

# Show similarities between word pairs
print("Cosine Similarities:")
pairs = [("king","queen"), ("king","man"), ("cat","dog"), ("cat","car"), ("man","woman")]
for w1, w2 in pairs:
    sim = cosine_similarity(embeddings[w1], embeddings[w2])
    print(f"  {w1:8s} <-> {w2:8s} = {sim:.4f}")

# Word analogy: king - man + woman = ?
print("\\nWord Analogy: king - man + woman = ?")
result = vec_add(vec_sub(embeddings["king"], embeddings["man"]), embeddings["woman"])

# Find closest word to the result vector
best_word = None
best_sim = -1
for word, vec in embeddings.items():
    if word in ("king", "man", "woman"):
        continue
    sim = cosine_similarity(result, vec)
    if sim > best_sim:
        best_sim = sim
        best_word = word
    print(f"  Similarity to '{word}': {sim:.4f}")

print(f"\\nAnswer: '{best_word}' (similarity: {best_sim:.4f})")
\`\`\`

## Positional Encoding

Embeddings alone do not capture **word order**. "The cat ate the fish" and "The fish ate the cat" would produce the same bag of embeddings. **Positional encoding** solves this by adding position-dependent information to each embedding.

The original Transformer uses sinusoidal positional encodings:

- Even dimensions: PE(pos, 2i) = sin(pos / 10000^(2i/d))
- Odd dimensions: PE(pos, 2i+1) = cos(pos / 10000^(2i/d))

Modern models often use **learned positional embeddings** (GPT) or **rotary positional embeddings (RoPE)** which encode relative positions and generalize better to longer sequences.

## The Full Pipeline

Putting it all together, here is how text becomes numbers in a modern language model:

1. **Raw text:** "The cat sat on the mat"
2. **Tokenization:** \`["The", " cat", " sat", " on", " the", " mat"]\`
3. **Token IDs:** \`[464, 3797, 3332, 319, 262, 2603]\`
4. **Token embeddings:** Each ID maps to a 768-dimensional vector (or higher)
5. **Positional encoding:** Position information is added to each embedding
6. **Contextual processing:** Attention layers refine each embedding based on context

## Key Takeaways

- **Tokenization** breaks text into subword units, balancing vocabulary size with coverage.
- **BPE** and **WordPiece** are the dominant subword tokenization algorithms.
- **Embeddings** map tokens to dense numerical vectors where proximity reflects meaning.
- **Contextual embeddings** adapt a token's vector to its surrounding context, unlike static Word2Vec.
- **Positional encoding** injects word order information that embeddings alone cannot capture.

With tokens and embeddings understood, we are ready to explore the architecture that revolutionized NLP -- the **Transformer**.
`;
