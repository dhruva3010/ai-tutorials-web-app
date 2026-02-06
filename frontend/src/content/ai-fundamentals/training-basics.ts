export const content = `
# Training Basics

A neural network's architecture is just a skeleton -- it becomes useful only after **training**. Training is the process of adjusting weights and biases so that the network's predictions match the desired outputs. In this lesson, we will explore how models learn: loss functions that measure errors, gradient descent that reduces them, and backpropagation that makes it all computationally feasible.

## The Training Loop

At a high level, every neural network training process follows the same loop:

1. **Forward pass:** Feed a batch of data through the network to get predictions
2. **Compute loss:** Compare predictions to the true labels using a loss function
3. **Backward pass:** Calculate how each weight contributed to the error (gradients)
4. **Update weights:** Adjust weights in the direction that reduces the loss
5. **Repeat** until the loss is acceptably low

This loop is the heartbeat of machine learning. Everything else is details -- but the details matter enormously.

## Loss Functions

A **loss function** (also called a cost function or objective function) quantifies how wrong the model's predictions are. The goal of training is to **minimize** this value.

### Mean Squared Error (MSE)

Used primarily for **regression** tasks (predicting continuous values):

**MSE = (1/n) * sum((predicted - actual)^2)**

MSE penalizes large errors heavily because of the squaring. A prediction that is off by 10 contributes 100 to the loss, while an error of 1 contributes only 1.

### Cross-Entropy Loss

Used for **classification** tasks (predicting categories):

- **Binary cross-entropy:** For two classes (spam/not spam)
- **Categorical cross-entropy:** For multiple classes (cat/dog/bird)

**Binary CE = -(1/n) * sum(y*log(p) + (1-y)*log(1-p))**

Cross-entropy loss heavily penalizes confident wrong predictions. If the model says "99% cat" but it is a dog, the loss is enormous.

| Loss Function | Task Type | Output | When to Use |
|---|---|---|---|
| **MSE** | Regression | Continuous value | Predicting prices, temperatures, scores |
| **MAE** | Regression | Continuous value | When outliers should not dominate |
| **Binary CE** | Classification | Probability (0-1) | Yes/no, spam/not-spam |
| **Categorical CE** | Classification | Probability distribution | Multi-class problems |

\`\`\`playground-python title="Loss Functions in Action"
import math

# Sample predictions vs actual values
# Scenario: predicting house prices (in $100k)
predictions = [3.0, 5.5, 2.8, 7.1, 4.2]
actuals     = [3.2, 5.0, 3.0, 7.5, 4.0]

# --- Mean Squared Error ---
mse = sum((p - a) ** 2 for p, a in zip(predictions, actuals)) / len(predictions)
print(f"MSE (regression): {mse:.4f}")

# --- Mean Absolute Error ---
mae = sum(abs(p - a) for p, a in zip(predictions, actuals)) / len(predictions)
print(f"MAE (regression): {mae:.4f}")

# --- Binary Cross-Entropy ---
# Scenario: spam classification (probability of being spam)
spam_probs = [0.9, 0.2, 0.8, 0.1, 0.7]  # model's predictions
spam_labels = [1, 0, 1, 0, 1]             # actual labels

def binary_cross_entropy(probs, labels):
    eps = 1e-15  # prevent log(0)
    total = 0
    for p, y in zip(probs, labels):
        p = max(eps, min(1 - eps, p))
        total += y * math.log(p) + (1 - y) * math.log(1 - p)
    return -total / len(probs)

bce = binary_cross_entropy(spam_probs, spam_labels)
print(f"\\nBinary Cross-Entropy (classification): {bce:.4f}")

# Show effect of confident wrong prediction
print("\\nEffect of confidence on loss:")
for prob in [0.9, 0.7, 0.5, 0.3, 0.1]:
    loss = -math.log(max(prob, 1e-15))
    print(f"  True label=1, predicted prob={prob} -> loss={loss:.4f}")
\`\`\`

## Gradient Descent

Now that we can measure error, how do we reduce it? **Gradient descent** is the optimization algorithm that adjusts weights to minimize the loss function.

The key idea: the **gradient** of the loss function tells us the direction of steepest increase. By moving in the **opposite** direction, we reduce the loss.

**weight_new = weight_old - learning_rate * gradient**

### The Learning Rate

The **learning rate** is a crucial hyperparameter that controls the step size:

- **Too large:** The model overshoots the minimum, bouncing around or diverging
- **Too small:** Training is painfully slow and may get stuck in local minima
- **Just right:** The model converges smoothly to a good solution

Typical learning rates range from 0.1 down to 0.00001, depending on the problem and optimizer.

### Variants of Gradient Descent

| Variant | Batch Size | Pros | Cons |
|---|---|---|---|
| **Batch GD** | Entire dataset | Stable convergence | Slow, memory-intensive |
| **Stochastic GD (SGD)** | 1 sample | Fast updates, can escape local minima | Noisy, unstable |
| **Mini-batch GD** | Small batch (32-256) | Best of both worlds | Requires batch size tuning |

Modern practice almost always uses **mini-batch gradient descent**, often enhanced with momentum-based optimizers like **Adam**, which adapts the learning rate per parameter.

## Backpropagation

**Backpropagation** is the algorithm that efficiently computes gradients for every weight in the network. It applies the **chain rule** of calculus layer by layer, from output back to input:

1. Compute the loss at the output layer
2. Calculate the gradient of the loss with respect to the output layer weights
3. Propagate gradients backward through each hidden layer using the chain rule
4. Each weight receives its share of responsibility for the error

Without backpropagation, training deep networks would be computationally intractable. It transforms what would be an exponential calculation into a linear one (proportional to the number of layers).

## Epochs and Batches

Training terminology can be confusing. Here is a clear breakdown:

- **Sample:** A single data point (one image, one sentence)
- **Batch:** A group of samples processed together (e.g., 32 images at once)
- **Iteration:** One forward + backward pass on one batch
- **Epoch:** One complete pass through the entire training dataset

If you have 10,000 samples and a batch size of 100, then one epoch consists of 100 iterations.

Training typically runs for many epochs -- from a few dozen to hundreds, depending on dataset size and complexity.

\`\`\`playground-python title="Gradient Descent: Finding the Minimum"
# Visualize gradient descent optimizing a simple function
# We'll minimize f(x) = (x - 3)^2 + 1 (minimum at x=3)

def f(x):
    return (x - 3) ** 2 + 1

def gradient(x):
    return 2 * (x - 3)  # derivative of f(x)

# Try different learning rates
learning_rates = [0.01, 0.1, 0.5]

for lr in learning_rates:
    x = 10.0  # start far from the minimum
    print(f"\\nLearning rate = {lr}:")
    print(f"  Start: x={x:.4f}, f(x)={f(x):.4f}")

    for step in range(20):
        grad = gradient(x)
        x = x - lr * grad

        if (step + 1) % 5 == 0:
            print(f"  Step {step+1:2d}: x={x:.4f}, f(x)={f(x):.4f}")

    print(f"  Final:  x={x:.4f}, f(x)={f(x):.4f} (optimal: x=3, f(x)=1)")

# Demonstrate effect of too-large learning rate
print("\\nLearning rate = 1.1 (too large -- diverges!):")
x = 10.0
for step in range(8):
    grad = gradient(x)
    x = x - 1.1 * grad
    print(f"  Step {step+1}: x={x:.4f}, f(x)={f(x):.4f}")
\`\`\`

## Overfitting and Underfitting

Two fundamental failure modes in training:

### Underfitting
The model is **too simple** to capture the patterns in the data. Signs include high training loss and high validation loss.

**Causes:**
- Model is too small (not enough parameters)
- Training stopped too early
- Features are insufficient

### Overfitting
The model **memorizes** the training data instead of learning general patterns. It performs well on training data but poorly on new data.

**Causes:**
- Model is too large relative to the training data
- Training runs too long
- Insufficient data diversity

### Regularization Techniques

To combat overfitting, practitioners use various regularization methods:

- **Dropout:** Randomly deactivate neurons during training (typically 20-50%)
- **L2 regularization (weight decay):** Penalize large weights by adding their squared values to the loss
- **Early stopping:** Monitor validation loss and stop training when it begins to increase
- **Data augmentation:** Artificially expand the training set (flip images, add noise)
- **Batch normalization:** Normalize layer inputs, which has a mild regularizing effect

## The Training-Validation-Test Split

Proper evaluation requires splitting your data:

| Split | Typical % | Purpose |
|---|---|---|
| **Training set** | 70-80% | Used to update model weights |
| **Validation set** | 10-15% | Used to tune hyperparameters and detect overfitting |
| **Test set** | 10-15% | Used once at the end to report final performance |

Never tune your model based on test set performance -- that defeats its purpose as an unbiased evaluation.

## Key Takeaways

- **Loss functions** quantify prediction error: MSE for regression, cross-entropy for classification.
- **Gradient descent** iteratively reduces the loss by following the negative gradient.
- The **learning rate** controls step size and critically affects convergence.
- **Backpropagation** efficiently computes gradients using the chain rule.
- **Overfitting** happens when a model memorizes data; **underfitting** happens when it is too simple.
- Regularization techniques like dropout and early stopping keep models generalizable.

Next, we will explore how text data is converted into the numerical representations that neural networks require -- through **tokenization and embeddings**.
`;
