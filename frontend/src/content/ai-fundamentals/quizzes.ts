import { QuizQuestion } from "@/lib/types";

export const quizzes: Record<string, QuizQuestion[]> = {
  "what-is-ai": [
    {
      id: "ai1-q1",
      question: "Which of the following best describes 'narrow AI'?",
      options: [
        "AI that can perform any intellectual task a human can",
        "AI designed to perform a specific task very well",
        "AI that has achieved consciousness",
        "AI that works only on small datasets",
      ],
      correctIndex: 1,
      explanation:
        "Narrow AI (also called weak AI) is designed and trained for a specific task, like image recognition or language translation. It excels at its designated task but cannot generalize to others.",
    },
    {
      id: "ai1-q2",
      question: "What is supervised learning?",
      options: [
        "Learning without any data",
        "Learning from labeled examples with known correct answers",
        "Learning by trial and error with rewards",
        "Learning from unlabeled data to find patterns",
      ],
      correctIndex: 1,
      explanation:
        "Supervised learning uses labeled training data where each example has a known correct answer. The model learns to map inputs to outputs based on these examples.",
    },
    {
      id: "ai1-q3",
      question: "The 'AI winter' refers to:",
      options: [
        "A season when AI works best",
        "Periods of reduced funding and interest in AI research",
        "The cooling systems needed for AI hardware",
        "A type of AI algorithm",
      ],
      correctIndex: 1,
      explanation:
        "AI winters were periods (notably in the 1970s and late 1980s) when enthusiasm and funding for AI research significantly declined due to unmet expectations.",
    },
    {
      id: "ai1-q4",
      question: "Which type of machine learning uses rewards and penalties?",
      options: [
        "Supervised learning",
        "Unsupervised learning",
        "Reinforcement learning",
        "Transfer learning",
      ],
      correctIndex: 2,
      explanation:
        "Reinforcement learning trains agents by giving rewards for desired behaviors and penalties for undesired ones, allowing the agent to learn optimal strategies through trial and error.",
    },
  ],
  "neural-networks": [
    {
      id: "nn-q1",
      question: "What is the role of an activation function in a neural network?",
      options: [
        "To store training data",
        "To introduce non-linearity so the network can learn complex patterns",
        "To reduce the size of the network",
        "To connect the network to the internet",
      ],
      correctIndex: 1,
      explanation:
        "Activation functions introduce non-linearity into the network, allowing it to learn and represent complex, non-linear relationships in data.",
    },
    {
      id: "nn-q2",
      question: "In a neural network, what are 'weights'?",
      options: [
        "The physical mass of the hardware",
        "Learnable parameters that determine the strength of connections between neurons",
        "The number of layers in the network",
        "The speed of training",
      ],
      correctIndex: 1,
      explanation:
        "Weights are learnable parameters that determine how much influence one neuron has on another. They are adjusted during training to minimize the loss function.",
    },
    {
      id: "nn-q3",
      question: "What is forward propagation?",
      options: [
        "The process of updating weights",
        "The process of passing input data through the network to get an output",
        "The process of collecting training data",
        "The process of designing the network architecture",
      ],
      correctIndex: 1,
      explanation:
        "Forward propagation is the process where input data flows through the network layer by layer, with each layer applying weights, biases, and activation functions to produce an output.",
    },
    {
      id: "nn-q4",
      question: "Which activation function outputs values between 0 and 1?",
      options: ["ReLU", "Sigmoid", "Tanh", "Linear"],
      correctIndex: 1,
      explanation:
        "The sigmoid function squashes its input to a value between 0 and 1, making it useful for binary classification and probability outputs.",
    },
  ],
  "training-basics": [
    {
      id: "tb-q1",
      question: "What does the loss function measure?",
      options: [
        "How fast the model trains",
        "The difference between predicted and actual values",
        "The number of parameters in the model",
        "How much memory the model uses",
      ],
      correctIndex: 1,
      explanation:
        "The loss function quantifies how far the model's predictions are from the actual target values. Training aims to minimize this loss.",
    },
    {
      id: "tb-q2",
      question: "What happens if the learning rate is too high?",
      options: [
        "Training will be very slow",
        "The model may overshoot the optimal solution and fail to converge",
        "The model will always find the perfect solution",
        "Nothing, learning rate doesn't matter",
      ],
      correctIndex: 1,
      explanation:
        "A learning rate that's too high causes the optimization to take large steps that can overshoot the minimum, causing the loss to oscillate or diverge.",
    },
    {
      id: "tb-q3",
      question: "What is overfitting?",
      options: [
        "When the model performs poorly on all data",
        "When the model memorizes training data but fails on new data",
        "When the model is too simple to learn patterns",
        "When training takes too long",
      ],
      correctIndex: 1,
      explanation:
        "Overfitting occurs when a model learns the training data too well, including noise and outliers, resulting in poor generalization to unseen data.",
    },
    {
      id: "tb-q4",
      question: "What is an epoch in machine learning?",
      options: [
        "A single update of the model weights",
        "One complete pass through the entire training dataset",
        "The time it takes to train a model",
        "A type of neural network layer",
      ],
      correctIndex: 1,
      explanation:
        "An epoch represents one complete pass through the entire training dataset. Models typically train for multiple epochs to improve performance.",
    },
    {
      id: "tb-q5",
      question: "Backpropagation is used to:",
      options: [
        "Feed data forward through the network",
        "Calculate gradients and update weights to reduce loss",
        "Initialize the network weights",
        "Validate the model on test data",
      ],
      correctIndex: 1,
      explanation:
        "Backpropagation calculates the gradient of the loss with respect to each weight by propagating errors backward through the network, enabling weight updates via gradient descent.",
    },
  ],
  "embeddings-and-tokens": [
    {
      id: "et-q1",
      question: "What is tokenization?",
      options: [
        "Converting numbers into text",
        "Breaking text into smaller units (tokens) for processing",
        "Encrypting text for security",
        "Translating text between languages",
      ],
      correctIndex: 1,
      explanation:
        "Tokenization is the process of breaking text into smaller units called tokens, which can be words, subwords, or characters that the model can process numerically.",
    },
    {
      id: "et-q2",
      question: "What are embeddings?",
      options: [
        "Hardware components in AI chips",
        "Dense vector representations that capture semantic meaning",
        "The raw text input to a model",
        "A type of database",
      ],
      correctIndex: 1,
      explanation:
        "Embeddings are dense vector representations of tokens or words in a continuous vector space where semantically similar items are closer together.",
    },
    {
      id: "et-q3",
      question: "Byte-Pair Encoding (BPE) is a method for:",
      options: [
        "Compressing images",
        "Building a subword vocabulary by merging frequent character pairs",
        "Training neural networks",
        "Evaluating model performance",
      ],
      correctIndex: 1,
      explanation:
        "BPE starts with individual characters and iteratively merges the most frequent pairs to build a subword vocabulary, balancing vocabulary size with the ability to handle rare words.",
    },
    {
      id: "et-q4",
      question: "Why is positional encoding needed in transformers?",
      options: [
        "To make the model run faster",
        "Because transformers process all tokens in parallel and need position information",
        "To reduce memory usage",
        "To encrypt the input data",
      ],
      correctIndex: 1,
      explanation:
        "Unlike RNNs that process tokens sequentially, transformers process all tokens simultaneously. Positional encoding adds information about each token's position in the sequence.",
    },
  ],
  transformers: [
    {
      id: "tr-q1",
      question: "What is the key innovation of the Transformer architecture?",
      options: [
        "Using more layers",
        "The self-attention mechanism",
        "Faster hardware",
        "Larger datasets",
      ],
      correctIndex: 1,
      explanation:
        "The self-attention mechanism allows transformers to weigh the importance of different parts of the input when processing each element, enabling parallel processing and capturing long-range dependencies.",
    },
    {
      id: "tr-q2",
      question: "GPT models use which part of the transformer architecture?",
      options: [
        "Only the encoder",
        "Only the decoder",
        "Both encoder and decoder",
        "Neither encoder nor decoder",
      ],
      correctIndex: 1,
      explanation:
        "GPT (Generative Pre-trained Transformer) uses only the decoder part of the transformer architecture, making it well-suited for text generation tasks.",
    },
    {
      id: "tr-q3",
      question: "What does multi-head attention allow the model to do?",
      options: [
        "Process multiple languages simultaneously",
        "Attend to information from different representation subspaces at different positions",
        "Use multiple GPUs",
        "Train on multiple datasets at once",
      ],
      correctIndex: 1,
      explanation:
        "Multi-head attention runs multiple attention operations in parallel, allowing the model to jointly attend to information from different representation subspaces, capturing various types of relationships.",
    },
    {
      id: "tr-q4",
      question: "In the attention mechanism, what do Q, K, and V stand for?",
      options: [
        "Quick, Key, Value",
        "Query, Key, Value",
        "Queue, Kernel, Vector",
        "Quantize, Keep, Validate",
      ],
      correctIndex: 1,
      explanation:
        "Q (Query), K (Key), and V (Value) are the three matrices used in attention computation. The query is matched against keys to determine attention weights, which are used to create a weighted sum of values.",
    },
    {
      id: "tr-q5",
      question: "BERT differs from GPT in that BERT:",
      options: [
        "Is much larger",
        "Uses the encoder and is bidirectional (sees text in both directions)",
        "Can only process English",
        "Doesn't use attention",
      ],
      correctIndex: 1,
      explanation:
        "BERT uses the encoder part of the transformer and is bidirectional, meaning it considers context from both left and right of each token. GPT is unidirectional (left-to-right only).",
    },
  ],
};
