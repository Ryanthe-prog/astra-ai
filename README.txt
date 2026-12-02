ASTRA — OFFLINE IPHONE AI (PWA STARTER)
=======================================

Astra is an installable Progressive Web App, not a signed native iOS .ipa. It runs a local language model using WebLLM/WebGPU. No AI API key or inference server is used.

MODEL
Qwen2.5-0.5B-Instruct-q4f16_1-MLC. This is a compact starter model, not ChatGPT-level. Model information: https://webllm.mlc.ai/models/

DEPLOY
After GitHub Pages is enabled for this repository (Settings > Pages > Deploy from a branch > main > /(root)), open the HTTPS Pages URL in Safari on your iPhone. Wait for the app and model to download on Wi-Fi, then use Share > Add to Home Screen.

The first model download is large (roughly around 1 GB of model/GPU data). Keep Safari open while it loads. Test offline only after the model finishes loading. iOS may evict website storage, so offline persistence is not guaranteed forever.

FEATURES
- Chat using a local 0.5B language model
- Conversation history stored in browser storage
- User-editable memory notes stored locally (not automatic learning)
- Personality settings: warm, precise, creative, tutor
- Optional speech input/output where browser support exists
- Animated interface

LIMITATIONS
- This is a PWA, not a native signed iOS app or App Store app.
- Safari/WebGPU and memory limits vary by iOS version and device; model loading is not guaranteed.
- Voice recognition may rely on OS/browser services and is not guaranteed to work offline.
- Chat history and memory are not encrypted. Do not store passwords or highly sensitive data.
- The app does not self-train or automatically learn new facts.
- The first launch requires network access to download software and model files. Inference itself runs locally after successful loading.
