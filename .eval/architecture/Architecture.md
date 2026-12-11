# Architecture

OpenVoiceUI combines a Flask backend and service layer with a browser-based voice-agent application, configurable LLM/STT/TTS providers, and an OpenClaw gateway. Backend routes expose conversation, media, canvas, tools, and tenant business APIs; shared services provide authentication, storage, gateway orchestration, and provider coordination. The frontend connects swappable agent adapters and audio providers through event bridges to the shell, UI, faces, and canvas tools. Separate deployment services handle browsing, speech recognition, speech synthesis, and document analysis. JamDash/Hub and its SDK provide tenant-facing business views, while tests, CLI tools, templates, and documentation support development and deployment.

## Modules

| module | summary | AI |
| --- | --- | --- |
| `(root)` | Application factory and entry points; wires Flask routes and services, memory access, lifecycle tooling, and local speech components. | [AI] |
| `config` | Loads YAML configuration and feature flags with environment overrides and shared accessors. | — |
| `routes` | Flask blueprints exposing APIs for conversations, canvas, media, tools, tenant business operations, and integrations. | [AI] |
| `services` | Backend capabilities for auth, gateways, safe storage, tools, speech, credentials, metering, and shared orchestration. | [AI] |
| `services/biz` | Tenant-isolated business data, schemas, migrations, domain packs, feed workflows, and hub metrics. | [AI] |
| `services/gateways` | Gateway contracts and OpenClaw WebSocket connectivity, including protocol compatibility and device authentication. | [AI] |
| `profiles` | Defines, validates, and serializes agent personas and their LLM, voice, STT, and UI settings. | — |
| `providers` | Shared provider contracts, exceptions, registry, and discovery for LLM, STT, and TTS integrations. | — |
| `providers/llm` | LLM provider interfaces and concrete gateway and Z.AI implementations. | [AI] |
| `providers/stt` | STT provider interface and local, browser-stub, and remote transcription integrations. | [AI] |
| `providers/tts` | TTS provider interface and Groq and Supertonic adapters. | — |
| `tts_providers` | Registry and implementations for cloud, local, and hosted speech synthesis and voice-cloning backends. | [AI] |
| `canvas-shared` | Renders live HTML or iframe surfaces on Three.js meshes and routes pointer input to them. | — |
| `default-faces` | Starter iframe face template responding to agent mood, audio, state, and theme messages. | — |
| `default-pages` | Built-in canvas applications and utilities for media, AI tasks, browsing, desktop simulation, and other tools. | [AI] |
| `default-pages/retired` | Archived canvas page examples retained as legacy or reference material. | [AI] |
| `default-schemas/packs` | Canvas pages for the risk-transfer business pack, covering accounts, compliance, intake, and renewals. | [AI] |
| `default-styles` | Builds packaged style JSON from source metadata, instructions, and templates. | — |
| `default-styles/src` | HTML/CSS theme templates with design tokens, layouts, and component styling for canvas pages. | — |
| `deploy/browse-service` | aiohttp and Playwright service for isolated browser sessions, page inspection, screenshots, and streams. | — |
| `deploy/parakeet-stt` | Standalone FastAPI transcription service using NVIDIA Parakeet ONNX models. | — |
| `deploy/skill-runner` | Flask service for extracting document text and summarizing tabular data. | — |
| `deploy/supertonic` | FastAPI service for Supertonic neural text-to-speech synthesis. | — |
| `deploy/terminal-sandbox` | Verification harness for terminal sandbox isolation and resource boundaries. | — |
| `plugins/booking` | Booking integration with tenant configuration, Cal.diy proxying, booking pages, and signed webhooks. | — |
| `plugins/example-gateway` | Reference gateway plugin demonstrating the streaming event contract. | [AI] |
| `hub` | JamDash single-page workspace shell and mount points for navigation, views, and search. | — |
| `hub/_ovu` | Clerk session synchronization and authenticated fetch helper for the Hub. | — |
| `hub/assets` | Hub routing, data adapters, shared UI renderers, search, themes, and tenant business views. | [AI] |
| `jb/v1` | Client SDK, feed renderer, and shared navigation shell for JamBot canvas pages. | — |
| `skills/canvas-web-design` | Base canvas template and design-system guidance for generated pages. | — |
| `src` | Browser application entry point bootstrapping shell, speech providers, and agent-output dispatch. | [AI] |
| `src/adapters` | Swappable integrations connecting agent backends and voice pipelines to the frontend event bridge. | [AI] |
| `src/core` | Frontend configuration, event buses, voice-session orchestration, emotion handling, and push channels. | [AI] |
| `src/face` | Face and mascot rendering, animation, mood response, and visual performance tools. | — |
| `src/features` | Music playback, speech ducking, and speech-triggered sound effects. | — |
| `src/providers` | Browser-side STT and TTS integrations, audio capture, and playback management. | [AI] |
| `src/shell` | Agent adapter lifecycle and bridges connecting agent events and actions to frontend features. | [AI] |
| `src/ui` | Application shell UI, settings, themes, profile controls, face plugins, and visualizers. | — |
| `static` | PWA installation guide and minimal service worker assets. | [AI] |
| `static/emulators` | Bundled js-dos browser emulator distribution. | — |
| `static/voice-samples` | Utility for generating and caching speech preview clips from configured providers. | — |
| `tests` | Backend, integration, and security regression tests across APIs, services, tenancy, and provider workflows. | [AI] |
| `tests/js` | Standalone Node.js tests for frontend modules, SDKs, canvas pages, and browser interaction regressions. | [AI] |
| `tools/biz` | CLI utilities for business-feed operations, risk-transfer verification, and tenant-isolation probing. | — |
| `tools/face-mascot` | Build utilities for the optimized Three.js bundle and mascot model assets. | — |
| `website` | Docusaurus configuration and documentation navigation structure. | — |
| `website/src` | Documentation website landing page that redirects to the introduction. | — |
| `cli` | Zero-dependency Node.js CLI for setup, configuration, and Docker Compose lifecycle management. | [AI] |

