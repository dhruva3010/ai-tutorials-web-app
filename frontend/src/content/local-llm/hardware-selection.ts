export const content = `
# Hardware and Model Selection

Choosing the right combination of hardware and model is the most important decision in local LLM deployment. A model that exceeds your VRAM will run slowly on CPU, while a model that is too small may not produce useful results. In this lesson, you will learn how to match models to your hardware, understand the performance characteristics of different setups, and make informed purchasing decisions.

## RAM vs VRAM: Understanding the Difference

**VRAM (Video RAM)** is the memory on your GPU. It is fast (up to 1 TB/s bandwidth on consumer GPUs) and is the primary bottleneck for local LLM performance. When a model fits entirely in VRAM, inference is fast — typically 30–100+ tokens per second for 7B models.

**System RAM** is your main memory. It has much lower bandwidth (typically 30–60 GB/s for DDR5) and is used when the model does not fit in VRAM, or when running CPU-only inference. CPU inference is functional but significantly slower — often 5–15 tokens per second for 7B models.

**Apple Silicon** is a special case. M1/M2/M3/M4 chips use **unified memory** shared between CPU and GPU. This means all your system RAM is available for GPU-accelerated inference, with bandwidth around 100–200 GB/s (M3/M4 Pro and above). This makes Apple Silicon Macs excellent local LLM machines.

\`\`\`playground-python title="Model Memory Requirements Calculator"
def calculate_model_memory(params_billions, quant_bits, context_length=4096):
    """Calculate memory requirements for a given model configuration."""

    # Model weights
    weight_memory_gb = (params_billions * quant_bits) / 8

    # KV cache (approximate: depends on architecture)
    # Formula: 2 * num_layers * hidden_dim * context_length * 2 bytes / 1GB
    # Simplified approximation based on model size
    kv_cache_per_1k_ctx = params_billions * 0.05  # rough GB per 1K context
    kv_cache_gb = (context_length / 1024) * kv_cache_per_1k_ctx

    # Runtime overhead (CUDA context, scratch buffers)
    overhead_gb = 1.0

    total_gb = weight_memory_gb + kv_cache_gb + overhead_gb
    return weight_memory_gb, kv_cache_gb, overhead_gb, total_gb

print(f"{'Model':<20} {'Quant':>6} {'Ctx':>6} {'Weights':>9} {'KV Cache':>9} {'Total':>8}")
print("-" * 65)

configurations = [
    ("Phi-3 Mini",        3.8,  4,  4096),
    ("Llama 3.1 8B",      8.0,  4,  4096),
    ("Llama 3.1 8B",      8.0,  4,  8192),
    ("Mistral 7B",        7.0,  4,  4096),
    ("Llama 3.1 8B",      8.0,  8,  4096),
    ("CodeLlama 13B",    13.0,  4,  4096),
    ("Llama 3.1 70B",    70.0,  4,  4096),
    ("Llama 3.1 70B",    70.0,  4,  8192),
]

for name, params, bits, ctx in configurations:
    weights, kv, overhead, total = calculate_model_memory(params, bits, ctx)
    quant_str = f"Q{bits}"
    ctx_str = f"{ctx}"
    print(f"{name:<20} {quant_str:>6} {ctx_str:>6} {weights:>8.1f}G {kv:>8.1f}G {total:>7.1f}G")

print()
print("Note: Actual requirements vary by architecture. Add 10-20% safety margin.")
\`\`\`

## CPU vs GPU Inference

The performance difference between CPU and GPU inference is dramatic:

| Setup | 7B Q4 Speed | 13B Q4 Speed | Best For |
|---|---|---|---|
| CPU only (8 cores) | 5–15 tok/s | 3–8 tok/s | Testing, light use |
| RTX 3060 12GB | 40–60 tok/s | 25–40 tok/s | Budget GPU inference |
| RTX 4070 Ti 16GB | 60–90 tok/s | 40–55 tok/s | Solid mid-range |
| RTX 4090 24GB | 80–120 tok/s | 55–80 tok/s | Enthusiast |
| M2 Pro 16GB | 25–35 tok/s | 15–25 tok/s | Mac users |
| M3 Max 48GB | 35–50 tok/s | 25–40 tok/s | Mac power users, 70B capable |

**Partial GPU offloading** is possible: you can load some layers on the GPU and the rest on CPU. This is slower than full GPU offload but faster than pure CPU. Use the \`-ngl\` parameter to control how many layers go to the GPU.

## Popular Models by Size

The open-weight model ecosystem offers excellent options at every size tier:

### Small Models (1B–3B) — 2–4 GB RAM
- **Llama 3.2 1B/3B**: Meta's compact models, good for simple tasks
- **Phi-3 Mini 3.8B**: Microsoft's efficient model, punches above its weight
- **Gemma 2 2B**: Google's small model with solid quality

### Medium Models (7B–8B) — 4–8 GB RAM
- **Llama 3.1 8B**: The gold standard for local inference
- **Mistral 7B**: Excellent reasoning and coding ability
- **Gemma 2 9B**: Google's competitive mid-size model
- **Qwen 2.5 7B**: Strong multilingual capabilities

### Large Models (13B–34B) — 8–24 GB RAM
- **CodeLlama 13B**: Specialized for code generation
- **Mixtral 8x7B (MoE)**: Mixture of experts, uses only 12B params per query
- **Qwen 2.5 32B**: Excellent quality approaching 70B performance
- **DeepSeek Coder 33B**: Top-tier coding model

### Extra Large Models (70B+) — 40–80 GB RAM
- **Llama 3.1 70B**: Near-frontier quality on many benchmarks
- **Qwen 2.5 72B**: Competitive with Llama 70B
- **DeepSeek V2.5**: Strong reasoning capabilities
- **Mixtral 8x22B**: Large MoE model with impressive breadth

## Recommended Hardware Tiers

\`\`\`playground-python title="Hardware Tier Recommendations"
hardware_tiers = [
    {
        "tier": "Entry Level (~\$0)",
        "hardware": "Existing PC/Laptop, no GPU or integrated graphics",
        "ram": "8-16 GB system RAM",
        "models": ["Phi-3 Mini 3.8B (Q4)", "Llama 3.2 3B (Q4)"],
        "speed": "5-15 tokens/sec (CPU)",
        "verdict": "Good for learning and experimentation"
    },
    {
        "tier": "Budget GPU (~\$200-350)",
        "hardware": "RTX 3060 12GB or RX 7600 XT 16GB",
        "ram": "16 GB system RAM",
        "models": ["Llama 3.1 8B (Q4)", "Mistral 7B (Q5)"],
        "speed": "40-60 tokens/sec",
        "verdict": "Best value for serious local LLM use"
    },
    {
        "tier": "Mid-Range GPU (~\$500-800)",
        "hardware": "RTX 4070 Ti Super 16GB",
        "ram": "32 GB system RAM",
        "models": ["Llama 3.1 8B (Q8)", "CodeLlama 13B (Q4)"],
        "speed": "60-90 tokens/sec",
        "verdict": "Excellent everyday performance"
    },
    {
        "tier": "Enthusiast GPU (~\$1200-2000)",
        "hardware": "RTX 4090 24GB or RTX 5090 32GB",
        "ram": "64 GB system RAM",
        "models": ["Qwen 2.5 32B (Q4)", "Mixtral 8x7B (Q4)"],
        "speed": "50-120 tokens/sec",
        "verdict": "Run larger models with great speed"
    },
    {
        "tier": "Apple Silicon (~\$1600-3500)",
        "hardware": "Mac Mini/MacBook M3 Pro 36GB or M3 Max 48-64GB",
        "ram": "Unified memory (shared CPU/GPU)",
        "models": ["Llama 3.1 70B (Q4) on 48GB+", "Qwen 2.5 32B (Q5)"],
        "speed": "25-50 tokens/sec",
        "verdict": "Silent, efficient, large memory pool"
    },
]

for tier in hardware_tiers:
    print(f"=== {tier['tier']} ===")
    print(f"  Hardware:  {tier['hardware']}")
    print(f"  Memory:    {tier['ram']}")
    print(f"  Models:    {', '.join(tier['models'])}")
    print(f"  Speed:     {tier['speed']}")
    print(f"  Verdict:   {tier['verdict']}")
    print()
\`\`\`

## Model Family Overview

Understanding model families helps you choose the right model for your task:

- **Llama (Meta)**: The most popular open-weight family. Llama 3.1 is the current standard-bearer with models at 8B, 70B, and 405B parameters. Strong all-around performance with excellent community support.

- **Mistral/Mixtral (Mistral AI)**: Known for strong reasoning and efficiency. Mixtral uses a Mixture of Experts architecture where only a subset of parameters is active per token, giving larger-model quality at smaller-model speed.

- **Phi (Microsoft)**: Small but capable models designed for efficiency. Phi-3 Mini at 3.8B rivals some 7B models on benchmarks. Great for memory-constrained setups.

- **Gemma (Google)**: Google's open models at 2B and 9B sizes. Gemma 2 is competitive with similarly sized alternatives and benefits from Google's training infrastructure.

- **Qwen (Alibaba)**: Strong multilingual models with excellent performance at 7B, 32B, and 72B sizes. Qwen 2.5 is particularly well-regarded for coding and reasoning.

- **DeepSeek**: Specialized models excelling at code generation and mathematical reasoning. DeepSeek Coder is among the best open-weight coding models available.

## Quick Decision Framework

If you are unsure where to start, follow this simple path:

1. **Check your VRAM** — Run \`nvidia-smi\` on Linux/Windows or check Activity Monitor on Mac
2. **Pick the largest model that fits** — Use Q4_K_M quantization as your baseline
3. **Start with Llama 3.1 8B** — It works well across all tasks and has the best tooling support
4. **Upgrade when needed** — Move to specialized models (code, multilingual) only when general models fall short

## Summary

Hardware selection for local LLMs comes down to one key question: how much VRAM do you have? With 8 GB, you can run excellent 7B–8B models. With 16 GB, you can handle 13B models or higher-quality quantizations. With 24+ GB, larger models like 32B–34B become accessible. And with 48+ GB (Mac or multi-GPU), even 70B models run well. Start with the best model that fits your hardware, optimize quantization for your quality needs, and upgrade hardware only when your use case demands it.
`;
