export const content = `
# What is Artificial Intelligence?

Artificial Intelligence (AI) is one of the most transformative technologies of our era. But what exactly is it? At its core, AI refers to computer systems designed to perform tasks that typically require human intelligence -- reasoning, learning, perception, decision-making, and language understanding. In this lesson, we will explore the foundations of AI, trace its fascinating history, and survey the landscape of modern approaches.

## Defining Artificial Intelligence

There is no single universally accepted definition of AI. Here are several perspectives:

| Perspective | Definition |
|---|---|
| **Thinking humanly** | Systems that model human cognitive processes |
| **Thinking rationally** | Systems that use logic and formal reasoning |
| **Acting humanly** | Systems that behave indistinguishably from humans (Turing Test) |
| **Acting rationally** | Systems that act to achieve the best expected outcome |

Most modern AI research focuses on **acting rationally** -- building agents that make optimal decisions given available information, regardless of whether the internal process resembles human thought.

## Narrow AI vs. General AI

An important distinction exists between the AI we have today and the AI of science fiction:

- **Narrow AI (ANI):** Systems designed for a specific task -- playing chess, recognizing faces, translating text. Every AI system deployed today is narrow AI. GPT, DALL-E, and AlphaGo are all narrow AI, despite their impressive capabilities.
- **Artificial General Intelligence (AGI):** A hypothetical system with human-level reasoning across all domains. AGI could learn any intellectual task a human can. This remains an open research goal.
- **Artificial Superintelligence (ASI):** A theoretical system surpassing human intelligence in every domain. This is purely speculative at present.

## A Brief History of AI

The history of AI is a story of ambitious ideas, breakthroughs, and setbacks:

| Era | Event |
|---|---|
| **1950** | Alan Turing publishes "Computing Machinery and Intelligence," proposing the Turing Test |
| **1956** | The Dartmouth Conference coins the term "Artificial Intelligence" |
| **1958** | Frank Rosenblatt invents the Perceptron, the first neural network model |
| **1969** | Minsky & Papert publish *Perceptrons*, highlighting limitations of single-layer networks |
| **1974-1980** | First **AI Winter** -- funding dries up due to unmet expectations |
| **1980s** | Expert systems boom, then second AI Winter follows in the late 1980s |
| **1997** | IBM's Deep Blue defeats world chess champion Garry Kasparov |
| **2012** | AlexNet wins ImageNet, sparking the **deep learning revolution** |
| **2017** | The Transformer architecture is introduced in "Attention Is All You Need" |
| **2022-present** | Large Language Models (ChatGPT, GPT-4, Claude) bring AI to mainstream use |

## Types of Machine Learning

Machine Learning (ML) is the dominant subfield of AI today. Rather than being explicitly programmed with rules, ML systems learn patterns from data. There are three primary paradigms:

### Supervised Learning
The model learns from labeled examples -- input-output pairs. Given enough examples, it generalizes to new, unseen inputs.

- **Use cases:** Image classification, spam detection, medical diagnosis, price prediction
- **Key algorithms:** Linear regression, decision trees, neural networks

### Unsupervised Learning
The model finds structure in unlabeled data without being told what to look for.

- **Use cases:** Customer segmentation, anomaly detection, topic modeling
- **Key algorithms:** K-means clustering, PCA, autoencoders

### Reinforcement Learning
An agent learns by interacting with an environment, receiving rewards or penalties for its actions.

- **Use cases:** Game playing, robotics, recommendation systems
- **Key algorithms:** Q-learning, policy gradients, PPO

Let's see supervised learning in action with a simple classification example:

\`\`\`playground-python title="Supervised Learning: Simple Classification"
# A minimal example of supervised learning
# We train a model to classify points as above or below a line

import random

# Training data: (x, y) -> label (1 if y > 2*x, else 0)
training_data = []
for _ in range(100):
    x = random.uniform(0, 10)
    y = random.uniform(0, 20)
    label = 1 if y > 2 * x else 0
    training_data.append((x, y, label))

# Simple perceptron with weights
w1, w2, bias = 0.0, 0.0, 0.0
learning_rate = 0.01

# Train for multiple passes over the data
for epoch in range(50):
    correct = 0
    for x, y, label in training_data:
        # Prediction: threshold at 0
        prediction = 1 if (w1 * x + w2 * y + bias) > 0 else 0
        error = label - prediction
        # Update weights
        w1 += learning_rate * error * x
        w2 += learning_rate * error * y
        bias += learning_rate * error
        if prediction == label:
            correct += 1
    if (epoch + 1) % 10 == 0:
        print(f"Epoch {epoch+1}: accuracy = {correct}/{len(training_data)}")

# Test on new data
test_cases = [(3, 8), (5, 5), (1, 10), (7, 3)]
print("\\nPredictions (y > 2x means label=1):")
for x, y in test_cases:
    pred = 1 if (w1 * x + w2 * y + bias) > 0 else 0
    actual = 1 if y > 2 * x else 0
    print(f"  ({x}, {y}) -> predicted: {pred}, actual: {actual}")
\`\`\`

## Current Applications of AI

AI is already embedded in everyday life in ways both visible and invisible:

- **Natural Language Processing:** Chatbots, translation, summarization, code generation
- **Computer Vision:** Facial recognition, self-driving cars, medical imaging
- **Recommendation Systems:** Netflix, Spotify, Amazon product suggestions
- **Game Playing:** AlphaGo, OpenAI Five, game NPCs
- **Scientific Discovery:** Protein folding (AlphaFold), drug discovery, climate modeling
- **Creative AI:** Image generation (DALL-E, Midjourney), music composition, writing assistance

Let's explore a simple unsupervised learning example -- clustering data points without labels:

\`\`\`playground-python title="Unsupervised Learning: K-Means Clustering"
# K-Means clustering: grouping data without labels
import random
import math

# Generate 2 clusters of random points
random.seed(42)
points = []
for _ in range(20):
    points.append((random.gauss(2, 0.8), random.gauss(2, 0.8)))   # cluster A
    points.append((random.gauss(8, 0.8), random.gauss(8, 0.8)))   # cluster B

# Initialize 2 centroids randomly
centroids = [(random.uniform(0, 10), random.uniform(0, 10)) for _ in range(2)]

def distance(p1, p2):
    return math.sqrt((p1[0]-p2[0])**2 + (p1[1]-p2[1])**2)

# Run K-Means for 10 iterations
for iteration in range(10):
    # Assign each point to the nearest centroid
    clusters = {0: [], 1: []}
    for p in points:
        dists = [distance(p, c) for c in centroids]
        cluster_id = 0 if dists[0] < dists[1] else 1
        clusters[cluster_id].append(p)

    # Update centroids to the mean of assigned points
    for cid in [0, 1]:
        if clusters[cid]:
            avg_x = sum(p[0] for p in clusters[cid]) / len(clusters[cid])
            avg_y = sum(p[1] for p in clusters[cid]) / len(clusters[cid])
            centroids[cid] = (avg_x, avg_y)

print("Final centroids:")
for i, c in enumerate(centroids):
    print(f"  Cluster {i}: ({c[0]:.2f}, {c[1]:.2f}) with {len(clusters[i])} points")

print("\\nSample assignments:")
for p in points[:6]:
    dists = [distance(p, c) for c in centroids]
    cid = 0 if dists[0] < dists[1] else 1
    print(f"  Point ({p[0]:.1f}, {p[1]:.1f}) -> Cluster {cid}")
\`\`\`

## Key Takeaways

- AI is the broad field of building intelligent systems; ML is a dominant subfield that learns from data.
- All current AI systems are **narrow** -- they excel at specific tasks, not general reasoning.
- AI's history includes cycles of hype and disillusionment, but the current deep learning era has produced sustained, practical breakthroughs.
- The three ML paradigms -- supervised, unsupervised, and reinforcement learning -- cover the vast majority of real-world applications.

In the next lesson, we will dive deeper into **neural networks**, the computational architecture behind modern AI's most impressive achievements.
`;
