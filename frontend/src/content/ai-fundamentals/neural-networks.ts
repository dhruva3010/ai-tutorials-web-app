export const content = `
# Neural Networks

Neural networks are the computational backbone of modern AI. Inspired loosely by the human brain, they are composed of interconnected layers of simple processing units called **neurons**. In this lesson, we will build your understanding from a single neuron all the way to multi-layer networks capable of solving complex problems.

## Biological Inspiration

The human brain contains roughly 86 billion neurons, each connected to thousands of others through synapses. A biological neuron receives electrical signals through its dendrites, processes them in the cell body, and -- if the combined signal exceeds a threshold -- fires an output signal through its axon to downstream neurons.

Artificial neural networks borrow this basic idea:

| Biological | Artificial |
|---|---|
| Dendrites (inputs) | Input values (features) |
| Synapse strength | Weights |
| Cell body | Summation + activation function |
| Axon (output) | Output value |
| Threshold for firing | Activation function threshold |

The analogy is loose -- artificial neurons are vastly simpler than biological ones -- but the core principle of **weighted inputs combined with a threshold decision** is the same.

## The Perceptron

The **perceptron**, invented by Frank Rosenblatt in 1958, is the simplest neural network: a single artificial neuron.

It works in three steps:

1. **Multiply** each input by its weight
2. **Sum** all weighted inputs plus a bias term
3. **Apply** an activation function to produce the output

Mathematically: **output = activation(w1*x1 + w2*x2 + ... + wn*xn + bias)**

A single perceptron can solve **linearly separable** problems -- it can draw a straight line (or hyperplane) to separate two classes. It can learn AND and OR gates but famously cannot learn XOR, which is not linearly separable.

\`\`\`playground-python title="Building a Perceptron from Scratch"
# A perceptron that learns the AND gate
import random

# AND gate truth table
training_data = [
    ([0, 0], 0),
    ([0, 1], 0),
    ([1, 0], 0),
    ([1, 1], 1),
]

# Initialize random weights and bias
w = [random.uniform(-1, 1) for _ in range(2)]
bias = random.uniform(-1, 1)
learning_rate = 0.1

# Step activation function
def step(x):
    return 1 if x >= 0 else 0

# Train the perceptron
print("Training the perceptron on AND gate...")
for epoch in range(20):
    errors = 0
    for inputs, expected in training_data:
        # Forward pass
        weighted_sum = sum(i * w_i for i, w_i in zip(inputs, w)) + bias
        prediction = step(weighted_sum)

        # Calculate error and update weights
        error = expected - prediction
        if error != 0:
            errors += 1
            for j in range(len(w)):
                w[j] += learning_rate * error * inputs[j]
            bias += learning_rate * error

    if errors == 0:
        print(f"  Converged at epoch {epoch + 1}!")
        break

# Test the trained perceptron
print("\\nResults:")
for inputs, expected in training_data:
    weighted_sum = sum(i * w_i for i, w_i in zip(inputs, w)) + bias
    output = step(weighted_sum)
    print(f"  {inputs[0]} AND {inputs[1]} = {output} (expected {expected})")

print(f"\\nLearned weights: w1={w[0]:.3f}, w2={w[1]:.3f}, bias={bias:.3f}")
\`\`\`

## Multi-Layer Networks

To solve non-linear problems like XOR, we stack multiple layers of neurons into a **multi-layer perceptron (MLP)**. A typical architecture has:

- **Input layer:** Receives the raw features (no computation happens here)
- **Hidden layer(s):** Intermediate layers that learn internal representations
- **Output layer:** Produces the final prediction

Each neuron in one layer connects to every neuron in the next layer (a **fully connected** or **dense** layer). The hidden layers are what give the network its power -- they learn to transform the data into representations where the problem becomes linearly separable.

### Why Depth Matters

A network with even one hidden layer is theoretically a **universal function approximator** -- it can approximate any continuous function given enough neurons. However, deeper networks (more layers) tend to learn **hierarchical features** more efficiently:

- **Layer 1:** Low-level patterns (edges, simple shapes)
- **Layer 2:** Combinations of patterns (textures, parts)
- **Layer 3:** High-level concepts (objects, faces)

## Activation Functions

Activation functions introduce **non-linearity** into the network. Without them, stacking layers would be equivalent to a single linear transformation, no matter how many layers you add.

| Function | Formula | Range | Pros | Cons |
|---|---|---|---|---|
| **Sigmoid** | 1 / (1 + e^-x) | (0, 1) | Smooth, probability-like output | Vanishing gradient problem |
| **Tanh** | (e^x - e^-x) / (e^x + e^-x) | (-1, 1) | Zero-centered | Still has vanishing gradients |
| **ReLU** | max(0, x) | [0, inf) | Fast, avoids vanishing gradients | "Dying ReLU" problem |
| **Leaky ReLU** | x if x > 0, else 0.01x | (-inf, inf) | Fixes dying ReLU | Slight added complexity |
| **Softmax** | e^xi / sum(e^xj) | (0, 1) | Outputs sum to 1 (probabilities) | Used only in output layer |

**ReLU** (Rectified Linear Unit) is the most widely used activation function in hidden layers due to its simplicity and effectiveness.

## Weights and Biases

**Weights** and **biases** are the learnable parameters of a neural network:

- **Weights** determine the strength of the connection between neurons. A large positive weight amplifies the input signal; a large negative weight suppresses it; a near-zero weight means the connection is unimportant.
- **Biases** act as an offset, allowing the activation function to shift left or right. They let neurons activate even when all inputs are zero.

Together, the number of weights and biases defines the **size** of a model. For example, a network with 100 input neurons connected to 50 hidden neurons has 100 * 50 = 5,000 weights plus 50 biases in that layer alone.

## Forward Propagation

**Forward propagation** is the process of passing data through the network from input to output:

1. Feed input values into the input layer
2. For each subsequent layer, compute: **z = W * x + b** (weighted sum), then **a = activation(z)**
3. The output of one layer becomes the input of the next
4. The final layer produces the network's prediction

Let's implement a complete multi-layer network to solve the XOR problem:

\`\`\`playground-python title="Multi-Layer Network: Solving XOR"
import math
import random

random.seed(42)

# XOR training data
X = [[0,0], [0,1], [1,0], [1,1]]
Y = [0, 1, 1, 0]

# Network: 2 inputs -> 2 hidden neurons -> 1 output
# Initialize weights randomly
w_hidden = [[random.uniform(-1,1) for _ in range(2)] for _ in range(2)]
b_hidden = [random.uniform(-1,1) for _ in range(2)]
w_output = [random.uniform(-1,1) for _ in range(2)]
b_output = random.uniform(-1,1)

def sigmoid(x):
    return 1 / (1 + math.exp(-max(-500, min(500, x))))

def sigmoid_deriv(x):
    return x * (1 - x)

learning_rate = 2.0

# Training loop
for epoch in range(5000):
    total_loss = 0
    for inputs, target in zip(X, Y):
        # --- Forward propagation ---
        # Hidden layer
        hidden = []
        for j in range(2):
            z = sum(inputs[i] * w_hidden[j][i] for i in range(2)) + b_hidden[j]
            hidden.append(sigmoid(z))

        # Output layer
        z_out = sum(hidden[j] * w_output[j] for j in range(2)) + b_output
        output = sigmoid(z_out)

        # --- Backpropagation ---
        output_error = target - output
        output_delta = output_error * sigmoid_deriv(output)
        total_loss += output_error ** 2

        # Hidden layer errors
        for j in range(2):
            hidden_error = output_delta * w_output[j]
            hidden_delta = hidden_error * sigmoid_deriv(hidden[j])
            # Update hidden weights
            for i in range(2):
                w_hidden[j][i] += learning_rate * hidden_delta * inputs[i]
            b_hidden[j] += learning_rate * hidden_delta

        # Update output weights
        for j in range(2):
            w_output[j] += learning_rate * output_delta * hidden[j]
        b_output += learning_rate * output_delta

    if (epoch + 1) % 1000 == 0:
        print(f"Epoch {epoch+1}, Loss: {total_loss:.6f}")

# Test the trained network
print("\\nXOR Results:")
for inputs, target in zip(X, Y):
    hidden = []
    for j in range(2):
        z = sum(inputs[i] * w_hidden[j][i] for i in range(2)) + b_hidden[j]
        hidden.append(sigmoid(z))
    z_out = sum(hidden[j] * w_output[j] for j in range(2)) + b_output
    output = sigmoid(z_out)
    print(f"  {inputs[0]} XOR {inputs[1]} = {output:.4f} (expected {target})")
\`\`\`

## How Many Parameters?

Modern neural networks can have millions or billions of parameters. Here is a sense of scale:

| Model | Parameters | Year |
|---|---|---|
| LeNet-5 (handwriting) | ~60K | 1998 |
| AlexNet (image recognition) | ~60M | 2012 |
| GPT-2 | 1.5B | 2019 |
| GPT-3 | 175B | 2020 |
| GPT-4 | ~1.8T (estimated) | 2023 |

The dramatic increase in parameter count, combined with more training data and compute, is a major driver behind the capabilities of modern AI systems.

## Key Takeaways

- A **perceptron** is a single neuron that computes a weighted sum of inputs and applies an activation function.
- **Multi-layer networks** stack neurons into layers, enabling the learning of complex, non-linear patterns.
- **Activation functions** like ReLU introduce non-linearity, which is essential for learning complex mappings.
- **Weights and biases** are the learnable parameters, adjusted during training to minimize prediction error.
- **Forward propagation** passes data through the network layer by layer to produce a prediction.

In the next lesson, we will learn how networks actually **train** -- adjusting their weights through loss functions, gradient descent, and backpropagation.
`;