## Module dependencies

```mermaid
graph LR
  m0["(root)"] --> m1["config"]
  m0["(root)"] --> m2["routes"]
  m0["(root)"] --> m3["services"]
  m0["(root)"] --> m6["profiles"]
  m2["routes"] --> m3["services"]
  m2["routes"] --> m4["services/biz"]
  m2["routes"] --> m6["profiles"]
  m2["routes"] --> m7["providers"]
  m3["services"] --> m5["services/gateways"]
  m3["services"] --> m4["services/biz"]
  m3["services"] --> m6["profiles"]
  m3["services"] --> m11["tts_providers"]
  m7["providers"] --> m8["providers/llm"]
  m7["providers"] --> m9["providers/stt"]
  m7["providers"] --> m10["providers/tts"]
  m10["providers/tts"] --> m11["tts_providers"]
  m25["plugins/example-gateway"] --> m5["services/gateways"]
  m17["default-styles"] --> m18["default-styles/src"]
  m14["default-pages"] --> m12["canvas-shared"]
  m16["default-schemas/packs"] --> m29["jb/v1"]
  m26["hub"] --> m28["hub/assets"]
  m26["hub"] --> m27["hub/_ovu"]
  m28["hub/assets"] --> m29["jb/v1"]
  m29["jb/v1"] --> m27["hub/_ovu"]
  m31["src"] --> m33["src/core"]
  m31["src"] --> m36["src/providers"]
  m31["src"] --> m32["src/adapters"]
  m31["src"] --> m37["src/shell"]
  m37["src/shell"] --> m33["src/core"]
  m37["src/shell"] --> m32["src/adapters"]
  m37["src/shell"] --> m38["src/ui"]
  m37["src/shell"] --> m35["src/features"]
  m38["src/ui"] --> m34["src/face"]
  m33["src/core"] --> m36["src/providers"]
  m24["plugins/booking"] --> m3["services"]
  m20["deploy/parakeet-stt"] --> m36["src/providers"]
  m22["deploy/supertonic"] --> m11["tts_providers"]
  m42["tests"] --> m2["routes"]
  m42["tests"] --> m3["services"]
  m43["tests/js"] --> m31["src"]
  m48["cli"] --> m0["(root)"]
  m47["website/src"] --> m46["website"]
```

_`[AI]` marks modules with AI/LLM touchpoints (prompt files, model API calls, agent logic)._
