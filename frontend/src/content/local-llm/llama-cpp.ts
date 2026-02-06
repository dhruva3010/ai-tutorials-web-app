export const content = `
# llama.cpp

llama.cpp is the engine that powers most local LLM inference today. Written in C/C++ with no external dependencies, it runs quantized language models with remarkable efficiency on consumer hardware. While tools like Ollama provide a friendlier interface on top of llama.cpp, working with it directly gives you maximum control over performance tuning, GPU offloading, and model serving. In this lesson, you will learn to compile, configure, and run llama.cpp for optimal performance.

## What is llama.cpp?

Created by Georgi Gerganov in March 2023, llama.cpp began as a port of Meta's LLaMA model to pure C/C++. It has since grown into the most widely used local inference engine, supporting virtually every open-weight model architecture. Key features include:

- **No Python or PyTorch dependency** — pure C/C++ for maximum portability
- **GGUF model format** — an efficient binary format designed for fast loading
- **Quantization support** — run models at 2-bit to 8-bit precision
- **GPU acceleration** — NVIDIA CUDA, Apple Metal, AMD ROCm, Vulkan
- **Built-in HTTP server** — OpenAI-compatible API endpoint
- **Cross-platform** — runs on Linux, macOS, Windows, Android, and even Raspberry Pi

## Building from Source

Compiling llama.cpp gives you the latest features and optimizations for your specific hardware.

\`\`\`playground-python title="Building llama.cpp from Source"
# Compilation steps shown as reference commands

steps = {
    "1. Clone the repository": [
        "git clone https://github.com/ggerganov/llama.cpp",
        "cd llama.cpp",
    ],
    "2. Build (CPU only)": [
        "cmake -B build",
        "cmake --build build --config Release",
    ],
    "3. Build with NVIDIA CUDA support": [
        "cmake -B build -DGGML_CUDA=ON",
        "cmake --build build --config Release",
    ],
    "4. Build with Apple Metal support": [
        "cmake -B build -DGGML_METAL=ON",
        "cmake --build build --config Release",
    ],
    "5. Build with Vulkan support (AMD/Intel/NVIDIA)": [
        "cmake -B build -DGGML_VULKAN=ON",
        "cmake --build build --config Release",
    ],
}

for step, commands in steps.items():
    print(f"\\n{step}")
    for cmd in commands:
        print(f"  $ {cmd}")

print("\\n--- After building, the main binaries are in build/bin/ ---")
print("Key binaries:")
print("  llama-cli      - Interactive chat / text generation")
print("  llama-server   - HTTP API server")
print("  llama-quantize - Quantize models to lower precision")
\`\`\`

## The GGUF Format

GGUF (GPT-Generated Unified Format) replaced the older GGML format in August 2023. It is a single-file format that bundles model weights, tokenizer data, and metadata together. You can download pre-quantized GGUF files from Hugging Face — search for models with "GGUF" in the name.

Popular sources for GGUF models include repositories by users like \`TheBloke\`, \`bartowski\`, and \`MaziyarPanahi\` on Hugging Face, who provide models at multiple quantization levels.

## Running Models

The \`llama-cli\` binary is used for interactive sessions and one-shot generation. Key parameters control quality, speed, and resource usage:

- \`-m model.gguf\` — Path to the GGUF model file
- \`-c 4096\` — Context length (how many tokens the model can see)
- \`-t 8\` — Number of CPU threads to use
- \`-ngl 99\` — Number of layers to offload to GPU (99 means all layers)
- \`--temp 0.7\` — Sampling temperature
- \`-p "prompt"\` — The input prompt
- \`-n 512\` — Maximum tokens to generate

Example command:

\`llama-cli -m llama-3.1-8b-q4_k_m.gguf -c 4096 -ngl 99 -t 8 --temp 0.7 -p "Explain recursion simply:"\`

## Server Mode

The \`llama-server\` binary launches an HTTP server with an OpenAI-compatible API. This is the preferred way to integrate llama.cpp into applications.

\`\`\`playground-python title="Using the llama.cpp Server API"
import json

# Start the server (in terminal):
# llama-server -m model.gguf -c 4096 -ngl 99 --host 0.0.0.0 --port 8080

# The server exposes OpenAI-compatible endpoints
server_config = {
    "host": "0.0.0.0",
    "port": 8080,
    "endpoints": {
        "/v1/chat/completions": "Chat completions (OpenAI-compatible)",
        "/v1/completions": "Text completions",
        "/v1/embeddings": "Text embeddings",
        "/v1/models": "List loaded models",
        "/health": "Server health check",
        "/metrics": "Prometheus metrics",
    }
}

print("llama-server endpoints:")
for endpoint, description in server_config["endpoints"].items():
    print(f"  {endpoint:30s} - {description}")

print("\\n--- Example API call ---")
request_body = {
    "model": "local-model",
    "messages": [
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What is the capital of France?"}
    ],
    "temperature": 0.7,
    "max_tokens": 256
}

print(f"\\nPOST http://localhost:8080/v1/chat/completions")
print(json.dumps(request_body, indent=2))

# Using curl:
print("\\n--- Equivalent curl command ---")
print('curl http://localhost:8080/v1/chat/completions \\\\')
print('  -H "Content-Type: application/json" \\\\')
print(f'  -d \\'{json.dumps(request_body)}\\'')

# Advanced server flags
print("\\n--- Useful server flags ---")
flags = {
    "--parallel N": "Handle N concurrent requests",
    "--cont-batching": "Enable continuous batching for throughput",
    "--flash-attn": "Enable Flash Attention (faster, less memory)",
    "--mlock": "Lock model in RAM (prevent swapping)",
    "--no-mmap": "Load full model into RAM at startup",
    "-cb": "Enable continuous batching",
}
for flag, desc in flags.items():
    print(f"  {flag:22s} {desc}")
\`\`\`

## GPU Acceleration

GPU offloading is the single most impactful optimization. The \`-ngl\` (number of GPU layers) parameter controls how many transformer layers are loaded onto the GPU. Setting it to a high number (like 99) offloads as many layers as your VRAM allows.

**NVIDIA CUDA**: Requires the CUDA toolkit. Build with \`-DGGML_CUDA=ON\`. Supports all modern NVIDIA GPUs (RTX 20-series and newer work best).

**Apple Metal**: Enabled by default on macOS. Apple Silicon Macs (M1–M4) use unified memory, so the full system RAM is available for model layers. An M2 with 16 GB can comfortably run 7B models at full GPU offload.

**Vulkan**: A cross-platform option that works with AMD, Intel, and NVIDIA GPUs. Build with \`-DGGML_VULKAN=ON\`. Slightly slower than native CUDA but widely compatible.

## Key Performance Parameters

Understanding these parameters helps you maximize throughput:

| Parameter | Description | Recommendation |
|---|---|---|
| \`-ngl\` | GPU layers | Set as high as VRAM allows |
| \`-t\` | CPU threads | Match your physical core count |
| \`-c\` | Context length | 2048–8192 for most use cases |
| \`--flash-attn\` | Flash Attention | Enable for memory savings |
| \`-b\` | Batch size | 512 (default) is usually good |
| \`--mlock\` | Lock memory | Prevents swapping, improves consistency |

A typical optimized command:

\`llama-server -m model-q4_k_m.gguf -ngl 99 -c 8192 -t 8 --flash-attn --mlock --parallel 4 --port 8080\`

## When to Use llama.cpp Directly

Use llama.cpp directly instead of Ollama when you need fine-grained control over memory allocation and GPU offloading, want to serve models with specific batching configurations for production workloads, need to run on unusual hardware or operating systems, or want the absolute latest performance optimizations before they reach downstream tools.

## Summary

llama.cpp is the foundation of local LLM inference. By compiling it yourself with the right GPU backend, choosing appropriate GGUF quantizations, and tuning parameters like GPU layers, context length, and thread count, you can achieve impressive performance on consumer hardware. The built-in server mode makes it straightforward to integrate into any application stack through a standard API.
`;
