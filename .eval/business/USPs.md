# Unique selling propositions

_Each USP is sourced to a business document (verbatim) and mapped to the components that deliver it._

## Voice-powered AI assistant

Users can talk to an LLM hands-free through a browser-based voice interface, with spoken responses.

- **Sources:**
  - `About_the_organisation.md`: "OpenVoiceUI is a voice-powered AI assistant platform and browser front end that connects to any LLM and text-to-speech provider using OpenClaw."
  - `About_the_organisation.md`: "You talk to your agent in the browser, and it answers out loud while displaying live interactive web pages, generating and playing music, and organizing saved pages on an OS-style desktop."
  - `doc.md`: "OpenVoiceUI is a voice-powered AI assistant platform for people who want to talk to an LLM hands-free."
  - `doc.md`: "It lets you connect any LLM and any text-to-speech engine behind one voice interface."
- **Delivered by:**
  - `routes/conversation::_VOICE_INSTRUCTIONS`, matched on named by the model while reading the business documents

## Provider freedom

Connect different LLMs and text-to-speech engines through one interface, and swap models and voices without rewriting the app.

- **Sources:**
  - `About_the_organisation.md`: "OpenVoiceUI is a voice-powered AI assistant platform and browser front end that connects to any LLM and text-to-speech provider using OpenClaw."
  - `doc.md`: "It lets you connect any LLM and any text-to-speech engine behind one voice interface."
  - `doc.md`: "Provider freedom: swap models and voices without rewriting the app."
- **Delivered by:**
  - `tests/test_voice_catalog::TestVoiceMismatch.test_open_engine_given_another_engines_fixed_voice_is_refused`, matched on name "engin" in TestVoiceMismatch.test_open_engine_given_another_engines_fixed_voice_is_refused; name "engine" in TestVoiceMismatch.test_open_engine_given_another_engines_fixed_voice_is_refused

## Live web canvas

The assistant can show rich, interactive results such as pages, charts, and widgets while it speaks.

- **Sources:**
  - `About_the_organisation.md`: "You talk to your agent in the browser, and it answers out loud while displaying live interactive web pages, generating and playing music, and organizing saved pages on an OS-style desktop."
  - `doc.md`: "A live web canvas shows rich results (pages, charts, widgets) while the assistant talks."
- **Delivered by:** _no linked components_

## Music generation and agent orchestration

The platform can generate music and orchestrate agents through OpenClaw.

- **Sources:**
  - `doc.md`: "It can generate music and orchestrate agents through openclaw."
- **Delivered by:**
  - `routes/suno::_action_jingle.jingle_prompt`, matched on named by the model while reading the business documents
  - `services/gateways/openclaw::_SUBAGENT_NUDGE_MSG`, matched on named by the model while reading the business documents

## Fast setup

The overview describes setup using `npx openvoiceui setup`.

- **Sources:**
  - `doc.md`: "Fast setup: `npx openvoiceui setup`."
- **Delivered by:** _no linked components_

## Open source

The overview describes OpenVoiceUI as an open-source fork of MCERQUA/OpenVoiceUI.

- **Sources:**
  - `doc.md`: "Open source (fork of MCERQUA/OpenVoiceUI), Flask backend, OpenRouter for models."
- **Delivered by:** _no linked components_

## Voice-and-display shell for an external agent

OpenVoiceUI provides a voice-and-display interface in front of an agent that runs behind a gateway; its frontend includes the microphone, speech recognition, animated face, canvas, music player, and settings/admin UI.

- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "The frontend owns the microphone, speech recognition, the animated face, the canvas iframe, the music player, and the settings/admin UI."
  - `repository/docs/ARCHITECTURE.md`: "The agent itself does *not* live in this repo — it lives behind a gateway (OpenClaw by default), and OpenVoiceUI is the voice-and-display shell in front of it."
- **Delivered by:** _no linked components_

## Agent gateway flexibility

Multiple gateways can be registered, and an agent can delegate work to another agent.

- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "Multiple gateways can be registered at once, and `ask()` lets one agent delegate to another."
- **Delivered by:**
  - `services/gateways/openclaw::_SUBAGENT_NUDGE_MSG`, matched on named by the model while reading the business documents

## Extensible plugin capabilities

Plugins can add routes and assets, contribute profiles and knowledge files, and turn a plugin page into a canvas page.

- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "It scans `PLUGIN_DIR`, reads each `plugin.json`, and:"
  - `repository/docs/ARCHITECTURE.md`: "**Routes** — for each entry in `routes[]` (`{module, blueprint, prefix}`), it imports the module by file path and calls `app.register_blueprint(bp)` using the named blueprint object."
  - `repository/docs/ARCHITECTURE.md`: "**Faces** — if `faces[]` is present, it registers a static blueprint serving the whole plugin directory at `/plugins/<id>/`."
  - `repository/docs/ARCHITECTURE.md`: "**Profiles** — copies each `profiles[]` file into the runtime profiles dir if absent."
  - `repository/docs/ARCHITECTURE.md`: "**Lore** — copies knowledge files declared under `lore` into the agent workspace (if writable) so the agent can read them, namespaced by plugin id."
  - `repository/docs/ARCHITECTURE.md`: "**A plugin page becomes a canvas page** by the copy-plus-manifest step in (2) — after that it is an ordinary canvas page, served at `/pages/<name>.html`, listed in the manifest, and addressable by the agent."
- **Delivered by:**
  - `services/plugins::services/plugins.py`, matched on name "PLUGIN_DIR" in the code of services/plugins.py

## Canvas page creation and history

Canvas pages can be created, updated, and displayed; previous versions can be listed, previewed, and restored.

- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "**Creation:** `POST /api/canvas/pages`; `POST /api/canvas/update`; `POST /api/canvas/show` to display one."
  - `repository/docs/ARCHITECTURE.md`: "**Versioning:** `services/canvas_versioning.py` snapshots previous content into a `.versions/` subdirectory on every write regardless of source, exposed via `/api/canvas/versions/<page_id>` (list, preview, restore)."
- **Delivered by:**
  - `routes/canvas::restore_page_version`, matched on name "restore" in restore_page_version; name "version" in restore_page_version; description "previou" in its description; +11 more

## Persistent canvas page data

Canvas pages can store server-side JSON data, with updates merged to preserve existing values.

- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "**Page data:** `GET/POST /api/canvas/data/<filename>` gives a page server-side JSON persistence, with a merge that preserves existing values."
- **Delivered by:**
  - `routes/canvas::_ovu_merge_preserve`, matched on name "preserve" in _ovu_merge_preserve; name "merge" in _ovu_merge_preserve; endpoint "data" in route:/api/canvas/data/*; +9 more

## Configure an agent through one profile

A profile brings together the agent’s model provider, voice, speech recognition, enabled UI features, startup message, and session management.

- **Sources:**
  - `repository/docs/customization/profiles.md`: "Profiles are the single source of truth for agent behavior in OpenVoiceUI."
  - `repository/docs/customization/profiles.md`: "A profile controls everything: which LLM provider answers questions, what voice the agent speaks with, how speech recognition works, which UI features are enabled, what the agent says on startup, and how sessions are managed."
- **Delivered by:** _no linked components_

## Switch agent behavior by changing the active profile

Only one profile is active at a time; switching profiles changes the agent personality, and an API activation persists across container restarts.

- **Sources:**
  - `repository/docs/customization/profiles.md`: "One profile is active at a time, and switching profiles changes the entire agent personality instantly."
  - `repository/docs/customization/profiles.md`: "When a profile is activated via the API, the selection is persisted to disk so it survives container restarts."
- **Delivered by:** _no linked components_

## Configurable agent profiles

Profiles support different agent configurations, including music-focused, text-only, and public-facing agents.

- **Sources:**
  - `repository/docs/customization/profiles.md`: "A music-focused agent with soundboard and music generation enabled:"
  - `repository/docs/customization/profiles.md`: "A text-only agent that never speaks -- canvas output only."
  - `repository/docs/customization/profiles.md`: "A public-facing agent with wake word required and camera-based face recognition:"
- **Not in the sources:** The quotes describe these agent configurations but do not say that profiles support them.
- **Delivered by:** _no linked components_

## Extensible canvas pages

Canvas pages run inside an iframe and can use the full OpenVoiceUI API.

- **Sources:**
  - `repository/docs/extending/building-canvas-pages.md`: "Canvas pages are single-file HTML documents that run inside an iframe in the OpenVoiceUI interface. They can use the full OpenVoiceUI API and are the primary way the AI delivers visual output."
- **Delivered by:** _no linked components_

## Extend OpenVoiceUI with plugins

Add AI faces, canvas pages, and server routes without modifying core application code.

- **Sources:**
  - `repository/docs/extending/plugin-system.md`: "OpenVoiceUI has a plugin system that lets you add new AI faces, canvas pages, and server routes without modifying core application code."
- **Delivered by:** _no linked components_

## Add or remove plugins without a Docker rebuild

Plugin changes require a container restart, but not a Docker rebuild.

- **Sources:**
  - `repository/docs/extending/plugin-system.md`: "No Docker rebuild is required to add or remove plugins -- just drop the directory in place and restart the container."
- **Delivered by:** _no linked components_

## Responsive admin dashboard for product control

A mobile-responsive dashboard provides control over agents, content, providers, and system health.

- **Sources:**
  - `repository/docs/features/admin-dashboard.md`: "Access the admin dashboard at **localhost:5001/admin**. It's mobile-responsive and provides full control over agents, content, providers, and system health."
- **Delivered by:**
  - `src/admin.html::SrcAdminPage`, matched on named by the model while reading the business documents

## Visual workspace alongside voice conversations

The canvas displays full-screen, interactive HTML pages in an iframe alongside the voice conversation interface.

- **Sources:**
  - `repository/docs/features/canvas-system.md`: "It renders full-screen, interactive HTML pages inside an iframe alongside the voice conversation interface."
- **Delivered by:** _no linked components_

## AI-created interactive pages

The AI agent can create canvas pages such as dashboards, tools, data visualizations, games, and forms.

- **Sources:**
  - `repository/docs/features/canvas-system.md`: "Any page the AI agent creates -- dashboards, tools, data visualizations, games, forms -- is a canvas page."
  - `repository/docs/features/canvas-system.md`: "The AI agent creates canvas pages through the conversation flow:"
  - `repository/docs/features/canvas-system.md`: "The agent generates a complete HTML document."
- **Delivered by:** _no linked components_

## Direct path from HTML to a working page

Canvas pages are single-file HTML documents; the server saves the agent-generated HTML and the iframe displays it immediately, without a build step or framework requirement.

- **Sources:**
  - `repository/docs/features/canvas-system.md`: "Pages are single-file HTML documents stored on the server filesystem."
  - `repository/docs/features/canvas-system.md`: "There is no build step, no framework requirement, and no compilation."
  - `repository/docs/features/canvas-system.md`: "The agent writes HTML, the server saves it, and the iframe displays it immediately."
- **Delivered by:** _no linked components_

## Quickly turn a need into a tool

The canvas is described as the fastest path from needing a tool to having a working, interactive application.

- **Sources:**
  - `repository/docs/features/canvas-system.md`: "This makes the canvas the fastest path from "I need a tool" to a working, interactive application."
- **Delivered by:** _no linked components_

## Canvas page helpers

Canvas pages receive built-in helpers for navigation, sending text to the voice agent, and making authenticated API requests.

- **Sources:**
  - `repository/docs/features/canvas-system.md`: "**`nav(page)`:** Navigate to another canvas page from within a page."
  - `repository/docs/features/canvas-system.md`: "**`speak(text)`:** Send text to the voice agent from within a page."
  - `repository/docs/features/canvas-system.md`: "**`authFetch(url, opts)`:** A `fetch()` wrapper that automatically attaches the Clerk JWT token."
- **Delivered by:**
  - `routes/conversation::_VOICE_INSTRUCTIONS`, matched on named by the model while reading the business documents

## Page-specific data persistence

Canvas pages can read and write JSON files for page-specific state; reads return an empty object when a file does not exist.

- **Sources:**
  - `repository/docs/features/canvas-system.md`: "**`/api/canvas/data/<name>.json`** -- Read/write JSON data files from `canvas-pages/_data/`."
  - `repository/docs/features/canvas-system.md`: "This is the recommended way to persist page-specific state."
  - `repository/docs/features/canvas-system.md`: "`GET` returns `{}` if the file does not exist yet (graceful empty state)."
  - `repository/docs/features/canvas-system.md`: "`POST` writes JSON data."
- **Delivered by:** _no linked components_

## Canvas page version history

Pages can list and preview saved versions, then restore a page to a previous version.

- **Sources:**
  - `repository/docs/features/canvas-system.md`: "`GET` | `/api/canvas/versions/<page_id>` | List all saved versions of a page (newest first)"
  - `repository/docs/features/canvas-system.md`: "`GET` | `/api/canvas/versions/<page_id>/<timestamp>` | Preview a specific version's HTML content"
  - `repository/docs/features/canvas-system.md`: "`POST` | `/api/canvas/versions/<page_id>/<timestamp>/restore` | Restore a page to a previous version"
- **Delivered by:** _no linked components_

## Windowed desktop for canvas pages

An OS-style desktop presents multiple canvas pages in a familiar windowed environment.

- **Sources:**
  - `repository/docs/features/desktop-interface.md`: "OpenVoiceUI includes a desktop OS-style interface rendered as a canvas page. It provides a familiar windowed environment for managing multiple canvas pages simultaneously."
  - `repository/docs/features/desktop-interface.md`: "It provides a familiar windowed environment for managing multiple canvas pages simultaneously."
- **Delivered by:**
  - `default-pages/desktop.html::DefaultPagesDesktopPage`, matched on named by the model while reading the business documents

## Expressive, extensible animated faces

Voice-interface faces react to speech, moods, and audio levels, and can be extended through plugins.

- **Sources:**
  - `repository/docs/features/faces.md`: "OpenVoiceUI displays an animated face/avatar in the voice interface that reacts to speech, moods, and audio levels. The face system is fully extensible through plugins."
  - `repository/docs/features/faces.md`: "The face system is fully extensible through plugins."
- **Delivered by:** _no linked components_

## AI image generation and editing

Generate images from text prompts or edit existing images using Google Gemini; HuggingFace Inference API models are also supported.

- **Sources:**
  - `repository/docs/features/image-generation.md`: "OpenVoiceUI generates images server-side using Google Gemini and HuggingFace Inference API. API keys stay on the server — the browser never sees them. All generated images are saved to the server immediately."
  - `repository/docs/features/image-generation.md`: "The `images` array accepts base64-encoded images for image-to-image editing (Gemini only)."
- **Not in the sources:** The quotes do not specify that images can be generated from text prompts.
- **Delivered by:**
  - `routes/image_gen::_generate_gemini`, matched on name "gemini" in _generate_gemini; name "generate" in _generate_gemini; endpoint "saved" in route:/api/image-gen/saved; +17 more
  - `default-pages/ai-image-creator.html::DefaultPagesAiImageCreatorPage`, matched on named by the model while reading the business documents

## Saved image designs

Generated images are saved on the server, and the AI Image Creator canvas lets users browse, name, and manage saved designs.

- **Sources:**
  - `repository/docs/features/image-generation.md`: "All generated images are saved to the server immediately."
  - `repository/docs/features/image-generation.md`: "The AI Image Creator canvas page provides a visual UI for browsing, naming, and managing saved designs."
  - `repository/docs/features/image-generation.md`: "Images are saved to the server filesystem before the response is returned."
- **Delivered by:**
  - `routes/image_gen::get_saved_designs`, matched on name "design" in get_saved_designs; name "saved" in get_saved_designs; route "image" in /api/image-gen/saved; +15 more
  - `routes/image_gen::delete_saved_design`, matched on name "design" in delete_saved_design; name "saved" in delete_saved_design; route "image" in /api/image-gen/saved; +14 more
  - `routes/image_gen::save_design`, matched on name "design" in save_design; route "saved" in /api/image-gen/saved; route "image" in /api/image-gen/saved; +15 more
  - `default-pages/ai-image-creator.html::DefaultPagesAiImageCreatorPage`, matched on name "creator" in DefaultPagesAiImageCreatorPage; name "image" in DefaultPagesAiImageCreatorPage; module "imag" in module default-pages; +7 more

## Server-side API key handling

Image-generation API keys stay on the server and are not exposed to the browser.

- **Sources:**
  - `repository/docs/features/image-generation.md`: "OpenVoiceUI generates images server-side using Google Gemini and HuggingFace Inference API. API keys stay on the server — the browser never sees them. All generated images are saved to the server immediately."
  - `repository/docs/features/image-generation.md`: "API keys stay on the server — the browser never sees them."
- **Delivered by:**
  - `routes/image_gen::_generate_imagen`, matched on name "imag" in _generate_imagen; endpoint "saved" in route:/api/image-gen/saved; module "gemini" in module routes; +12 more
  - `default-pages/ai-image-creator.html::DefaultPagesAiImageCreatorPage`, matched on named by the model while reading the business documents

## Voice-controlled music

The agent can play, stop, skip, and generate music through voice commands, alongside a built-in player and playlists.

- **Sources:**
  - `repository/docs/features/music-system.md`: "OpenVoiceUI includes a full music system with two playlists, a built-in player, and AI music generation via Suno. The agent can play, stop, skip, and generate music entirely through voice commands."
  - `repository/docs/features/music-system.md`: "The agent can play, stop, skip, and generate music entirely through voice commands."
- **Delivered by:** _no linked components_

## AI music generation with Suno

Users can generate AI songs through the Suno integration.

- **Sources:**
  - `repository/docs/features/music-system.md`: "OpenVoiceUI includes a full music system with two playlists, a built-in player, and AI music generation via Suno. The agent can play, stop, skip, and generate music entirely through voice commands."
  - `repository/docs/features/music-system.md`: "OpenVoiceUI integrates with the [Suno API](https://sunoapi.org) for AI music generation."
  - `repository/docs/features/music-system.md`: "The agent triggers generation with a tag in its response, and the system handles the entire async flow."
- **Delivered by:**
  - `routes/conversation::_conversation_inner._suno_prefix`, matched on named by the model while reading the business documents
  - `routes/suno::_action_jingle.jingle_prompt`, matched on named by the model while reading the business documents

## OAuth-based one-click connectors

Clients authorize outside services through a Connect button instead of finding and pasting a key.

- **Sources:**
  - `repository/docs/features/one-click-connectors.md`: "Admin → **Connectors** is a card per outside service with one **Connect** button (OAuth). The client signs in with the service and approves access. Nobody finds or pastes a key. Admin → **Connections**, the key-pasting list, stays as the fallback."
  - `repository/docs/features/one-click-connectors.md`: "The client signs in with the service and approves access."
  - `repository/docs/features/one-click-connectors.md`: "Nobody finds or pastes a key."
- **Delivered by:**
  - `tests/test_vault_connectors::TestOAuth.test_supabase_authorize_url_relay_pkce_no_scope`, matched on name "authorize" in TestOAuth.test_supabase_authorize_url_relay_pkce_no_scope; name "auth" in TestOAuth.test_supabase_authorize_url_relay_pkce_no_scope; path "connector" in tests/test_vault_connectors

## Automatic Supabase credential setup

Users choose their Supabase project and its keys are filled into the existing credential.

- **Sources:**
  - `repository/docs/features/one-click-connectors.md`: "`supabase_connect` | Supabase | lists the orgs and projects the user granted; the user picks the project their app uses; fills the existing `supabase` credential (`url`, `anon_key`, `service_role_key`) from the Management API | `SUPABASE_OAUTH_CLIENT_ID` / `_SECRET`"
  - `repository/docs/features/one-click-connectors.md`: "**Picker**: `GET /v1/organizations`, `GET /v1/projects` (plus `GET /v1/profile` for the email, best effort)."
  - `repository/docs/features/one-click-connectors.md`: "**Fill**: `GET /v1/projects/{ref}/api-keys?reveal=true`."
  - `repository/docs/features/one-click-connectors.md`: "The keys are validated (below) before saving, and the save goes through `set_credential`, so they sync to `.openclaw.env` and openclaw restarts exactly as with a paste."
- **Delivered by:**
  - `services/vault::set_credential`, matched on name "set_credential" in services/vault.py
  - `routes/vault::supabase_select`, matched on name "supabase" in supabase_select; description "management" in its description; endpoint "oauth" in route:/api/vault/oauth/callback/*; +38 more
  - `routes/vault::supabase_projects`, matched on name "supabase" in supabase_projects; name "project" in supabase_projects; description "organization" in its description; +35 more

## Credential checks with clear status

Supabase credentials are checked before saving, and the interface distinguishes working, rejected, unverified, and unchecked credentials.

- **Sources:**
  - `repository/docs/features/one-click-connectors.md`: "Every save of the `supabase` credential is checked against the project in box 1."
  - `repository/docs/features/one-click-connectors.md`: "service key: `GET <url>/rest/v1/` with `apikey` → 200 | **pass**"
  - `repository/docs/features/one-click-connectors.md`: "anon key: `GET <url>/auth/v1/settings` with `apikey` → 200 | **pass**"
  - `repository/docs/features/one-click-connectors.md`: "A **fail** is not saved."
  - `repository/docs/features/one-click-connectors.md`: "The card shows *Working* / *Rejected by provider* / *Saved, not verified* / *Saved, not checked yet*, and never plain "Connected", for a credential that has a validator."
- **Delivered by:**
  - `tests/test_vault_connectors::TestPastePath.test_partial_save_is_checked_against_the_saved_url`, matched on name "saved" in TestPastePath.test_partial_save_is_checked_against_the_saved_url; name "save" in TestPastePath.test_partial_save_is_checked_against_the_saved_url; name "url" in TestPastePath.test_partial_save_is_checked_against_the_saved_url; +1 more
  - `tests/test_vault_connectors::TestSupabaseValidation.test_invalid_api_key_401_is_a_plain_words_fail`, matched on name "plain" in TestSupabaseValidation.test_invalid_api_key_401_is_a_plain_words_fail; name "supabase" in TestSupabaseValidation.test_invalid_api_key_401_is_a_plain_words_fail; name "fail" in TestSupabaseValidation.test_invalid_api_key_401_is_a_plain_words_fail

## Multiple voice interaction modes

Users can choose continuous listening, push-to-talk, or passive wake-word listening, with modes selectable per profile or at runtime.

- **Sources:**
  - `repository/docs/features/voice-stt-flow.md`: "OpenVoiceUI supports three input modes, selectable per-profile or toggled at runtime:"
  - `repository/docs/features/voice-stt-flow.md`: "STT runs continuously, transcribing everything the user says."
  - `repository/docs/features/voice-stt-flow.md`: "The user holds a button to speak, releases to send."
  - `repository/docs/features/voice-stt-flow.md`: "A passive listening mode that waits for a trigger phrase before starting a full conversation:"
- **Delivered by:**
  - `src/providers/WebSpeechSTT::WakeWordDetector`, matched on name "wake" in WakeWordDetector; name "word" in WakeWordDetector; module "continuou" in module src/providers; +16 more

## A choice of speech-to-text backends

Users can select among browser-native, cloud, and local speech-to-text backends on a per-profile basis.

- **Sources:**
  - `repository/docs/features/voice-stt-flow.md`: "OpenVoiceUI supports multiple STT backends."
  - `repository/docs/features/voice-stt-flow.md`: "The provider is selected per-profile."
  - `repository/docs/features/voice-stt-flow.md`: "`webspeech` | Browser-native (Chrome Web Speech API) | None | Free, no setup. Default. Chrome/Edge only."
  - `repository/docs/features/voice-stt-flow.md`: "`deepgram` | Cloud API (batch) | `DEEPGRAM_API_KEY` | Accurate, handles accents well"
  - `repository/docs/features/voice-stt-flow.md`: "`deepgram-streaming` | Cloud API (WebSocket) | `DEEPGRAM_API_KEY` | Real-time streaming, lowest latency"
  - `repository/docs/features/voice-stt-flow.md`: "`groq` | Cloud API (Whisper) | `GROQ_API_KEY` | Fast cloud transcription via Groq"
  - `repository/docs/features/voice-stt-flow.md`: "`whisper` | Local model | None | On-device, requires `whisper` Python package"
- **Delivered by:**
  - `providers/stt/whisper_provider::WhisperProvider._load_model`, matched on name "whisp" in WhisperProvider._load_model; name "model" in WhisperProvider._load_model; module "webspeech" in module providers/stt; +12 more
  - `providers/stt/webspeech_provider::WebSpeechProvider.transcribe`, matched on path "webspeech" in providers/stt/webspeech_provider; name "web" in WebSpeechProvider.transcribe; name "speech" in WebSpeechProvider.transcribe; +12 more
  - `src/app::GroqWhisperSTT`, matched on name "whisp" in GroqWhisperSTT; name "groq" in GroqWhisperSTT; name "stt" in GroqWhisperSTT; +9 more

## Adjustable turn-taking for continuous speech

The silence timeout is configurable per profile, allowing users to adjust how long the system waits after speech before sending it.

- **Sources:**
  - `repository/docs/features/voice-stt-flow.md`: "Silence detection is the mechanism that decides when the user has finished speaking in continuous mode."
  - `repository/docs/features/voice-stt-flow.md`: "It works by accumulating text across multiple Chrome `SpeechRecognition` results and sending only after a period of silence."
  - `repository/docs/features/voice-stt-flow.md`: "The silence timeout is configurable per-profile:"
  - `repository/docs/features/voice-stt-flow.md`: "`silence_timeout_ms` | int or null | `null` (3500ms) | Silence delay before sending to AI"
- **Delivered by:**
  - `profiles/manager::STTConfig`, matched on name "silence_timeout_ms" in the code of profiles/manager.py
  - `src/app::init`, matched on name "silence_timeout_ms" in the code of src/app.js

## LLM provider choice

OpenVoiceUI conversations can use a configured LLM provider, with the OpenClaw gateway routing requests to that provider.

- **Sources:**
  - `repository/docs/getting-started/configuration.md`: "OpenVoiceUI needs at least one LLM provider to power conversations."
  - `repository/docs/getting-started/configuration.md`: "The AI gateway (OpenClaw) routes requests to whichever provider you configure."
  - `repository/docs/getting-started/configuration.md`: "Groq (Llama, Qwen) | `GROQ_API_KEY` | [console.groq.com](https://console.groq.com)"
  - `repository/docs/getting-started/configuration.md`: "Z.AI (GLM-5-turbo) | Set via OpenClaw config | [z.ai](https://z.ai)"
  - `repository/docs/getting-started/configuration.md`: "OpenAI (GPT-4o) | `OPENAI_API_KEY` | [platform.openai.com](https://platform.openai.com)"
  - `repository/docs/getting-started/configuration.md`: "Anthropic (Claude) | `ANTHROPIC_API_KEY` | [console.anthropic.com](https://console.anthropic.com)"
- **Delivered by:**
  - `services/gateways/openclaw::OpenClawGateway.configure`, matched on name "configure" in OpenClawGateway.configure; name "claw" in OpenClawGateway.configure; name "gateway" in OpenClawGateway.configure; +15 more
  - `routes/conversation::_VOICE_INSTRUCTIONS`, matched on named by the model while reading the business documents

## Built-in local text-to-speech

Supertonic local TTS is included with Docker Compose, needs no API key, and is the default fallback when no cloud TTS is configured.

- **Sources:**
  - `repository/docs/getting-started/configuration.md`: "`SUPERTONIC_API_URL` | Supertonic (local) | Override only if running Supertonic elsewhere. Ships with Docker Compose -- no config needed."
  - `repository/docs/getting-started/configuration.md`: "Supertonic (local TTS) is included in the Docker Compose stack and works without any API key."
  - `repository/docs/getting-started/configuration.md`: "It is the default fallback when no cloud TTS is configured."
- **Delivered by:**
  - `tts_providers/supertonic_provider::SupertonicProvider.__init__`, matched on name "SUPERTONIC_API_URL" in the code of tts_providers/supertonic_provider.py

## Voice cloning and expressive TTS options

The configuration supports Qwen3-TTS voice cloning via fal.ai, ElevenLabs instant voice cloning, and Hume EVI emotion-aware, expressive TTS.

- **Sources:**
  - `repository/docs/getting-started/configuration.md`: "`FAL_KEY` | Qwen3-TTS (fal.ai) | Voice cloning via fal.ai."
  - `repository/docs/getting-started/configuration.md`: "`ELEVENLABS_API_KEY` | ElevenLabs | Premium TTS with instant voice cloning and 29 languages."
  - `repository/docs/getting-started/configuration.md`: "`HUME_API_KEY` | Hume EVI | Emotion-aware, expressive TTS."
- **Delivered by:**
  - `server::get_hume_token`, matched on name "HUME_API_KEY" in the code of server.py
  - `tts_providers/hume_provider::HumeProvider.__init__`, matched on name "HUME_API_KEY" in the code of tts_providers/hume_provider.py
  - `tts_providers/elevenlabs_provider::ElevenLabsProvider.clone_voice`, matched on name "elev" in ElevenLabsProvider.clone_voice; name "lab" in ElevenLabsProvider.clone_voice; description "instant" in its description; +8 more

## AI music generation

Suno can be enabled for AI music generation.

- **Sources:**
  - `repository/docs/getting-started/configuration.md`: "`SUNO_API_KEY` | Enables AI music generation via Suno."
  - `repository/docs/reference/api.md`: "[Suno](#suno-ai-song-generation) | `/api/suno` | AI music generation"
- **Delivered by:**
  - `routes/suno::_action_jingle.jingle_prompt`, matched on named by the model while reading the business documents

## Image analysis

Google Gemini can be enabled for screenshot and image analysis.

- **Sources:**
  - `repository/docs/getting-started/configuration.md`: "`GEMINI_API_KEY` | Enables screenshot and image analysis via Google Gemini. [Get key](https://aistudio.google.com/app/apikey)."
- **Delivered by:**
  - `routes/vision::_call_vision_via_claude.vision_prompt`, matched on named by the model while reading the business documents

## Hands-free voice AI

OpenVoiceUI is presented as a hands-free, AI-controlled computer: users speak instead of using a mouse, keyboard, or chat-box prompts.

- **Sources:**
  - `repository/docs/intro.md`: "**The open-source voice AI that actually does work.**"
  - `repository/docs/intro.md`: "OpenVoiceUI is a hands-free, AI-controlled computer."
  - `repository/docs/intro.md`: "No mouse, no keyboard, no typing prompts into a chat box."
- **Delivered by:** _no linked components_

## Creates and operates things by voice

The AI agent can build and display apps during a conversation, switch projects by voice, generate music, delegate work to parallel sub-agents, and remember across sessions.

- **Sources:**
  - `repository/docs/intro.md`: "The AI agent can build and display apps mid-conversation, switch between projects with a voice command, generate music on the fly, delegate work to parallel sub-agents, and remember everything across sessions."
- **Delivered by:** _no linked components_

## Live-rendered creations

Apps, dashboards, games, and websites are rendered in real time while the user watches.

- **Sources:**
  - `repository/docs/intro.md`: "Install, open `localhost:5001`, say *"build me a dashboard"*, and watch it render live."
  - `repository/docs/intro.md`: "Live web apps, dashboards, games, full websites — rendered in real time while you watch."
- **Delivered by:** _no linked components_

## Open and extensible

OpenVoiceUI is MIT-licensed and free, and supports extensions such as plugins, canvas pages, custom faces, and connections to LLM providers.

- **Sources:**
  - `repository/docs/intro.md`: "MIT licensed, forever free."
  - `repository/docs/intro.md`: "OpenVoiceUI is built to be extended."
  - `repository/docs/intro.md`: "Build [plugins](/extending/plugin-system), [canvas pages](/extending/building-canvas-pages), [custom faces](/extending/building-face-plugins), or connect any LLM provider."
- **Delivered by:** _no linked components_

## Planned: Planned employee canvas portal

Planned: A lightweight, per-tenant portal would let employees use assigned canvas pages without exposing the full voice-agent dashboard or other OVU features.

- **Sources:**
  - `repository/docs/jambot/canvas-employee-portal-spec.md`: "**Status:** PLANNED — ready for development **Origin:** Mike SMS 2026-07-30 — tenants want to give employees access to specific canvas pages without exposing the full OVU voice agent dashboard."
  - `repository/docs/jambot/canvas-employee-portal-spec.md`: "They want employees to use these pages day-to-day, but employees should NOT have access to the voice agent, the admin panel, AI conversation history, or any other OVU features."
  - `repository/docs/jambot/canvas-employee-portal-spec.md`: "A lightweight Canvas Portal at `/portal` (per-tenant subdomain) with:"
- **Delivered by:** _no linked components_

## Live browser sessions with tab control

Users can follow a live screencast that tracks the active tab, while tabs can be opened, switched, and closed.

- **Sources:**
  - `repository/docs/jambot/co-browsing-system-overview.md`: "**Verified live 2026-07-19:** new_tab→2 tabs (Example Domain + IANA), switch_tab(0), close_tab(1)→1 tab; screencast delivered frames after a tab switch (follows active); a page download was captured and OVU pulled a real 131-byte file into `test-dev`'s uploads with the browse container having no `/mnt/clients` mount."
- **Delivered by:**
  - `deploy/browse-service/server::BrowseService.new_tab`, matched on name "new_tab" in the code of deploy/browse-service/server.py
  - `deploy/browse-service/server::BrowseService.do_action`, matched on name "new_tab" in the code of deploy/browse-service/server.py
  - `deploy/browse-service/server::BrowseService.switch_tab`, matched on name "switch_tab" in the code of deploy/browse-service/server.py; name "tab" in BrowseService.switch_tab; name "switch" in BrowseService.switch_tab; +6 more
  - `deploy/browse-service/server::BrowseService.close_tab`, matched on name "close_tab" in the code of deploy/browse-service/server.py; name "close" in BrowseService.close_tab; name "tab" in BrowseService.close_tab; +6 more
  - `deploy/browse-service/server::BrowseService.start_screencast`, matched on name "screencast" in BrowseService.start_screencast; name "browse" in BrowseService.start_screencast; module "live" in module deploy/browse-service; +3 more

## Captured browser downloads

A downloaded page file can be captured from the browser session and delivered to the user's uploads.

- **Sources:**
  - `repository/docs/jambot/co-browsing-system-overview.md`: "**Verified live 2026-07-19:** new_tab→2 tabs (Example Domain + IANA), switch_tab(0), close_tab(1)→1 tab; screencast delivered frames after a tab switch (follows active); a page download was captured and OVU pulled a real 131-byte file into `test-dev`'s uploads with the browse container having no `/mnt/clients` mount."
- **Delivered by:**
  - `routes/browse::browse_download`, matched on name "download" in browse_download; name "browse" in browse_download; description "pull" in its description; +17 more

## Zero-install live co-browsing

Users can watch the agent browse in a live stream without installing an extension, including from a phone; streaming frames avoids sites’ iframe frame-blocking.

- **Sources:**
  - `repository/docs/jambot/co-browsing-system-overview.md`: "Server-side co-browsing: a headless Chromium runs **on the VPS**, the agent drives it, and the user watches a **live video stream** of it inside a canvas page — voice stays active throughout."
  - `repository/docs/jambot/co-browsing-system-overview.md`: "Because it streams frames (CDP screencast) instead of embedding the site, `X-Frame-Options`/CSP frame-blocking (which kills `[CANVAS_URL:]` on Amazon/Google/Facebook/etc.) does not apply."
  - `repository/docs/jambot/co-browsing-system-overview.md`: "Co-browsing is the only lane that is both **zero-install for the user** (works from a phone) and **immune to frame-blocking**."
- **Delivered by:**
  - `deploy/browse-service/server::BrowseService.start_screencast`, matched on name "screencast" in BrowseService.start_screencast; name "browse" in BrowseService.start_screencast; module "chromium" in module deploy/browse-service; +8 more
  - `deploy/browse-service/server::BrowseService.stop_screencast`, matched on name "screencast" in BrowseService.stop_screencast; name "browse" in BrowseService.stop_screencast; module "chromium" in module deploy/browse-service; +8 more

## User and agent share the same browser

Users can click, type, and scroll in the live view while the agent sees the results on its next turn.

- **Sources:**
  - `repository/docs/jambot/co-browsing-system-overview.md`: "**Goal:** the human can click/type/scroll into the live view; the agent sees the result."
  - `repository/docs/jambot/co-browsing-system-overview.md`: "**Result:** agent and user share one browser."
  - `repository/docs/jambot/co-browsing-system-overview.md`: "Agent drives via `[BROWSE_ACTION]`; user clicks/types/scrolls directly in the stream; both see the same live view; the agent picks up whatever the user did on its next turn."
- **Delivered by:**
  - `src/app::ClawdBotMode`, matched on name "BROWSE_ACTION" in the code of src/app.js

## Captured downloads reach tenant uploads

Downloads from browsed pages are staged and then saved into the tenant’s uploads for the agent to report to the user.

- **Sources:**
  - `repository/docs/jambot/co-browsing-system-overview.md`: "**Download capture** — `accept_downloads=True`; a page download is auto-saved to a **container-local** per-tenant staging dir and `last_download` is recorded."
  - `repository/docs/jambot/co-browsing-system-overview.md`: "OVU (the per-tenant trust boundary) pulls the file via `/api/browse/download` → `/session/download` (path-guarded stream) and writes it into the tenant's real uploads, returning `/uploads/<name>`."
  - `repository/docs/jambot/co-browsing-system-overview.md`: "The agent sees `download: <file>` in `[BROWSE_STATE]` and tells the user it's saved."
- **Delivered by:**
  - `deploy/browse-service/server::BrowseService.start_session`, matched on name "accept_downloads" in the code of deploy/browse-service/server.py
  - `deploy/browse-service/server::Session.__init__`, matched on name "last_download" in the code of deploy/browse-service/server.py
  - `deploy/browse-service/server::BrowseService._save_download`, matched on name "last_download" in the code of deploy/browse-service/server.py
  - `routes/browse::get_browse_state`, matched on name "last_download" in the code of routes/browse.py

## One tool surface for different voice-agent protocols

A single catalog generates tool definitions for realtime function calling, marker-based text-streaming agents, and system prompts, so both agent classes can use the same tools.

- **Sources:**
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "Two agent classes need the same tool surface but speak different protocols:"
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "The bus fixes that with **one catalog and three generated projections**, so both classes drive the same tools off the same definitions."
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "**`tools[]`** — OpenAI-Realtime-shaped function definitions for `session.update` (Grok, OpenAI Realtime; Hume's tool format derives from the same objects)."
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "**Marker regexes** — the `[CANVAS:x]` family, so text-streaming agents keep working **unchanged**."
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "**Prompt docs** — the "here are your tools" block injected into a system prompt for brains without native function calling."
- **Delivered by:**
  - `services/tool_catalog::ToolCatalog.prompt_docs`, matched on name "doc" in ToolCatalog.prompt_docs; description "native" in its description; name "prompt" in ToolCatalog.prompt_docs; +23 more
  - `services/tool_catalog::ToolDef.to_realtime`, matched on name "realtime" in ToolDef.to_realtime; name "tool" in ToolDef.to_realtime; description "shap" in its description; +22 more
  - `services/tool_catalog::ToolCatalog.realtime_tools`, matched on name "realtime" in ToolCatalog.realtime_tools; name "catalog" in ToolCatalog.realtime_tools; name "tool" in ToolCatalog.realtime_tools; +21 more
  - `routes/conversation::_VOICE_INSTRUCTIONS`, matched on named by the model while reading the business documents

## Asynchronous work keeps conversations moving

Long-running tools can dispatch a job, return a job ID, and push the outcome to the agent so the conversation can continue while the work runs. Job state stays server-side and survives a page reload.

- **Sources:**
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "`server_async` | Long-running — image gen, song gen, **`code_task`** | `{job_id, status: "dispatched"}` then a push"
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "A voice agent must **not** block for four minutes while a CLI agent builds something."
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "It dispatches, says "on it," keeps the conversation alive, and gets told the outcome when it lands."
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "It is wrong here: the browser tab may be mid-conversation, the agent needs to be *interrupted* with news, and per root `CLAUDE.md` no job state may live in the browser."
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "Push keeps the job state entirely server-side, which is also what makes the result survive a page reload."
- **Delivered by:**
  - `routes/tools::invoke`, matched on name "server_async" in the code of routes/tools.py
  - `services/tool_jobs::services/tool_jobs.py`, matched on name "server_async" in the code of services/tool_jobs.py
  - `routes/conversation::_VOICE_INSTRUCTIONS`, matched on named by the model while reading the business documents

## Planned: Drop-in 3D avatar face

A proposed face plugin would render an animated 3D avatar using the existing face API, without requiring changes to core OpenVoiceUI.

- **Sources:**
  - `repository/docs/plans/3d-avatar-face-plugin.md`: "Plan: 3D Avatar Face Plugin for OpenVoiceUI"
  - `repository/docs/plans/3d-avatar-face-plugin.md`: "Add a `talkinghead-3d` face option to OpenVoiceUI that renders a fully animated 3D avatar driven by the existing postMessage face API (amplitude, mood, state)."
  - `repository/docs/plans/3d-avatar-face-plugin.md`: "Works as a drop-in face plugin — no changes to core OVU required."
- **Delivered by:** _no linked components_

## Planned: Tenant-specific avatars

The plan proposes allowing each tenant to select an avatar file, with a default fallback.

- **Sources:**
  - `repository/docs/plans/3d-avatar-face-plugin.md`: "**Goal:** Each tenant can have their own avatar file; fallback to a default."
- **Delivered by:** _no linked components_

## Agent-triggered UI actions

OpenVoiceUI agents can use bracket tags in their responses to trigger frontend actions, including canvas controls, media playback, mood changes, session actions, and interactions with pages loaded in the canvas.

- **Sources:**
  - `repository/docs/reference/agent-tags.md`: "OpenVoiceUI uses bracket tags (`[TAG:value]`) in agent responses to trigger actions in the UI. The agent includes these tags in its text output, and the frontend strips them before displaying the response and executes the corresponding action."
  - `repository/docs/reference/agent-tags.md`: "`[CANVAS:page-id]` | Open a canvas page by ID in the iframe"
  - `repository/docs/reference/agent-tags.md`: "`[MUSIC_PLAY]` | Play a random track from the library"
  - `repository/docs/reference/agent-tags.md`: "`[SUNO_GENERATE:description]` | Generate an AI song via Suno (~45 seconds)"
  - `repository/docs/reference/agent-tags.md`: "`[MOOD:neutral]` | Set face to neutral expression"
  - `repository/docs/reference/agent-tags.md`: "`[SLEEP]` | End the conversation and return to wake-word mode"
  - `repository/docs/reference/agent-tags.md`: "These tags enable the agent to interact with web pages loaded in the canvas iframe:"
- **Delivered by:**
  - `src/app::extractBracketJsonTags`, matched on name "bracket" in extractBracketJsonTags; name "tag" in extractBracketJsonTags; module "strip" in module src; +9 more

## Voice conversation

The voice conversation flow sends browser speech transcription to the OpenClaw Gateway for LLM inference and returns an AI response, optionally with synthesized audio.

- **Sources:**
  - `repository/docs/reference/api.md`: "The core voice conversation loop -- speech-to-text transcription arrives from the browser, is forwarded to the OpenClaw Gateway for LLM inference, and the response is synthesized to audio via TTS."
  - `repository/docs/reference/api.md`: "Sends a transcribed user message through the OpenClaw Gateway and returns the AI response with optional TTS audio."
- **Delivered by:**
  - `routes/conversation::_VOICE_INSTRUCTIONS`, matched on named by the model while reading the business documents
  - `routes/conversation::_conversation_inner.stream_response._g_system`, matched on named by the model while reading the business documents

## Image creation

The API supports image creation and saved designs.

- **Sources:**
  - `repository/docs/reference/api.md`: "[Image Generation](#image-generation) | `/api/image-gen` | Image creation, saved designs"
- **Delivered by:**
  - `routes/image_gen::delete_saved_design`, matched on name "design" in delete_saved_design; name "saved" in delete_saved_design; route "gen" in /api/image-gen/saved; +4 more
  - `routes/image_gen::get_saved_designs`, matched on name "design" in get_saved_designs; name "saved" in get_saved_designs; route "gen" in /api/image-gen/saved; +4 more
  - `routes/image_gen::save_design`, matched on name "design" in save_design; route "saved" in /api/image-gen/saved; route "gen" in /api/image-gen/saved; +4 more
  - `default-pages/ai-image-creator.html::DefaultPagesAiImageCreatorPage`, matched on named by the model while reading the business documents
  - `routes/image_gen::_enhance_prompt.system`, matched on named by the model while reading the business documents

## AI icon generation

The API includes AI icon generation alongside an icon library.

- **Sources:**
  - `repository/docs/reference/api.md`: "[Icons](#icons) | `/api/icons/*` | Icon library, AI icon generation"
- **Delivered by:**
  - `routes/icons::generate_icon_image.full_prompt`, matched on named by the model while reading the business documents

## Camera analysis and face recognition

The API supports camera analysis and face recognition.

- **Sources:**
  - `repository/docs/reference/api.md`: "[Vision](#vision) | `/api/vision` | Camera analysis, face recognition"
- **Delivered by:**
  - `routes/vision::_call_vision_via_claude.vision_prompt`, matched on named by the model while reading the business documents

## Private form capture

Anonymous canvas-page forms can capture submissions into a private store.

- **Sources:**
  - `repository/docs/reference/api.md`: "[Forms](#forms) | `/api/forms/*` | Anonymous canvas-page form capture into a private store"
- **Delivered by:** _no linked components_

## Voice cloning

Users can clone a voice from an audio sample, providing an audio URL or file and a name for the cloned voice.

- **Sources:**
  - `repository/docs/reference/api.md`: "Clone a voice from an audio sample."
  - `repository/docs/reference/api.md`: "Accepts JSON (with `audio_url`) or multipart form (with audio file upload)."
  - `repository/docs/reference/api.md`: "`audio_url` | string | yes | URL of audio sample"
  - `repository/docs/reference/api.md`: "`name` | string | yes | Name for the cloned voice"
- **Delivered by:** _no linked components_

## Secure anonymous form capture

Canvas pages can collect sign-ups from anonymous visitors through a form route that keeps the data out of the publicly served uploads directory.

- **Sources:**
  - `repository/docs/reference/api.md`: "One common form-capture route (`routes/forms.py`) so a canvas page can collect a sign-up from an anonymous visitor without the data ever touching `/uploads/` (which is served without a login on most installs)."
  - `repository/docs/reference/api.md`: "Never collect personal data by POSTing a JSON file to `/api/upload`."
- **Delivered by:** _no linked components_

## Suno song generation

Songs can be generated using the Suno API and saved to the generated music directory.

- **Sources:**
  - `repository/docs/reference/api.md`: "Generate songs using the Suno API."
  - `repository/docs/reference/api.md`: "Generated songs are saved to the `generated_music/` directory."
- **Delivered by:**
  - `default-pages/audio-clip-creator.html::DefaultPagesAudioClipCreatorPage`, matched on named by the model while reading the business documents

## Self-service page publishing

A tenant agent can publish an unlocked page by setting it to public.

- **Sources:**
  - `repository/docs/reference/api.md`: "Publishing (`is_public: true`) is self-service for the tenant agent on an unlocked page."
- **Delivered by:**
  - `tests/test_canvas_publish_self_service::TestAgentPublish.test_agent_can_publish_an_unlocked_page`, matched on name "unlock" in TestAgentPublish.test_agent_can_publish_an_unlocked_page; name "publish" in TestAgentPublish.test_agent_can_publish_an_unlocked_page; path "service" in tests/test_canvas_publish_self_service

## Manage agent instruction files live

List, read, and edit agent instruction files; changes take effect on the next conversation request without a restart.

- **Sources:**
  - `repository/docs/reference/api.md`: "Live editor for agent instruction files (system prompts, identity, memory, etc.)."
  - `repository/docs/reference/api.md`: "Changes take effect on the next conversation request -- no restart needed."
  - `repository/docs/reference/api.md`: "List all registered instruction files with metadata, size, and existence status."
  - `repository/docs/reference/api.md`: "Read a single instruction file's content."
  - `repository/docs/reference/api.md`: "Write new content to an instruction file."
- **Delivered by:** _no linked components_

## Contextual greetings

Queue greetings for the next session start, with queued greetings taking priority over random greetings.

- **Sources:**
  - `repository/docs/reference/api.md`: "Pass `?user=mike` for user-specific categories."
  - `repository/docs/reference/api.md`: "Queued greetings (set via `/api/greetings/add`) take priority."
  - `repository/docs/reference/api.md`: "Queue a contextual greeting for the next session start."
- **Delivered by:**
  - `routes/greetings::random_greeting`, matched on name "random" in random_greeting; name "greet" in random_greeting; route "greeting" in /api/greetings/random; +9 more
  - `routes/greetings::add_greeting`, matched on name "greet" in add_greeting; name "add" in add_greeting; route "greeting" in /api/greetings/add; +9 more

## Save and browse conversation data

Save and browse listen-mode transcripts, and import ChatGPT conversation exports as searchable markdown files.

- **Sources:**
  - `repository/docs/reference/api.md`: "Save and browse conversation transcripts."
  - `repository/docs/reference/api.md`: "Save a listen-mode transcript to disk."
  - `repository/docs/reference/api.md`: "List saved transcripts, newest first."
  - `repository/docs/reference/api.md`: "Read one transcript file."
  - `repository/docs/reference/api.md`: "Import conversation history from ChatGPT data exports."
  - `repository/docs/reference/api.md`: "Upload and parse a ChatGPT export ZIP file."
  - `repository/docs/reference/api.md`: "Conversations are stored as markdown files in the workspace."
  - `repository/docs/reference/api.md`: "List all imported conversations."
  - `repository/docs/reference/api.md`: "Supports `?q=search` text filter and `?topic=python` topic filter."
  - `repository/docs/reference/api.md`: "Read the markdown content of a single imported conversation."
- **Delivered by:**
  - `routes/transcripts::conversation_history`, matched on name "history" in conversation_history; name "conversation" in conversation_history; path "transcript" in routes/transcripts; +22 more
  - `services/chatgpt_parser::_detect_topics`, matched on name "topic" in _detect_topics; module "parse" in module services; module "save" in module services; +15 more

## Workspace file management

Browse the OpenClaw agent workspace, read and write files in writable areas, create folders, archive files, and serve raw media files.

- **Sources:**
  - `repository/docs/reference/api.md`: "File browser for the OpenClaw agent workspace directory."
  - `repository/docs/reference/api.md`: "List directory contents."
  - `repository/docs/reference/api.md`: "Read a text file's content (max 500 KB)."
  - `repository/docs/reference/api.md`: "Write content to a file in a writable workspace area."
  - `repository/docs/reference/api.md`: "Archive a file in a writable workspace area (renames to `.deleted`)."
  - `repository/docs/reference/api.md`: "Create a new folder in a writable workspace area."
  - `repository/docs/reference/api.md`: "Serve a raw file (images, audio, video, PDF) with correct content-type."
  - `repository/docs/reference/api.md`: "Returns the list of writable top-level areas: `Agent`, `Uploads`, `Canvas`, `Music`, `AI-Music`, `Transcripts`, `Voice-Clones`, `Icons`."
- **Not in the sources:** The quotes specify reading text files up to 500 KB, not reading files generally.
- **Delivered by:** _no linked components_

## ElevenLabs and OpenClaw voice integration

Provide a custom LLM endpoint for ElevenLabs that streams requests through the OpenClaw Gateway, and expose pending canvas commands for the hybrid adapter.

- **Sources:**
  - `repository/docs/reference/api.md`: "Bridge between ElevenLabs Conversational AI (voice layer) and OpenClaw (brain layer)."
  - `repository/docs/reference/api.md`: "Used when ElevenLabs handles voice I/O and OpenVoiceUI proxies the LLM."
  - `repository/docs/reference/api.md`: "Custom LLM endpoint for ElevenLabs."
  - `repository/docs/reference/api.md`: "Receives OpenAI chat format, extracts the latest user message, streams it through the OpenClaw Gateway, strips canvas markers from the response, and returns clean text as OpenAI-compatible SSE for ElevenLabs TTS."
  - `repository/docs/reference/api.md`: "**Response:** Server-Sent Events (SSE) stream in OpenAI delta format."
  - `repository/docs/reference/api.md`: "Return and clear pending canvas commands extracted from OpenClaw responses."
  - `repository/docs/reference/api.md`: "Polled by the ElevenLabs hybrid adapter during conversations."
- **Delivered by:**
  - `routes/elevenlabs_hybrid::_sse_delta`, matched on name "sse" in _sse_delta; name "delta" in _sse_delta; path "hybrid" in routes/elevenlabs_hybrid; +35 more
  - `routes/elevenlabs_hybrid::_extract_canvas_commands`, matched on name "command" in _extract_canvas_commands; name "extract" in _extract_canvas_commands; path "hybrid" in routes/elevenlabs_hybrid; +33 more
  - `routes/elevenlabs_hybrid::_queue_canvas_commands`, matched on name "command" in _queue_canvas_commands; path "hybrid" in routes/elevenlabs_hybrid; endpoint "pend" in route:/api/canvas-pending; +33 more
  - `routes/elevenlabs_hybrid::elevenlabs_custom_llm`, matched on name "custom" in elevenlabs_custom_llm; name "llm" in elevenlabs_custom_llm; path "hybrid" in routes/elevenlabs_hybrid; +32 more
  - `routes/elevenlabs_hybrid::_strip_canvas_markers`, matched on name "strip" in _strip_canvas_markers; path "hybrid" in routes/elevenlabs_hybrid; name "mark" in _strip_canvas_markers; +33 more

## Gateway administration and monitoring

Support gateway connectivity checks, restricted RPC proxying, installation progress, resource snapshots, and refactor automation controls.

- **Sources:**
  - `repository/docs/reference/api.md`: "Administrative endpoints for gateway management, monitoring, and server diagnostics."
  - `repository/docs/reference/api.md`: "Ping the OpenClaw Gateway (connect, handshake, disconnect)."
  - `repository/docs/reference/api.md`: "Proxy an RPC call to the OpenClaw Gateway."
  - `repository/docs/reference/api.md`: "Restricted to an allowlist of methods: `sessions.list`, `sessions.history`, `sessions.abort`, `chat.abort`, `chat.send`, `ping`, `status`, `agent.status`."
  - `repository/docs/reference/api.md`: "Trigger agent-driven framework installation via the Gateway."
  - `repository/docs/reference/api.md`: "Returns an SSE stream of installation progress."
  - `repository/docs/reference/api.md`: "VPS resource snapshot -- CPU, RAM, disk, uptime, top processes, gateway status."
  - `repository/docs/reference/api.md`: "Control the refactor automation: pause, resume, or skip a task."
- **Delivered by:**
  - `routes/admin::refactor_control`, matched on name "refactor" in refactor_control; description "automation" in its description; name "control" in refactor_control; +27 more
  - `routes/admin::gateway_status`, matched on description "ping" in its description; name "statu" in gateway_status; name "gateway" in gateway_status; +28 more
  - `routes/admin::gateway_rpc_proxy`, matched on name "rpc" in gateway_rpc_proxy; name "proxy" in gateway_rpc_proxy; name "gateway" in gateway_rpc_proxy; +26 more
  - `routes/admin::_gateway_rpc`, matched on name "rpc" in _gateway_rpc; name "gateway" in _gateway_rpc; module "disk" in module routes; +28 more
  - `routes/admin::refactor_status`, matched on name "refactor" in refactor_status; name "statu" in refactor_status; endpoint "rpc" in route:/api/admin/gateway/rpc; +26 more
  - `routes/admin::_run_rpc`, matched on name "rpc" in _run_rpc; module "disk" in module routes; module "handshake" in module routes; +28 more
  - `routes/admin::refactor_activity`, matched on name "refactor" in refactor_activity; endpoint "rpc" in route:/api/admin/gateway/rpc; module "disk" in module routes; +26 more

## Bug and feedback reporting

Accept user-submitted reports, save them locally, and optionally forward them to a public feedback service.

- **Sources:**
  - `repository/docs/reference/api.md`: "User-submitted bug and feedback reports."
  - `repository/docs/reference/api.md`: "Reports are saved locally and optionally forwarded to the public feedback service."
- **Delivered by:**
  - `routes/report_issue::_forward_to_feedback_service`, matched on name "feedback" in _forward_to_feedback_service; name "forward" in _forward_to_feedback_service; name "service" in _forward_to_feedback_service; +8 more

## Voice conversation guidance

The bundled voice-flow skill guides the agent to acknowledge before tool calls, give speakable replies, handle interruptions, and keep tags inside spoken words.

- **Sources:**
  - `repository/docs/SKILLS.md`: "OpenVoiceUI ships a set of OpenClaw **skills**: `SKILL.md` instruction files that teach the agent how to use OpenVoiceUI's own features in depth."
  - `repository/docs/SKILLS.md`: "They live in the repository's `skills/` folder and every installer puts them where OpenClaw loads them, so a fresh install's agent has them from the first conversation."
  - `repository/docs/SKILLS.md`: "`voice-flow` | Voice conversation rules: acknowledge before tool calls, speakable replies, interruptions, tags always inside spoken words."
- **Delivered by:**
  - `routes/conversation::_VOICE_INSTRUCTIONS`, matched on named by the model while reading the business documents

## Suno music generation

The bundled Suno skill covers songs, jingles, and sound effects through OpenVoiceUI’s API and generation tags.

- **Sources:**
  - `repository/docs/SKILLS.md`: "OpenVoiceUI ships a set of OpenClaw **skills**: `SKILL.md` instruction files that teach the agent how to use OpenVoiceUI's own features in depth."
  - `repository/docs/SKILLS.md`: "They live in the repository's `skills/` folder and every installer puts them where OpenClaw loads them, so a fresh install's agent has them from the first conversation."
  - `repository/docs/SKILLS.md`: "`suno-music` | Songs, jingles and sound effects through OpenVoiceUI's `/api/suno` and the `[SUNO_GENERATE:]` / `[JINGLE_GENERATE:]` tags, status, delivery links. Needs `SUNO_API_KEY`."
- **Delivered by:**
  - `routes/suno::_action_jingle.jingle_prompt`, matched on named by the model while reading the business documents

## Extensible plugin ecosystem

Contributors can add alternative LLM backends, TTS providers, and tools without changing the core repo.

- **Sources:**
  - `repository/plugins/README.md`: "Plugins let contributors add alternative LLM backends, TTS providers, and tools without touching the core repo."
- **Delivered by:** _no linked components_

## Plugins go live after a restart

A plugin can be added by placing its folder in the plugin location and restarting the server.

- **Sources:**
  - `repository/plugins/README.md`: "without touching the core repo. Drop a folder here, restart — it's live."
  - `repository/plugins/README.md`: "Drop a folder here, restart — it's live."
- **Delivered by:** _no linked components_

## Voice-first interface for a self-hosted AI agent

OpenVoiceUI provides a browser-based interface for a self-hosted agent, supporting spoken conversation and text mode.

- **Sources:**
  - `repository/README.md`: "<h1 align="center">OpenVoiceUI</h1> <p align="center"><strong>A browser-based, voice-first "AI computer" for your own agent.</strong></p>"
  - `repository/README.md`: "OpenVoiceUI is the front end of a self-hosted AI agent."
- **Not in the sources:** The quotes do not say that the interface supports text mode.
- **Delivered by:**
  - `routes/conversation::_VOICE_INSTRUCTIONS`, matched on named by the model while reading the business documents

## Interactive pages created during conversation

The agent can put interactive HTML pages on screen while it talks, and canvas pages can update in place.

- **Sources:**
  - `repository/README.md`: "You talk to it in the browser; the agent answers out loud and can put real, interactive HTML pages on screen while it talks: dashboards, tools, galleries, reports, full web apps."
- **Not in the sources:** The quotes do not say pages are created during conversation or that canvas pages update in place.
- **Delivered by:**
  - `routes/conversation::build_company_system_tag.tag`, matched on named by the model while reading the business documents

## Flexible voice options

Speech-to-text and text-to-speech support multiple providers, including local and cloud options; voice cloning is also available.

- **Sources:**
  - `repository/README.md`: "Speech-to-text: browser Web Speech (default, free), Deepgram streaming, Groq Whisper, or any Whisper-compatible server you run."
  - `repository/README.md`: "Text-to-speech from nine providers, from free and local to premium cloned voices (see [Providers](#providers)), with per-profile voice settings and a fallback chain."
  - `repository/README.md`: "Voice cloning through Qwen3-TTS (fal.ai), ElevenLabs or Resemble."
- **Delivered by:**
  - `tts_providers/elevenlabs_provider::ElevenLabsProvider.is_available`, matched on name "elev" in ElevenLabsProvider.is_available; name "lab" in ElevenLabsProvider.is_available; name "available" in ElevenLabsProvider.is_available; +16 more
  - `tts_providers/elevenlabs_provider::ElevenLabsProvider.list_clones`, matched on name "elev" in ElevenLabsProvider.list_clones; name "lab" in ElevenLabsProvider.list_clones; name "clon" in ElevenLabsProvider.list_clones; +15 more
  - `tts_providers/elevenlabs_provider::ElevenLabsProvider.get_default_voice`, matched on name "elev" in ElevenLabsProvider.get_default_voice; name "lab" in ElevenLabsProvider.get_default_voice; name "default" in ElevenLabsProvider.get_default_voice; +16 more
  - `tts_providers/elevenlabs_provider::ElevenLabsProvider.generate_speech`, matched on name "elev" in ElevenLabsProvider.generate_speech; name "lab" in ElevenLabsProvider.generate_speech; name "speech" in ElevenLabsProvider.generate_speech; +15 more
  - `tts_providers/elevenlabs_provider::ElevenLabsProvider._fetch_voices`, matched on name "elev" in ElevenLabsProvider._fetch_voices; name "lab" in ElevenLabsProvider._fetch_voices; name "voic" in ElevenLabsProvider._fetch_voices; +15 more
  - `tts_providers/elevenlabs_provider::ElevenLabsProvider.list_voices`, matched on name "elev" in ElevenLabsProvider.list_voices; name "lab" in ElevenLabsProvider.list_voices; name "voic" in ElevenLabsProvider.list_voices; +15 more
  - `tts_providers/qwen3_local_provider::Qwen3LocalProvider.list_cloned_voices`, matched on name "clon" in Qwen3LocalProvider.list_cloned_voices; name "voic" in Qwen3LocalProvider.list_cloned_voices; name "local" in Qwen3LocalProvider.list_cloned_voices; +15 more
  - `routes/conversation::_VOICE_INSTRUCTIONS`, matched on named by the model while reading the business documents

## Built-in media creation

The product supports Suno music generation and image generation through Hugging Face models and Google Gemini/Imagen.

- **Sources:**
  - `repository/README.md`: "Image generation through Hugging Face models and Google Gemini/Imagen."
- **Not in the sources:** The quote does not mention Suno music generation.
- **Delivered by:**
  - `routes/conversation::_conversation_inner._suno_prefix`, matched on named by the model while reading the business documents
  - `routes/image_gen::_enhance_prompt.system`, matched on named by the model while reading the business documents
  - `default-pages/ai-image-creator.html::DefaultPagesAiImageCreatorPage`, matched on named by the model while reading the business documents

## Self-hosted and open source

OpenVoiceUI is self-hosted and MIT licensed, with the user's hardware, keys, and data.

- **Sources:**
  - `repository/README.md`: "Self-hosted and MIT licensed: your hardware, your keys, your data."
- **Delivered by:** _no linked components_

## Agent and interface customization

Users can configure agent profiles, voices, gateways, and LLM settings, and extend the product with gateway plugins.

- **Sources:**
  - `repository/README.md`: "Other agent backends can be added as gateway plugins."
- **Not in the sources:** The quote supports gateway plugins but does not say users can configure profiles, voices, gateways, or LLM settings.
- **Delivered by:**
  - `services/gateways/base::GatewayBase.configure`, matched on name "configure" in GatewayBase.configure; name "gateway" in GatewayBase.configure; module "profil" in module services; +8 more
  - `services/gateways/openclaw::OpenClawGateway.configure`, matched on name "configure" in OpenClawGateway.configure; name "gateway" in OpenClawGateway.configure; module "profil" in module services; +8 more

## Audio-reactive MIDI visualizer

MidiViz is described as a canvas page for audio-reactive MIDI visualization.

- **Sources:**
  - `repository/README.md`: "MidiViz | Canvas page | Audio-reactive MIDI visualizer"
- **Delivered by:** _no linked components_

## SEO dashboard

SEO Platform is a dashboard powered by DataForSEO.

- **Sources:**
  - `repository/README.md`: "SEO Platform | Canvas page | SEO dashboard powered by DataForSEO"
- **Delivered by:** _no linked components_

## Embedded CRM with setup wizard

Twenty CRM is available as an embedded CRM with a setup wizard.

- **Sources:**
  - `repository/README.md`: "Twenty CRM | Canvas page | Embedded Twenty CRM with a setup wizard"
- **Delivered by:** _no linked components_

## Gateway template

Example Gateway provides an echo gateway template to copy when building a gateway.

- **Sources:**
  - `repository/README.md`: "Example Gateway | Gateway template | Echo gateway to copy when building your own"
- **Delivered by:**
  - `plugins/example-gateway/gateway::plugins/example-gateway/gateway.py`, matched on name "example" in plugins/example-gateway/gateway.py; name "gateway" in plugins/example-gateway/gateway.py; module "echo" in module plugins/example-gateway; +2 more

## Plugin extensibility

The plugin guide and plugin system docs support building custom plugins.

- **Sources:**
  - `repository/README.md`: "Build your own with the [plugin guide](plugins/README.md) and the [plugin system docs](docs/extending/plugin-system.md)."
- **Delivered by:** _no linked components_

## OpenClaw feature skills

OpenVoiceUI ships skills that teach the OpenClaw agent about its features, including Suno music and voice conversation rules.

- **Sources:**
  - `repository/README.md`: "OpenVoiceUI ships OpenClaw skills in [`skills/`](skills/) that teach the agent its own features: canvas pages and their visibility, canvas design, custom faces, Suno music, Three.js pages, and voice conversation rules."
- **Delivered by:**
  - `routes/suno::_action_jingle.jingle_prompt`, matched on named by the model while reading the business documents
  - `routes/conversation::_VOICE_INSTRUCTIONS`, matched on named by the model while reading the business documents

## Skills installed for OpenClaw

Installers place OpenVoiceUI skills where OpenClaw loads them; Docker, Pinokio, and npm mount them read-only, while native installs copy them.

- **Sources:**
  - `repository/README.md`: "Every installer puts them where OpenClaw loads them (`~/.openclaw/skills/openvoiceui/`): Docker, Pinokio and npm mount them read-only, native installs copy them."
- **Delivered by:** _no linked components_

## Coverage

- **Statements linked to code:** 122 of 233 · rule: 69/142 · usp: 53/91
- **Artifacts reached from the business:** 157 of 8146 linkable artifacts in the scan
- **How the links were made:** candidates from names, paths, routes and endpoints in your own code, confirmed by the model.
- **Dropped as ungrounded:** 1 (not-a-candidate)

### Reach by area

- Tests: 31 of 3964
- Services: 20 of 1219
- Static: 0 of 329
- Tts providers: 11 of 273
- Face: 3 of 212
- Hub: 0 of 207
- Providers: 3 of 152
- Other: 10 of 137
- Tools: 3 of 106
- Biz: 0 of 100
- Deploy: 10 of 85
- Canvas: 2 of 77
- Conversation: 5 of 77
- Suno: 5 of 74
- Airadio bridge: 2 of 65
- Static files: 3 of 65
- Shell: 0 of 57
- Admin: 9 of 53
- Profiles: 2 of 42
- Ui: 0 of 41
- Booking: 0 of 40
- Music: 1 of 34
- Capture: 0 of 33
- Forms: 2 of 33
- Vault: 3 of 33
- Ads: 0 of 31
- Default pages: 5 of 24
- Default styles: 0 of 24
- Hub connectors: 0 of 21
- Custom faces: 0 of 20
- Icons: 2 of 20
- Fleet: 0 of 19
- Core: 1 of 18
- Vision: 3 of 17
- Canvas styles: 0 of 16
- Cli: 0 of 16
- Config: 0 of 16
- Image gen: 8 of 16
- Workspace: 0 of 16
- Albums: 0 of 15
- Browse: 2 of 15
- Plugins: 1 of 15
- Adapters: 0 of 14
- Content: 0 of 14
- Found: 0 of 14
- Voice tool: 0 of 14
- Intake: 0 of 12
- Plan: 0 of 12
- Audio clips: 0 of 11
- Account: 0 of 10
- Meshy: 0 of 10
- Team: 0 of 10
- Transcripts: 1 of 10
- Website: 0 of 10
- Elevenlabs hybrid: 5 of 9
- Story: 0 of 9
- Brand: 0 of 8
- Social: 0 of 8
- Canvas shared: 0 of 7
- Finances: 0 of 7
- Payments: 0 of 7
- Theme: 0 of 7
- Customers: 0 of 6
- Greetings: 2 of 6
- Grid gen: 0 of 6
- Home live: 0 of 6
- Instructions: 0 of 6
- Live sections: 0 of 6
- Registry: 0 of 6
- Biz hub ask: 0 of 5
- Chatgpt import: 0 of 5
- Report issue: 2 of 5
- Ask: 0 of 4
- Fal: 0 of 4
- Features: 0 of 4
- Inventory: 0 of 4
- Maps: 0 of 4
- Pi: 0 of 4
- Jb: 0 of 3
- Message classifier: 0 of 3
- Onboarding: 0 of 3
- Schedule: 0 of 3
- Support: 0 of 3
- Biz feed: 0 of 2
- Chat: 0 of 2
- Home: 0 of 2
- Identity: 0 of 2
- Booking setup: 0 of 1
- Cal setup: 0 of 1
- Cca crt account: 0 of 1
- Cca crt book: 0 of 1
- Cca crt intake: 0 of 1
- Cca crt party: 0 of 1
- Cca crt project: 0 of 1
- Cca crt renewals: 0 of 1
- Cca crt requirements: 0 of 1
- Default faces: 0 of 1
- Init: 0 of 1
- Skills: 0 of 1

### Linked to nothing (111)

- **usp** Live web canvas: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Fast setup: The only words that matched a name, path or route are too short to mean one thing (fast), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Open source: No artifact NAME, path, route or endpoint matches a word that is specific to this statement; "open", "voice" are words your playbook uses throughout. It may be a rule about how people work rather than about what the product does.
- **usp** Voice-and-display shell for an external agent: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Configure an agent through one profile: The only words that matched a name, path or route are too short to mean one thing (answ, end, json, llm, stt, work), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Switch agent behavior by changing the active profile: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Configurable agent profiles: The only words that matched a name, path or route are too short to mean one thing (face, wake, word), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Extensible canvas pages: The only words that matched a name, path or route are too short to mean one thing (full, html, main, run, way), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Extend OpenVoiceUI with plugins: The only words that matched a name, path or route are too short to mean one thing (add, code, core, face, let, serv), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Add or remove plugins without a Docker rebuild: The only words that matched a name, path or route are too short to mean one thing (add, dock, drop), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Visual workspace alongside voice conversations: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** AI-created interactive pages: The only words that matched a name, path or route are too short to mean one thing (data, flow, form, game, html, song, suno, tool), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Direct path from HTML to a working page: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Quickly turn a need into a tool: The only words that matched a name, path or route are too short to mean one thing (need, path, tool, turn, work), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Page-specific data persistence: The only words that matched a name, path or route are too short to mean one thing (data, doe, json, name, post, read, way, writ), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Canvas page version history: The only words that matched a name, path or route are too short to mean one thing (html, list, post), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Expressive, extensible animated faces: 3 candidate(s) were offered and the model confirmed none of them.
- **usp** Voice-controlled music: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Hands-free voice AI: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Creates and operates things by voice: 3 candidate(s) were offered and the model confirmed none of them.
- **usp** Live-rendered creations: The only words that matched a name, path or route are too short to mean one thing (app, full, game, live, real, rend, time, web), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Open and extensible: The only words that matched a name, path or route are too short to mean one thing (face, free, llm), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Planned: Planned employee canvas portal: 4 candidate(s) were offered and the model confirmed none of them.
- **usp** Planned: Drop-in 3D avatar face: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Planned: Tenant-specific avatars: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Private form capture: 3 candidate(s) were offered and the model confirmed none of them.
- **usp** Voice cloning: The only words that matched a name, path or route are too short to mean one thing (clon, form, json, name, str, yes), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Secure anonymous form capture: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Manage agent instruction files live: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Workspace file management: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Extensible plugin ecosystem: The only words that matched a name, path or route are too short to mean one thing (add, core, let, llm, repo, tool, tts), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Plugins go live after a restart: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Self-hosted and open source: The only words that matched a name, path or route are too short to mean one thing (data, host), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Audio-reactive MIDI visualizer: Everything that matched is shared plumbing rather than something a business statement can be about: src/ui/visualizers/BaseVisualizer.js (it is a shared UI primitive in "ui/", used by every screen rather than by one rule); src/ui/visualizers/PartyFXVisualizer.js (it is a shared UI primitive in "ui/", used by every screen rather than by one rule).
- **usp** SEO dashboard: The only words that matched a name, path or route are too short to mean one thing (data), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Embedded CRM with setup wizard: The only words that matched a name, path or route are too short to mean one thing (crm), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Plugin extensibility: The only words that matched a name, path or route are too short to mean one thing (doc), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Skills installed for OpenClaw: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Unknown or unregistered gateway IDs fall back to OpenClaw.: 6 candidate(s) were offered and the model confirmed none of them.
- **rule** Every canvas write snapshots the previous content, regardless of the write's source.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Canvas data updates merge with existing values rather than replacing them wholesale.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Only one profile can be active at a time.: The only words that matched a name, path or route are too short to mean one thing (end, json, llm, stt, time), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** The built-in default profile cannot be deleted.: The only words that matched a name, path or route are too short to mean one thing (end, json, llm, ship, stt), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Every profile must include `id`, `name`, and `system_prompt`; the system prompt must be at least 10 characters.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Profile IDs must contain only lowercase letters, numbers, and hyphens.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Profile names may be no longer than 50 characters; descriptions may be no longer than 200 characters.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** The LLM provider, TTS provider, voice ID, and speech-to-text provider are required profile settings.: 8 candidate(s) were offered and the model confirmed none of them.
- **rule** Activating a profile through the API saves the selection to disk so it survives container restarts.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** The default profile cannot be deleted.: The only words that matched a name, path or route are too short to mean one thing (end, json, llm, stt), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Selecting a profile is persisted to disk and survives server restarts.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Themes use customizable `primary` and `accent` colors to generate a palette; the documented fixed colors remain the same across themes.: The only words that matched a name, path or route are too short to mean one thing (full, main, same), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** The desktop interface has a separate theme system, and those visual skins apply only within the desktop canvas page.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** The active text-to-speech provider is set per profile using `voice.tts_provider`.: The only words that matched a name, path or route are too short to mean one thing (end, json, llm, serv, set, side, song, stt, suno), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Text-to-speech is generated server-side and streamed to the browser as base64 audio.: The only words that matched a name, path or route are too short to mean one thing (end, json, llm, serv, set, side, song, stt, suno), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Supertonic starts automatically with `docker compose up` and does not require an `.env` key.: The only words that matched a name, path or route are too short to mean one thing (dock, doe, env, serv, ship, tts), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** A canvas page must be a single HTML file with inline CSS and JavaScript; it must not use external stylesheets, script imports, or CDN dependencies.: The only words that matched a name, path or route are too short to mean one thing (css, html), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Canvas pages must persist data through the server API, not localStorage.: The only words that matched a name, path or route are too short to mean one thing (data, serv), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Canvas pages should use the OpenVoiceUI dark theme, with dark backgrounds and light text.: No artifact NAME, path, route or endpoint matches a word that is specific to this statement; "canva", "open", "page", "text", "voice" are words your playbook uses throughout. It may be a rule about how people work rather than about what the product does.
- **rule** A face plugin’s manifest must list only the moods that the plugin implements; it does not have to support every mood.: The only words that matched a name, path or route are too short to mean one thing (doe, face, list, mood), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Face plugins may implement blink() and setAmplitude(amplitude) as optional methods; setAmplitude() is called at about 60 fps during TTS playback.: The only words that matched a name, path or route are too short to mean one thing (call, face, numb, tts), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Every plugin must include a `plugin.json` file in its root directory.: The only words that matched a name, path or route are too short to mean one thing (json, root), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Canvas page files are copied only when they do not already exist at the destination; existing pages are not overwritten.: The only words that matched a name, path or route are too short to mean one thing (copi), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** The creation API cannot overwrite protected system pages, including desktop.html and file-explorer.html; attempts return a 403 response.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Outbound connections from canvas pages to arbitrary domains are blocked to prevent data exfiltration from prompt-injected scripts.: The only words that matched a name, path or route are too short to mean one thing (data), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Deleting a generated song archives it by renaming it to `.deleted`; the original file remains on disk.: The only words that matched a name, path or route are too short to mean one thing (disk, song, suno), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Admin → Connectors presents outside services as cards with a Connect button; Admin → Connections remains the key-pasting fallback.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** The credential card shows a validation status rather than plain “Connected” when a validator exists.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** The Test button runs the same check used for credential validation.: The only words that matched a name, path or route are too short to mean one thing (run, same), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Continuous mode accumulates recognized speech and sends it after silence indicates the user has finished speaking.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** In push-to-talk mode, the user holds the button to speak and releases it to send the accumulated text; this mode does not use silence detection.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** The speech-to-text provider is selected per profile.: The only words that matched a name, path or route are too short to mean one thing (end, json, llm, side, stt), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** While text-to-speech is playing, speech recognition is muted; recognition resumes after playback stops.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** OpenVoiceUI needs at least one LLM provider to power conversations.: The only words that matched a name, path or route are too short to mean one thing (llm, need), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Without Clerk keys, the app runs open with no login required; setting a Clerk publishable key enables Clerk login.: The only words that matched a name, path or route are too short to mean one thing (app, run, sett), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Canvas pages require login only when CANVAS_REQUIRE_AUTH is set to true.: The only words that matched a name, path or route are too short to mean one thing (set, true), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** HTTPS is required in production; HTTP localhost works for local development.: The only words that matched a name, path or route are too short to mean one thing (http, work), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Chrome or Edge is recommended; Firefox has limited Web Speech API support.: The only words that matched a name, path or route are too short to mean one thing (web), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Users must have Docker installed and running for any installation method.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** Orpheus TTS requires a Groq API key.: The only words that matched a name, path or route are too short to mean one thing (groq, tts), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Deepgram is optional for streaming STT; if it is skipped, the product falls back to browser-native Web Speech.: 3 candidate(s) were offered and the model confirmed none of them.
- **rule** Users must configure at least one AI provider key: Z.AI, Anthropic, or OpenAI.: No artifact NAME, path, route or endpoint matches a word that is specific to this statement; "key", "open", "provid", "user" are words your playbook uses throughout. It may be a rule about how people work rather than about what the product does.
- **rule** For an existing OpenClaw installation, the stated minimum version is openclaw@2026.3.1; openclaw@2026.3.13 is the tested version.: The only words that matched a name, path or route are too short to mean one thing (doc, stat, want), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Docker Compose users do not need to follow the separate OpenClaw requirements document because the included Docker image is preconfigured with the correct version and settings.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Planned: Canvas-portal employees would only be able to access pages assigned to them; requests for unassigned pages would be denied.: 3 candidate(s) were offered and the model confirmed none of them.
- **rule** Planned: The portal would not show employees the voice agent, admin panel, other tenants’ pages, or unassigned pages, including pages marked public.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Planned: An employee’s effective page access would be the union of their individually assigned pages and the pages assigned to groups they belong to.: 5 candidate(s) were offered and the model confirmed none of them.
- **rule** A tenant’s browsing context is isolated from other tenants’ cookies and storage.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** The viewer does not allow closing the last tab.: The only words that matched a name, path or route are too short to mean one thing (clos, doe, last, tab, view), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** A tool not included in a profile’s capability allowlist is not sent to the model.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Grok Voice is limited to one tenant while its API key is available only in the test-dev environment.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Grok Voice’s voice and model are not profile-configurable.: The only words that matched a name, path or route are too short to mean one thing (end, fast, grok, json, llm, serv, stt, url), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** MOOD tags set the face to the specified expression.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** All endpoints accept and return JSON unless otherwise noted.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Injected user messages are limited to 4,000 characters.: The only words that matched a name, path or route are too short to mean one thing (char, max, str, yes), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** The protected system pages desktop.html and file-explorer.html cannot be overwritten through the canvas page endpoint.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Personal data must not be collected by posting a JSON file to /api/upload; use the form-capture route instead.: The only words that matched a name, path or route are too short to mean one thing (data, form, json, pos, post, serv, sign), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Keep at most the last 20 contextual greetings.: The only words that matched a name, path or route are too short to mean one thing (keep, last), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Workspace writes and archives are limited to writable areas; the documented writable top-level areas are Agent, Uploads, Canvas, Music, AI-Music, Transcripts, Voice-Clones, and Icons.: The only words that matched a name, path or route are too short to mean one thing (area, clon, icon, list, path, top, writ), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Workspace text-file reads are limited to 500 KB.: The only words that matched a name, path or route are too short to mean one thing (max, read), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** ChatGPT export uploads must be ZIP files and are limited to 500 MB.: Everything that matched is shared plumbing rather than something a business statement can be about: parseMultipart (it is a "parse" helper: it changes the shape of a value and decides nothing).
- **rule** Archiving a generated song renames its file to `.deleted`; it does not truly remove the file.: The only words that matched a name, path or route are too short to mean one thing (doe, song, suno), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** The default agent profile cannot be deleted.: The only words that matched a name, path or route are too short to mean one thing (end, json, llm, stt), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Activating a profile persists across service restarts.: The only words that matched a name, path or route are too short to mean one thing (body, end, json, llm, stt), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Installed plugins can be listed and installed from the catalog; installing an already-installed plugin returns 409.: The only words that matched a name, path or route are too short to mean one thing (list), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Canvas pages can request lightweight text completion using Groq; this is text completion, not voice conversation.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Making a canvas page public or private again is allowed only on an explicit request and is subject to cooldowns and admin locks.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** To override a bundled skill, copy it into the workspace skills folder under the same name and edit the copy there; workspace skills take precedence, and bundle updates do not change that copy.: 3 candidate(s) were offered and the model confirmed none of them.
- **rule** Control which skills an agent sees through OpenClaw’s agent allowlists.: 3 candidate(s) were offered and the model confirmed none of them.
- **rule** Gateway plugins are discovered by scanning `plugins/*/plugin.json` when the server starts.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** With authentication enabled, canvas pages are private by default; the admin dashboard provides public/private and lock controls.: The only words that matched a name, path or route are too short to mean one thing (lock), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Docker must be installed and running for install paths other than the native Linux server install.: The only words that matched a name, path or route are too short to mean one thing (doc, dock, http, need, path, runn, serv), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.

## Gaps

- ⚠️ Rule "Qwen3-TTS voice cloning takes about 37 seconds per voice, an…" was dropped: no grounded source.
- ⚠️ Rule "Groq Orpheus has free-tier rate limits and is described as s…" was dropped: no grounded source.
- ⚠️ Rule "Navigation to URLs that resolve to private, loopback, link-l…" was dropped: no grounded source.
- ⚠️ Rule "Residential IP masking is for browsing and rendering, not fo…" was dropped: no grounded source.
- ⚠️ USP "Residential IP masking support" was dropped: its cited sources do not say it. The quote only describes probing the session’s egress IP; it does not say residential proxies are supported or require operator-provided credentials.
- ⚠️ Rule "Supertonic is the default TTS fallback when no cloud TTS is …" was dropped: its cited sources do not say it. The quote does not identify what “It” refers to or name Supertonic.
- ⚠️ 1 proposed component link(s) were dropped: the model named code that was not among the candidates it was offered.
