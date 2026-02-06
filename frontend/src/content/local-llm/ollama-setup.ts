export const content = `
# Ollama Setup

Ollama is the easiest way to get started with local LLMs. It wraps the complexity of model downloading, quantization, and inference behind a simple command-line interface and a local REST API. Think of it as "Docker for LLMs" — you pull a model, run it, and start chatting in minutes. In this lesson, you will install Ollama, pull your first model, and learn how to interact with it programmatically.

## What is Ollama?

Ollama is an open-source tool that packages large language models into a single, easy-to-use runtime. Under the hood, it uses llama.cpp for inference, but it abstracts away compilation, model format conversion, and GPU configuration. Key features include:

- **One-command model downloads** from a curated model library
- **Automatic GPU detection** (NVIDIA CUDA, Apple Metal, AMD ROCm)
- **Built-in REST API** compatible with the OpenAI API format
- **Modelfile system** for creating custom model configurations
- **Cross-platform support** for macOS, Linux, and Windows

## Installation

Installation is straightforward on all major platforms.

**macOS:** Download the app from \`ollama.com\` or use Homebrew:

\`\`\`playground-python title="Ollama Installation Commands"
# macOS (Homebrew)
# brew install ollama

# Linux (one-line installer)
# curl -fsSL https://ollama.com/install.sh | sh

# Windows
# Download the installer from https://ollama.com/download/windows

# Verify installation (all platforms)
# ollama --version

# --- Simulating installation check in Python ---
import shutil
import subprocess

def check_ollama():
    path = shutil.which("ollama")
    if path:
        print(f"Ollama found at: {path}")
        # In a real environment, you could run:
        # result = subprocess.run(["ollama", "--version"], capture_output=True, text=True)
        # print(result.stdout)
        print("Ollama is ready to use!")
    else:
        print("Ollama is not installed.")
        print("Visit https://ollama.com to download it.")

check_ollama()
\`\`\`

After installation, the Ollama service runs in the background and listens on \`http://localhost:11434\` by default.

## Pulling and Running Models

The Ollama model library includes popular open-weight models in various sizes. Use \`ollama pull\` to download a model and \`ollama run\` to start an interactive chat session.

Common models to start with:

| Model | Parameters | RAM Needed | Best For |
|---|---|---|---|
| \`llama3.2:3b\` | 3B | ~4 GB | Fast responses, light tasks |
| \`llama3.1:8b\` | 8B | ~6 GB | General purpose, good balance |
| \`mistral\` | 7B | ~6 GB | Strong reasoning, coding |
| \`codellama:13b\` | 13B | ~10 GB | Code generation |
| \`llama3.1:70b\` | 70B | ~48 GB | Near-frontier quality |

Essential commands:

- \`ollama pull llama3.1:8b\` — Download a model
- \`ollama run llama3.1:8b\` — Start an interactive chat
- \`ollama list\` — Show downloaded models
- \`ollama show llama3.1:8b\` — Display model details
- \`ollama rm llama3.1:8b\` — Remove a model
- \`ollama ps\` — Show currently running models

## Using the REST API

Ollama exposes a REST API that makes it easy to integrate local models into your applications. The API is compatible with the OpenAI format, so many existing tools and libraries work out of the box.

\`\`\`playground-python title="Calling the Ollama REST API"
import json

# In a real environment with Ollama running, you would use:
# import requests
# response = requests.post("http://localhost:11434/api/generate", json={...})

# --- Simulating Ollama API interaction ---

# The /api/generate endpoint (streaming by default)
generate_request = {
    "model": "llama3.1:8b",
    "prompt": "Explain quantum computing in one paragraph.",
    "stream": False,
    "options": {
        "temperature": 0.7,
        "top_p": 0.9,
        "num_predict": 256
    }
}
print("POST http://localhost:11434/api/generate")
print(f"Request body: {json.dumps(generate_request, indent=2)}")
print()

# The /api/chat endpoint (OpenAI-compatible)
chat_request = {
    "model": "llama3.1:8b",
    "messages": [
        {"role": "system", "content": "You are a helpful coding assistant."},
        {"role": "user", "content": "Write a Python function to reverse a string."}
    ],
    "stream": False
}
print("POST http://localhost:11434/api/chat")
print(f"Request body: {json.dumps(chat_request, indent=2)}")
print()

# Using the OpenAI-compatible endpoint
print("# You can also use the OpenAI Python library:")
print("# from openai import OpenAI")
print("# client = OpenAI(base_url='http://localhost:11434/v1', api_key='ollama')")
print("# response = client.chat.completions.create(")
print("#     model='llama3.1:8b',")
print("#     messages=[{'role': 'user', 'content': 'Hello!'}]")
print("# )")
\`\`\`

## The Modelfile System

A \`Modelfile\` lets you create custom model configurations — setting system prompts, adjusting parameters, and even building on top of existing models. This is similar to a Dockerfile but for LLMs.

Example Modelfile:

\`\`\`
FROM llama3.1:8b
PARAMETER temperature 0.3
PARAMETER top_p 0.9
PARAMETER num_ctx 8192
SYSTEM """
You are a senior Python developer. You write clean, well-documented code.
Always include type hints and docstrings. Prefer functional approaches.
"""
\`\`\`

Save this as \`Modelfile\` and create your custom model:

- \`ollama create python-expert -f Modelfile\` — Build the custom model
- \`ollama run python-expert\` — Run your custom model

You can also set \`TEMPLATE\` to customize the prompt format and \`ADAPTER\` to apply LoRA fine-tuning weights.

## Managing Models

Ollama stores models in a local cache. On macOS and Linux, models are stored in \`~/.ollama/models\`. On Windows, they live in \`C:\\Users\\<username>\\.ollama\\models\`. Each model variant (quantization level, parameter count) is stored separately.

Useful management tips:

- **Disk space**: A 7B Q4 model uses roughly 4 GB. Plan storage accordingly if you pull many models.
- **Concurrent models**: Ollama can keep multiple models loaded in memory. Use \`ollama ps\` to see what is loaded and \`ollama stop <model>\` to unload.
- **Environment variables**: Set \`OLLAMA_HOST\` to change the listen address, \`OLLAMA_MODELS\` to change the storage directory, and \`OLLAMA_NUM_PARALLEL\` to control concurrent requests.

## Integration with Tools

Ollama integrates with a growing ecosystem of tools:

- **Open WebUI** — A full-featured chat interface (formerly Ollama WebUI)
- **Continue.dev** — VS Code extension for AI-assisted coding
- **LangChain / LlamaIndex** — LLM application frameworks with Ollama support
- **AnythingLLM** — Document chat with local model support

## Summary

Ollama lowers the barrier to local LLM usage to near zero. With a single command, you can download and run state-of-the-art open models, expose them via a standard API, and customize them with Modelfiles. It is the recommended starting point for anyone exploring local AI inference. In the next lesson, we will look at llama.cpp for those who want more control over the inference engine itself.
`;
