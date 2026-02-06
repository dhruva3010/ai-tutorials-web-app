export const content = `
# Quantization

Quantization is the technique that makes running large language models on consumer hardware possible. By reducing the numerical precision of model weights — for example, from 16-bit floating point down to 4-bit integers — you can shrink a model's memory footprint by 75% or more while retaining most of its quality. In this lesson, you will learn how quantization works, explore the major formats, and understand how to choose the right quantization level for your use case.

## What is Quantization?

Neural network models store their knowledge as billions of numerical parameters (weights). By default, these weights use 16-bit floating point (FP16) precision, where each weight occupies 2 bytes of memory. A 7-billion parameter model at FP16 requires roughly 14 GB of memory — already too large for many consumer GPUs.

Quantization maps these high-precision values to a smaller set of discrete values using fewer bits. A 4-bit quantization reduces each weight to just half a byte, cutting the 14 GB model down to approximately 4 GB. The key insight is that neural networks are surprisingly tolerant of reduced precision — the slight loss in accuracy is often imperceptible in practical use.

\`\`\`playground-python title="Understanding Quantization Precision"
# Visualize how quantization reduces model size

model_params = 7_000_000_000  # 7B parameters

precisions = {
    "FP32 (32-bit)": 32,
    "FP16 (16-bit)": 16,
    "Q8_0 (8-bit)": 8,
    "Q5_K_M (5-bit)": 5,
    "Q4_K_M (4-bit)": 4,
    "Q3_K_M (3-bit)": 3,
    "Q2_K (2-bit)": 2,
}

print(f"Model: 7B parameters\\n")
print(f"{'Precision':<20} {'Bits':>5} {'Size (GB)':>10} {'Reduction':>10}")
print("-" * 50)

fp16_size = (model_params * 16) / 8 / (1024**3)

for name, bits in precisions.items():
    size_bytes = (model_params * bits) / 8
    size_gb = size_bytes / (1024**3)
    reduction = (1 - size_gb / fp16_size) * 100
    print(f"{name:<20} {bits:>5} {size_gb:>9.1f}  {reduction:>8.0f}%")

print(f"\\nKey takeaway: Q4 quantization uses ~75% less memory than FP16")
print(f"while typically retaining 95-99% of model quality.")
\`\`\`

## GGUF Quantization Types

GGUF is the most popular format for local inference via llama.cpp and Ollama. It offers a range of quantization levels, each identified by a naming scheme like \`Q4_K_M\`:

- **Q** = Quantized
- **Number** = Bits per weight (2, 3, 4, 5, 6, 8)
- **K** = K-quant method (uses importance-based mixed precision)
- **S/M/L** = Small, Medium, Large variant (more accuracy at larger sizes)

Common GGUF quantization levels ranked by quality:

| Type | Bits | 7B Size | Quality | Use Case |
|---|---|---|---|---|
| \`Q2_K\` | 2-bit | ~2.8 GB | Poor | Extreme memory constraints only |
| \`Q3_K_S\` | 3-bit | ~3.2 GB | Fair | Memory-limited experiments |
| \`Q4_K_S\` | 4-bit | ~3.9 GB | Good | Best balance for most users |
| \`Q4_K_M\` | 4-bit | ~4.1 GB | Good+ | Recommended default |
| \`Q5_K_M\` | 5-bit | ~4.8 GB | Very Good | When you have extra VRAM |
| \`Q6_K\` | 6-bit | ~5.5 GB | Excellent | Near-FP16 quality |
| \`Q8_0\` | 8-bit | ~7.2 GB | Near Perfect | Maximum quality, 2x FP16 savings |

The **Q4_K_M** quantization is widely considered the sweet spot — it offers strong quality with a ~75% memory reduction compared to FP16.

## Other Quantization Formats

Beyond GGUF, several other quantization formats serve different ecosystems:

**GPTQ (GPU Post-Training Quantization):** Designed for GPU inference with frameworks like AutoGPTQ and ExLlamaV2. GPTQ uses calibration data to minimize quantization error. It requires a GPU and is popular with the \`text-generation-webui\` community. Files are typically in safetensors format.

**AWQ (Activation-aware Weight Quantization):** A newer approach that considers activation patterns when quantizing, often producing better quality than GPTQ at the same bit width. Supported by vLLM and other serving frameworks.

**ONNX Runtime:** Microsoft's framework supports INT8 and INT4 quantization for deployment across CPUs, GPUs, and specialized hardware (NPUs). Good for production deployments on diverse hardware.

**bitsandbytes (BnB):** Integrated directly into the Hugging Face Transformers library, supporting 4-bit and 8-bit quantization with \`load_in_4bit=True\`. Convenient but requires a CUDA GPU.

## Quality vs Size Trade-offs

Quantization is not free — there is always some quality degradation. The standard way to measure this is **perplexity**, which quantifies how well the model predicts text. Lower perplexity is better.

\`\`\`playground-python title="Perplexity Comparison Across Quantizations"
# Approximate perplexity values for Llama 3.1 8B
# on a standard benchmark (WikiText-2)
# Lower perplexity = better quality

quant_data = [
    ("FP16 (baseline)", 16, 6.20, 14.0),
    ("Q8_0",            8,  6.21,  7.2),
    ("Q6_K",            6,  6.23,  5.5),
    ("Q5_K_M",          5,  6.26,  4.8),
    ("Q4_K_M",          4,  6.35,  4.1),
    ("Q4_K_S",          4,  6.38,  3.9),
    ("Q3_K_M",          3,  6.62,  3.4),
    ("Q2_K",            2,  7.89,  2.8),
]

print(f"{'Quantization':<18} {'Bits':>5} {'Perplexity':>11} {'Size (GB)':>10} {'Quality Loss':>13}")
print("-" * 62)

baseline_ppl = quant_data[0][2]
for name, bits, ppl, size in quant_data:
    loss_pct = ((ppl - baseline_ppl) / baseline_ppl) * 100
    loss_str = f"{loss_pct:+.1f}%" if loss_pct != 0 else "baseline"
    print(f"{name:<18} {bits:>5} {ppl:>11.2f} {size:>9.1f}  {loss_str:>12}")

print()
print("Observations:")
print("  - Q8 to Q4_K_M: minimal quality loss (~2.4%)")
print("  - Q4_K_M to Q3_K_M: noticeable degradation (~4.3%)")
print("  - Q2_K: significant quality drop (~27%) - avoid if possible")
print("  - Sweet spot: Q4_K_M or Q5_K_M for most applications")
\`\`\`

## How to Choose a Quantization

Follow these guidelines to select the right quantization for your hardware:

1. **Calculate your budget**: Check your available VRAM (GPU) or RAM (CPU). The model must fit entirely for good performance.
2. **Start with Q4_K_M**: This is the best default for most users. If it fits, try it first.
3. **Step up if you can**: If you have spare VRAM after loading Q4_K_M, try Q5_K_M or Q6_K for better quality.
4. **Step down only if needed**: Only go to Q3 or Q2 if Q4 does not fit. The quality drop below 4-bit is significant.
5. **Consider the task**: Simple tasks (summarization, extraction) tolerate lower precision well. Complex reasoning and coding benefit from higher precision.

A practical rule of thumb for VRAM requirements:

- \`Model VRAM (GB) = (Parameters in billions x Bits) / 8 + 1-2 GB overhead\`
- Example: 13B model at Q4 = (13 x 4) / 8 + 1.5 = roughly 8 GB VRAM

## Quantizing Your Own Models

You can quantize models yourself using the \`llama-quantize\` tool from llama.cpp. This allows you to convert any FP16 model (in GGUF format) to a lower precision:

1. Convert the Hugging Face model to GGUF format using the \`convert_hf_to_gguf.py\` script
2. Run \`llama-quantize input.gguf output-q4_k_m.gguf Q4_K_M\`
3. Test the quantized model to verify acceptable quality

## Summary

Quantization is what makes the local LLM revolution possible. Without it, running a 7B model would require 14 GB of memory; with Q4_K_M quantization, that drops to just 4 GB. The GGUF format with K-quant methods provides an excellent quality-to-size ratio, and Q4_K_M stands as the recommended starting point for most users. Understanding these trade-offs empowers you to make informed decisions about which quantization level fits your hardware and quality requirements.
`;
