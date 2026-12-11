# Business rules

_Each rule is sourced verbatim, marked verifiable (yes/no), and linked to the components it governs._

### Rule 1

Unknown or unregistered gateway IDs fall back to OpenClaw.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "Unknown or unregistered `gateway_id` values fall back to `openclaw`."
- **Components:** _no linked components_

### Rule 2

A plugin is skipped when any environment variable listed in its requires_env field is missing.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "The manager skips the plugin if any `requires_env` var is missing, imports `gateway.py`, looks up `gateway_class` (default `"Gateway"`), verifies it subclasses `GatewayBase`, instantiates it, and registers it under its `gateway_id`."
- **Components:**
  - `services/gateway_manager::GatewayManager._load_plugins`, matched on name "requires_env" in the code of services/gateway_manager.py

### Rule 3

Every canvas write snapshots the previous content, regardless of the write's source.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "**Versioning:** `services/canvas_versioning.py` snapshots previous content into a `.versions/` subdirectory on every write regardless of source, exposed via `/api/canvas/versions/<page_id>` (list, preview, restore)."
- **Components:** _no linked components_

### Rule 4

Canvas data updates merge with existing values rather than replacing them wholesale.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "**Page data:** `GET/POST /api/canvas/data/<filename>` gives a page server-side JSON persistence, with a merge that preserves existing values."
- **Components:** _no linked components_

### Rule 5

Only one profile can be active at a time.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/profiles.md`: "One profile is active at a time, and switching profiles changes the entire agent personality instantly."
- **Components:** _no linked components_

### Rule 6

The built-in default profile cannot be deleted.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/profiles.md`: "The built-in `default` profile ships with every install and cannot be deleted."
- **Components:** _no linked components_

### Rule 7

Every profile must include `id`, `name`, and `system_prompt`; the system prompt must be at least 10 characters.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/profiles.md`: "Every profile requires three fields: `id`, `name`, and `system_prompt`."
  - `repository/docs/customization/profiles.md`: "`system_prompt` | string | Yes | The agent personality and instructions. Minimum 10 characters."
- **Components:** _no linked components_

### Rule 8

Profile IDs must contain only lowercase letters, numbers, and hyphens.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/profiles.md`: "`id` | string | Yes | Unique identifier. Lowercase letters, numbers, and hyphens only (`^[a-z0-9-]+$`)."
- **Components:** _no linked components_

### Rule 9

Profile names may be no longer than 50 characters; descriptions may be no longer than 200 characters.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/profiles.md`: "`name` | string | Yes | Display name shown in the admin panel. Max 50 characters."
  - `repository/docs/customization/profiles.md`: "`description` | string | No | Short description. Max 200 characters."
- **Components:** _no linked components_

### Rule 10

The LLM provider, TTS provider, voice ID, and speech-to-text provider are required profile settings.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/profiles.md`: "`provider` | string | **Required** | One of: `zai`, `clawdbot`, `gateway`, `openai`, `ollama`, `anthropic`, `hume`, `elevenlabs`."
  - `repository/docs/customization/profiles.md`: "`tts_provider` | string | **Required** | One of: `supertonic`, `groq`, `elevenlabs`, `hume`, `qwen3`."
  - `repository/docs/customization/profiles.md`: "`voice_id` | string | **Required** | Voice identifier for the provider (e.g. `"autumn"`, `"troy"`, `"rachel"`)."
  - `repository/docs/customization/profiles.md`: "`provider` | string | **Required** | One of: `deepgram`, `deepgram-streaming`, `deepgram-batch`, `groq`, `webspeech`, `whisper`, `hume`, `elevenlabs`."
- **Components:** _no linked components_

### Rule 11

Activating a profile through the API saves the selection to disk so it survives container restarts.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/profiles.md`: "When a profile is activated via the API, the selection is persisted to disk so it survives container restarts."
- **Components:** _no linked components_

### Rule 12

A profile can require Clerk login, be public despite global authentication, or inherit the global authentication setting.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/profiles.md`: "`required` | boolean or null | `null` | `true` = always require Clerk login. `false` = public even when global auth is on. `null` = inherit global setting."
- **Components:**
  - `tests/test_biz_crt_claimcheck7::test_a_a_generic_create_stores_a_non_boolean_required_as_true`, matched on name "boolean" in test_a_a_generic_create_stores_a_non_boolean_required_as_true; name "requir" in test_a_a_generic_create_stores_a_non_boolean_required_as_true; name "true" in test_a_a_generic_create_stores_a_non_boolean_required_as_true

### Rule 13

Profile activation can be limited to specified Clerk roles; a null role list allows any authenticated user, and an empty list disables the profile.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/profiles.md`: "`allowed_roles` | array or null | `null` | Clerk roles allowed to activate this profile. `null` = any authenticated user. `[]` = disabled. `["admin"]` = admin only."
- **Components:**
  - `profiles/manager::AuthConfig`, matched on name "allowed_roles" in the code of profiles/manager.py

### Rule 14

Creating a profile requires an ID, name, system prompt, LLM provider, and TTS provider. IDs may contain only alphanumeric characters, hyphens, and underscores.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/profiles.md`: "**Required fields:** `id`, `name`, `system_prompt`, `llm.provider`, `voice.tts_provider`."
  - `repository/docs/customization/profiles.md`: "**Validation:** Profile creation validates required fields (`id`, `name`, `system_prompt`, `llm.provider`, `voice.tts_provider`) and checks that the `id` uses only alphanumeric characters, hyphens, and underscores."
- **Components:**
  - `tests/test_profile_manager::TestProfileValidation.test_missing_system_prompt`, matched on name "validation" in TestProfileValidation.test_missing_system_prompt; name "system" in TestProfileValidation.test_missing_system_prompt; name "prompt" in TestProfileValidation.test_missing_system_prompt

### Rule 15

A profile ID cannot be changed through an update; updates change only supplied fields, with sub-objects merged one level deep.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/profiles.md`: "Only the supplied fields are changed."
  - `repository/docs/customization/profiles.md`: "Sub-objects (`llm`, `voice`, `stt`, etc.) are merged one level deep -- you can update `voice.speed` without re-specifying `voice.tts_provider`."
  - `repository/docs/customization/profiles.md`: "The `id` field cannot be changed via update."
- **Components:**
  - `routes/admin::_deep_merge`, matched on name "deep" in _deep_merge; endpoint "updat" in route:/api/admin/plugins/updates; endpoint "update" in route:/api/admin/update/apply; +17 more

### Rule 16

The default profile cannot be deleted.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/profiles.md`: "The `default` profile is protected and cannot be deleted."
- **Components:** _no linked components_

### Rule 17

Selecting a profile is persisted to disk and survives server restarts.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/profiles.md`: "The selection is persisted to disk and survives restarts."
  - `repository/docs/customization/profiles.md`: "**Active profile persistence:** The active profile ID is written to `.active-profile` on disk."
  - `repository/docs/customization/profiles.md`: "On restart, the server reads this file and re-activates the last selected profile."
- **Components:** _no linked components_

### Rule 18

Themes use customizable `primary` and `accent` colors to generate a palette; the documented fixed colors remain the same across themes.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/themes.md`: "Themes define two customizable colors that generate a full palette:"
  - `repository/docs/customization/themes.md`: "These **fixed colors** are preserved across all themes:"
- **Not in the sources:** The quotes do not identify the two customizable colors as `primary` and `accent`.
- **Components:** _no linked components_

### Rule 19

The desktop interface has a separate theme system, and those visual skins apply only within the desktop canvas page.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/themes.md`: "The [Desktop Interface](/features/desktop-interface) has its own theme system for OS-style visual skins (Windows XP, macOS, Ubuntu, Windows 95, Windows 3.1)."
  - `repository/docs/customization/themes.md`: "These are separate from the main color theme and apply only within the desktop canvas page."
- **Components:** _no linked components_

### Rule 20

The active text-to-speech provider is set per profile using `voice.tts_provider`.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/tts-providers.md`: "OpenVoiceUI supports multiple text-to-speech providers. The active provider is set per-profile via `voice.tts_provider`. All TTS is generated server-side and streamed as base64 audio to the browser."
  - `repository/docs/customization/tts-providers.md`: "The active provider is set per-profile via `voice.tts_provider`."
- **Components:** _no linked components_

### Rule 21

Text-to-speech is generated server-side and streamed to the browser as base64 audio.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/tts-providers.md`: "OpenVoiceUI supports multiple text-to-speech providers. The active provider is set per-profile via `voice.tts_provider`. All TTS is generated server-side and streamed as base64 audio to the browser."
  - `repository/docs/customization/tts-providers.md`: "All TTS is generated server-side and streamed as base64 audio to the browser."
- **Components:** _no linked components_

### Rule 22

Supertonic starts automatically with `docker compose up` and does not require an `.env` key.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/customization/tts-providers.md`: "Supertonic is a local TTS server that ships with the Docker setup."
  - `repository/docs/customization/tts-providers.md`: "No `.env` key required — Supertonic starts automatically with `docker compose up`."
- **Components:** _no linked components_

### Rule 23

A canvas page must be a single HTML file with inline CSS and JavaScript; it must not use external stylesheets, script imports, or CDN dependencies.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/extending/building-canvas-pages.md`: "A canvas page is a single `.html` file with inline CSS and JavaScript:"
  - `repository/docs/extending/building-canvas-pages.md`: "**Single file** — All CSS and JS must be inline."
  - `repository/docs/extending/building-canvas-pages.md`: "No external stylesheets or script imports (the iframe is sandboxed)."
  - `repository/docs/extending/building-canvas-pages.md`: "**No CDN dependencies** — Everything must be self-contained."
- **Components:** _no linked components_

### Rule 24

Canvas pages must persist data through the server API, not localStorage.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/extending/building-canvas-pages.md`: "Canvas pages persist data through the server API — **never use `localStorage`**:"
- **Components:** _no linked components_

### Rule 25

Canvas pages should use the OpenVoiceUI dark theme, with dark backgrounds and light text.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/extending/building-canvas-pages.md`: "**Dark theme** — Match the OpenVoiceUI aesthetic."
  - `repository/docs/extending/building-canvas-pages.md`: "Use dark backgrounds (`#0a0a0f` to `#1a1a2e`) with light text."
- **Components:** _no linked components_

### Rule 26

Face plugins must extend BaseFace and implement init(container), setMood(mood), and destroy().

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/extending/building-face-plugins.md`: "Face plugins add custom animated avatars to OpenVoiceUI. They extend the `BaseFace` class and are distributed as plugins."
  - `repository/docs/extending/building-face-plugins.md`: "`init(container)` | Yes | DOM element | Initialize face inside the container"
  - `repository/docs/extending/building-face-plugins.md`: "`setMood(mood)` | Yes | String (one of 7 moods) | Update emotional expression"
  - `repository/docs/extending/building-face-plugins.md`: "`destroy()` | Yes | None | Clean up all resources"
- **Components:**
  - `src/face/BaseFace::BaseFace`, matched on name "BaseFace" in src/face/BaseFace.js

### Rule 27

A face plugin’s manifest must list only the moods that the plugin implements; it does not have to support every mood.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/extending/building-face-plugins.md`: "Your face doesn't have to support all moods."
  - `repository/docs/extending/building-face-plugins.md`: "List only the ones you implement in the `moods` array of your plugin manifest."
- **Components:** _no linked components_

### Rule 28

Face plugins may implement blink() and setAmplitude(amplitude) as optional methods; setAmplitude() is called at about 60 fps during TTS playback.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/extending/building-face-plugins.md`: "`blink()` | No | None | Trigger blink animation"
  - `repository/docs/extending/building-face-plugins.md`: "`setAmplitude(amplitude)` | No | Number (0.0–1.0) | React to audio level"
  - `repository/docs/extending/building-face-plugins.md`: "**Audio reactivity:** `setAmplitude()` is called at ~60fps during TTS playback."
- **Components:** _no linked components_

### Rule 29

Every plugin must include a `plugin.json` file in its root directory.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/extending/plugin-system.md`: "Every plugin must have a `plugin.json` file in its root directory."
- **Components:** _no linked components_

### Rule 30

After installing a catalog plugin, routes and face scripts require a container restart to become fully active; until then, the plugin is marked `installed_pending_restart`.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/extending/plugin-system.md`: "Routes and face scripts require a container restart to become fully active; the plugin is registered with status `"installed_pending_restart"` until then."
- **Components:**
  - `services/plugins::install_plugin`, matched on name "installed_pending_restart" in the code of services/plugins.py

### Rule 31

Canvas page files are copied only when they do not already exist at the destination; existing pages are not overwritten.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/extending/plugin-system.md`: "Files are only copied if they do not already exist at the destination (existing pages are not overwritten)."
- **Components:** _no linked components_

### Rule 32

Users can view agent personas and switch the active agent by selecting a profile.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/admin-dashboard.md`: "View and activate agent personas."
  - `repository/docs/features/admin-dashboard.md`: "Each profile bundles a personality, voice, LLM provider, and feature set."
  - `repository/docs/features/admin-dashboard.md`: "Click to switch the active agent."
- **Not in the sources:** The quotes do not explicitly say that selecting a profile switches the active agent.
- **Components:**
  - `src/admin.html::SrcAdminPage`, matched on named by the model while reading the business documents

### Rule 33

The admin dashboard lets users edit the active agent’s profile, system prompt, features, and workspace files.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/admin-dashboard.md`: "Edit the active agent's configuration across 4 tabs:"
- **Not in the sources:** The quotes do not specify that the editable tabs include the profile, system prompt, features, and workspace files.
- **Components:**
  - `src/admin.html::SrcAdminPage`, matched on named by the model while reading the business documents

### Rule 34

Users can install, manage, and uninstall plugins; the dashboard shows installed plugins and available catalog plugins.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/admin-dashboard.md`: "Install, manage, and uninstall plugins."
  - `repository/docs/features/admin-dashboard.md`: "Shows installed plugins with status and available plugins from the catalog."
- **Components:**
  - `services/plugins::uninstall_plugin`, matched on name "uninstall" in uninstall_plugin; name "plugin" in uninstall_plugin; module "available" in module services; +4 more
  - `src/admin.html::SrcAdminPage`, matched on named by the model while reading the business documents

### Rule 35

Canvas pages can be made public or private, locked to prevent the agent from changing visibility, and deleted with an archive rather than permanent removal.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/admin-dashboard.md`: "Manage all canvas pages:"
- **Not in the sources:** The quotes do not state that pages can be made public or private, locked, or deleted with an archive.
- **Components:**
  - `src/admin.html::SrcAdminPage`, matched on named by the model while reading the business documents

### Rule 36

Users can browse the agent’s workspace, edit text files inline, play audio files, and preview images.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/admin-dashboard.md`: "Browse the agent's workspace directory."
- **Not in the sources:** The quotes do not say users can edit text files inline, play audio files, or preview images.
- **Components:**
  - `src/admin.html::SrcAdminPage`, matched on named by the model while reading the business documents

### Rule 37

Users can view generated songs, play tracks inline, and archive or manage the music library.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/admin-dashboard.md`: "View all generated songs, play tracks inline, and archive/manage the music library."
- **Components:**
  - `routes/music::get_latest_generated_track`, matched on name "generat" in get_latest_generated_track; name "track" in get_latest_generated_track; module "archive" in module routes; +9 more
  - `src/admin.html::SrcAdminPage`, matched on named by the model while reading the business documents

### Rule 38

Users can select and configure LLM, TTS, and STT providers; changes save to the active profile, and provider options depend on configured API keys.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/admin-dashboard.md`: "Select and configure LLM, TTS, and STT providers."
  - `repository/docs/features/admin-dashboard.md`: "Changes save to the active profile."
  - `repository/docs/features/admin-dashboard.md`: "Provider options depend on which API keys are configured in `.env`."
- **Components:**
  - `src/admin.html::SrcAdminPage`, matched on named by the model while reading the business documents

### Rule 39

The creation API cannot overwrite protected system pages, including desktop.html and file-explorer.html; attempts return a 403 response.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/canvas-system.md`: "Certain system pages cannot be overwritten via the creation API."
  - `repository/docs/features/canvas-system.md`: "Currently protected: `desktop.html` and `file-explorer.html`."
  - `repository/docs/features/canvas-system.md`: "Attempts to overwrite them return a `403` response."
- **Components:** _no linked components_

### Rule 40

An admin-only lock prevents the agent from making a page public. The lock is an admin opt-in; an absent key is treated as locked.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/canvas-system.md`: "Admin-only lock that prevents the agent from making the page public. Written explicitly as `false` on every creation and discovery path (pages are the agent's deliverables; the lock is an admin opt-in). An ABSENT key is treated as locked (fail closed) — only entries registered outside the app lack it."
- **Components:**
  - `tests/test_canvas_publish_self_service::TestExplicitLockOnCreation.test_agent_created_page_gets_is_locked_false`, matched on name "creation" in TestExplicitLockOnCreation.test_agent_created_page_gets_is_locked_false; name "lock" in TestExplicitLockOnCreation.test_agent_created_page_gets_is_locked_false; name "false" in TestExplicitLockOnCreation.test_agent_created_page_gets_is_locked_false
  - `tests/test_canvas_publish_self_service::TestExplicitLockOnCreation.test_discovered_file_gets_is_locked_false`, matched on name "creation" in TestExplicitLockOnCreation.test_discovered_file_gets_is_locked_false; name "lock" in TestExplicitLockOnCreation.test_discovered_file_gets_is_locked_false; name "false" in TestExplicitLockOnCreation.test_discovered_file_gets_is_locked_false
  - `tests/test_canvas_publish_self_service::TestExplicitLockOnCreation.test_discovery_preserves_an_existing_explicit_lock`, matched on name "creation" in TestExplicitLockOnCreation.test_discovery_preserves_an_existing_explicit_lock; name "lock" in TestExplicitLockOnCreation.test_discovery_preserves_an_existing_explicit_lock; name "discovery" in TestExplicitLockOnCreation.test_discovery_preserves_an_existing_explicit_lock
  - `tests/test_canvas_publish_self_service::TestSyncNeverFlipsAnExistingEntry.test_legacy_file_keyed_entry_keeps_its_absent_lock_across_an_unauth_manifest_get`, matched on name "absent" in TestSyncNeverFlipsAnExistingEntry.test_legacy_file_keyed_entry_keeps_its_absent_lock_across_an_unauth_manifest_get; name "lock" in TestSyncNeverFlipsAnExistingEntry.test_legacy_file_keyed_entry_keeps_its_absent_lock_across_an_unauth_manifest_get; description "app" in its description

### Rule 41

Outbound connections from canvas pages to arbitrary domains are blocked to prevent data exfiltration from prompt-injected scripts.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/canvas-system.md`: "Outbound connections to arbitrary domains are blocked to prevent data exfiltration from prompt-injected scripts."
- **Components:** _no linked components_

### Rule 42

The desktop can be opened by the agent with `[CANVAS:desktop]` and is typically the default page on first load.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/desktop-interface.md`: "The agent can open the desktop with `[CANVAS:desktop]`, and it's typically the default page shown on first load."
- **Components:**
  - `default-pages/desktop.html::DefaultPagesDesktopPage`, matched on named by the model while reading the business documents

### Rule 43

When the agent creates a canvas page, it appears as a desktop icon on the next load.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/desktop-interface.md`: "Desktop icons are dynamically generated from the canvas manifest (`/api/canvas/manifest`)."
  - `repository/docs/features/desktop-interface.md`: "When the agent creates a new canvas page, it automatically appears as a desktop icon on next load."
- **Components:**
  - `default-pages/desktop.html::DefaultPagesDesktopPage`, matched on named by the model while reading the business documents

### Rule 44

Canvas pages can be starred, categorized, and given custom voice aliases, which are reflected in the desktop view.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/desktop-interface.md`: "Pages can be starred, categorized, and given custom voice aliases — all reflected in the desktop view."
- **Components:**
  - `default-pages/desktop.html::DefaultPagesDesktopPage`, matched on named by the model while reading the business documents

### Rule 45

Not all faces support moods: the Halo Smoke Orb reacts to audio amplitude only, while EyeFace uses moods to adjust eyelid shape and expression.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/faces.md`: "Not all faces support moods."
  - `repository/docs/features/faces.md`: "The Halo Smoke Orb is audio-reactive only."
  - `repository/docs/features/faces.md`: "EyeFace uses moods to adjust eyelid shape and expression."
- **Components:**
  - `src/face/HaloSmokeFace::src/face/HaloSmokeFace.js`, matched on name "halo" in src/face/HaloSmokeFace.js; name "smoke" in src/face/HaloSmokeFace.js; name "face" in src/face/HaloSmokeFace.js; +8 more
  - `src/face/EyeFace::EyeFace`, matched on name "eye" in EyeFace; name "face" in EyeFace; module "smoke" in module src/face; +8 more

### Rule 46

The active face is set per profile or can be switched from the admin dashboard.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/faces.md`: "The active face is set per-profile via `ui.face_mode` in the profile JSON, or switched from the admin dashboard."
- **Components:**
  - `src/admin.html::SrcAdminPage`, matched on named by the model while reading the business documents

### Rule 47

Image-generation API calls carrying the internal X-Agent-Key header are refused with a 403 before a provider is called, unless agent generation is enabled for the install. A person signed in to the UI can still generate images, and the saved-design endpoint is not gated.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/image-generation.md`: "`POST /api/image-gen`, `POST /api/image-gen/enhance` and `POST /api/fal/image` refuse a call that carries the internal `X-Agent-Key` header (the tenant agent) with `403` `{"code": "agent_image_gen_refused", "send_to": "mac-claude@mesh", "how": "..."}`, before any provider is called."
  - `repository/docs/features/image-generation.md`: "A person signed in to the UI still generates, and `/api/image-gen/saved` is not gated."
  - `repository/docs/features/image-generation.md`: "`IMAGE_GEN_ALLOW_AGENT=1` lets agents generate on an install that wants it; `IMAGE_GEN_AGENT_ROUTE` replaces the hint text."
- **Components:**
  - `routes/image_gen::routes/image_gen.py`, matched on name "agent_image_gen_refused" in the code of routes/image_gen.py; name "gen" in routes/image_gen.py; name "image" in routes/image_gen.py; +24 more
  - `services/agent_image_gate::agent_image_refusal`, matched on name "agent_image_gen_refused" in the code of services/agent_image_gate.py
  - `services/agent_image_gate::services/agent_image_gate.py`, matched on name "IMAGE_GEN_ALLOW_AGENT" in the code of services/agent_image_gate.py
  - `default-pages/ai-image-creator.html::DefaultPagesAiImageCreatorPage`, matched on named by the model while reading the business documents

### Rule 48

With login enabled, music generation and other paid actions require a signed-in session or the agent key; the listed read-only GET actions remain public.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/music-system.md`: "With login enabled, generation (and every other paid action) needs a signed-in session or the agent key on GET as well as POST; only `list`, `list_jingles`, `jingle_styles`, `status` and `credits` stay public on GET."
- **Components:**
  - `app::create_app`, matched on name "list_jingles" in the code of app.py
  - `routes/suno::handle_suno`, matched on name "list_jingles" in the code of routes/suno.py
  - `routes/suno::_action_list`, matched on name "list_jingles" in the code of routes/suno.py
  - `routes/suno::_action_list_jingles`, matched on name "jingl" in _action_list_jingles; name "action" in _action_list_jingles; name "list" in _action_list_jingles; +11 more

### Rule 49

Deleting a generated song archives it by renaming it to `.deleted`; the original file remains on disk.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/music-system.md`: "Deleting a generated song renames the file to `.deleted` instead of removing it."
  - `repository/docs/features/music-system.md`: "The original file is always preserved on disk."
- **Components:** _no linked components_

### Rule 50

Admin → Connectors presents outside services as cards with a Connect button; Admin → Connections remains the key-pasting fallback.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/one-click-connectors.md`: "Admin → **Connectors** is a card per outside service with one **Connect** button (OAuth). The client signs in with the service and approves access. Nobody finds or pastes a key. Admin → **Connections**, the key-pasting list, stays as the fallback."
- **Components:** _no linked components_

### Rule 51

A connector card stays disabled until both provider environment variables are set.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/one-click-connectors.md`: "Each card stays disabled ("Not available yet") until both env vars for its provider are set."
- **Components:**
  - `tests/test_vault_connectors::TestOAuth.test_connectors_disabled_until_platform_app_registered`, matched on name "disabl" in TestOAuth.test_connectors_disabled_until_platform_app_registered; name "until" in TestOAuth.test_connectors_disabled_until_platform_app_registered; name "connector" in TestOAuth.test_connectors_disabled_until_platform_app_registered; +1 more

### Rule 52

For Supabase, the user selects a project from the organizations and projects they granted access to; if the saved Project URL points outside the connected organization, the picker explains that case.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/one-click-connectors.md`: "`supabase_connect` | Supabase | lists the orgs and projects the user granted; the user picks the project their app uses; fills the existing `supabase` credential (`url`, `anon_key`, `service_role_key`) from the Management API | `SUPABASE_OAUTH_CLIENT_ID` / `_SECRET`"
  - `repository/docs/features/one-click-connectors.md`: "**Picker**: `GET /v1/organizations`, `GET /v1/projects` (plus `GET /v1/profile` for the email, best effort)."
  - `repository/docs/features/one-click-connectors.md`: "If the currently saved Project URL points to a project outside the connected org, the picker says so in plain words."
- **Components:**
  - `routes/vault::supabase_select`, matched on name "select" in supabase_select; name "supabase" in supabase_select; description "management" in its description; +33 more
  - `routes/vault::supabase_projects`, matched on name "supabase" in supabase_projects; name "project" in supabase_projects; description "organization" in its description; +32 more

### Rule 53

Supabase credentials are checked against the project in the saved URL. A mismatched legacy JWT project reference or a secret/publishable key in the wrong box fails offline; successful service-key and anon-key checks require their respective requests to return 200.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/one-click-connectors.md`: "Every save of the `supabase` credential is checked against the project in box 1."
  - `repository/docs/features/one-click-connectors.md`: "legacy JWT key whose `ref` differs from the URL's project ref | **fail**, offline, names both projects"
  - `repository/docs/features/one-click-connectors.md`: "secret key in the anon box, or publishable key in the service box | **fail**, offline"
  - `repository/docs/features/one-click-connectors.md`: "service key: `GET <url>/rest/v1/` with `apikey` → 200 | **pass**"
  - `repository/docs/features/one-click-connectors.md`: "anon key: `GET <url>/auth/v1/settings` with `apikey` → 200 | **pass**"
- **Components:**
  - `tests/test_vault_connectors::TestSupabaseValidation.test_publishable_key_in_service_box_fails`, matched on name "publishable" in TestSupabaseValidation.test_publishable_key_in_service_box_fails; name "box" in TestSupabaseValidation.test_publishable_key_in_service_box_fails; name "supabase" in TestSupabaseValidation.test_publishable_key_in_service_box_fails; +2 more
  - `services/connectors::_saved_supabase_ref`, matched on name "ref" in _saved_supabase_ref; name "saved" in _saved_supabase_ref; name "supabase" in _saved_supabase_ref; +11 more
  - `tests/test_vault_connectors::TestSupabaseValidation.test_service_role_key_in_anon_box_fails`, matched on name "box" in TestSupabaseValidation.test_service_role_key_in_anon_box_fails; name "anon" in TestSupabaseValidation.test_service_role_key_in_anon_box_fails; name "supabase" in TestSupabaseValidation.test_service_role_key_in_anon_box_fails; +2 more
  - `tests/test_vault_connectors::TestSupabaseValidation.test_keys_from_another_project_fail_offline_and_name_both_projects`, matched on name "supabase" in TestSupabaseValidation.test_keys_from_another_project_fail_offline_and_name_both_projects; name "offline" in TestSupabaseValidation.test_keys_from_another_project_fail_offline_and_name_both_projects; name "project" in TestSupabaseValidation.test_keys_from_another_project_fail_offline_and_name_both_projects; +2 more
  - `tests/test_vault_connectors::TestPastePath.test_partial_save_is_checked_against_the_saved_url`, matched on name "saved" in TestPastePath.test_partial_save_is_checked_against_the_saved_url; name "save" in TestPastePath.test_partial_save_is_checked_against_the_saved_url; name "url" in TestPastePath.test_partial_save_is_checked_against_the_saved_url; +1 more
  - `tests/test_vault_connectors::TestProjectUrlGuard.test_unresolvable_host_still_runs_the_offline_checks`, matched on name "offline" in TestProjectUrlGuard.test_unresolvable_host_still_runs_the_offline_checks; name "project" in TestProjectUrlGuard.test_unresolvable_host_still_runs_the_offline_checks; name "url" in TestProjectUrlGuard.test_unresolvable_host_still_runs_the_offline_checks; +1 more

### Rule 54

An invalid API key response fails validation; an unreachable service, timeout, 5xx/540, or other unrecognized result is saved as unverified.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/one-click-connectors.md`: "401/403 with "Invalid API key" | **fail**: "different project, or deleted/rotated""
  - `repository/docs/features/one-click-connectors.md`: "unreachable, timeout, 5xx/540, anything else | **cannot_tell**, saved but marked unverified"
- **Not in the sources:** The quotes specify a 401/403 response containing “Invalid API key,” not every invalid API key response.
- **Components:**
  - `tests/test_vault_connectors::TestSupabaseValidation.test_paused_project_5xx_is_cannot_tell`, matched on name "5xx" in TestSupabaseValidation.test_paused_project_5xx_is_cannot_tell; name "validation" in TestSupabaseValidation.test_paused_project_5xx_is_cannot_tell; name "tell" in TestSupabaseValidation.test_paused_project_5xx_is_cannot_tell; +2 more
  - `tests/test_vault_connectors::TestSupabaseValidation.test_right_project_but_rotated_key`, matched on name "rotat" in TestSupabaseValidation.test_right_project_but_rotated_key; name "validation" in TestSupabaseValidation.test_right_project_but_rotated_key; name "project" in TestSupabaseValidation.test_right_project_but_rotated_key
  - `tests/test_vault_connectors::TestSupabaseValidation.test_unreachable_is_cannot_tell_never_pass`, matched on name "unreachable" in TestSupabaseValidation.test_unreachable_is_cannot_tell_never_pass; name "validation" in TestSupabaseValidation.test_unreachable_is_cannot_tell_never_pass; name "tell" in TestSupabaseValidation.test_unreachable_is_cannot_tell_never_pass; +1 more
  - `tests/test_vault_connectors::TestSupabaseValidation.test_invalid_api_key_401_is_a_plain_words_fail`, matched on name "invalid" in TestSupabaseValidation.test_invalid_api_key_401_is_a_plain_words_fail; name "validation" in TestSupabaseValidation.test_invalid_api_key_401_is_a_plain_words_fail; name "fail" in TestSupabaseValidation.test_invalid_api_key_401_is_a_plain_words_fail

### Rule 55

A failed credential is not saved by default; the response is 422 and the UI offers “Save anyway.”

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/one-click-connectors.md`: "A **fail** is not saved."
  - `repository/docs/features/one-click-connectors.md`: "The response is 422 and the UI offers "Save anyway"."
- **Components:**
  - `tests/test_vault_connectors::TestProjectUrlGuard.test_malformed_url_save_is_422_with_save_anyway_not_500`, matched on name "anyway" in TestProjectUrlGuard.test_malformed_url_save_is_422_with_save_anyway_not_500; name "save" in TestProjectUrlGuard.test_malformed_url_save_is_422_with_save_anyway_not_500

### Rule 56

The credential card shows a validation status rather than plain “Connected” when a validator exists.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/one-click-connectors.md`: "The card shows *Working* / *Rejected by provider* / *Saved, not verified* / *Saved, not checked yet*, and never plain "Connected", for a credential that has a validator."
- **Components:** _no linked components_

### Rule 57

The Test button runs the same check used for credential validation.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/one-click-connectors.md`: "The **Test** button runs the same check."
- **Components:** _no linked components_

### Rule 58

Disconnect revokes the refresh token and moves the token file aside; previously filled project keys remain saved.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/one-click-connectors.md`: "**Disconnect**: the refresh token is revoked with `POST /v1/oauth/revoke`, then the token file is moved aside to `.revoked`."
  - `repository/docs/features/one-click-connectors.md`: "The filled project keys stay saved."
- **Components:**
  - `tests/test_vault_connectors::TestOAuth.test_disconnect_revokes_and_keeps_token_file_aside`, matched on name "aside" in TestOAuth.test_disconnect_revokes_and_keeps_token_file_aside; name "revok" in TestOAuth.test_disconnect_revokes_and_keeps_token_file_aside; name "disconnect" in TestOAuth.test_disconnect_revokes_and_keeps_token_file_aside; +1 more
  - `routes/vault::oauth_disconnect`, matched on name "disconnect" in oauth_disconnect; name "oauth" in oauth_disconnect; endpoint "project" in route:/api/vault/connectors/supabase/projects; +4 more

### Rule 59

Continuous mode accumulates recognized speech and sends it after silence indicates the user has finished speaking.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/voice-stt-flow.md`: "STT runs continuously, transcribing everything the user says."
  - `repository/docs/features/voice-stt-flow.md`: "Silence detection determines when the user has finished speaking and triggers the send."
  - `repository/docs/features/voice-stt-flow.md`: "Silence detection is the mechanism that decides when the user has finished speaking in continuous mode."
  - `repository/docs/features/voice-stt-flow.md`: "It works by accumulating text across multiple Chrome `SpeechRecognition` results and sending only after a period of silence."
- **Components:** _no linked components_

### Rule 60

In push-to-talk mode, the user holds the button to speak and releases it to send the accumulated text; this mode does not use silence detection.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/voice-stt-flow.md`: "The user holds a button to speak, releases to send."
  - `repository/docs/features/voice-stt-flow.md`: "PTT bypasses silence detection entirely."
- **Components:** _no linked components_

### Rule 61

Wake-word listening can be configured per profile; the documented default wake phrase is "wake up".

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/voice-stt-flow.md`: "A passive listening mode that waits for a trigger phrase before starting a full conversation:"
  - `repository/docs/features/voice-stt-flow.md`: "`wake_words` | array or null | `["wake up"]` | Phrases that trigger wake word detection"
- **Not in the sources:** The quotes do not say wake-word listening is configurable per profile.
- **Components:**
  - `profiles/manager::STTConfig`, matched on name "wake_words" in the code of profiles/manager.py
  - `src/admin.html::SrcAdminPage`, matched on name "wake_words" in the code of src/admin.html
  - `src/app::init`, matched on name "wake_words" in the code of src/app.js

### Rule 62

The speech-to-text provider is selected per profile.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/voice-stt-flow.md`: "OpenVoiceUI supports multiple STT backends."
  - `repository/docs/features/voice-stt-flow.md`: "The provider is selected per-profile."
- **Components:** _no linked components_

### Rule 63

While text-to-speech is playing, speech recognition is muted; recognition resumes after playback stops.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/features/voice-stt-flow.md`: "When TTS plays the AI's response through the speaker, the microphone picks up that audio."
  - `repository/docs/features/voice-stt-flow.md`: "OpenVoiceUI prevents this with a mute/unmute cycle:"
  - `repository/docs/features/voice-stt-flow.md`: "When TTS begins playing (`tts.onSpeakingChange(true)`):"
  - `repository/docs/features/voice-stt-flow.md`: "When TTS stops playing (`tts.onSpeakingChange(false)`):"
- **Components:** _no linked components_

### Rule 64

OpenVoiceUI needs at least one LLM provider to power conversations.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/getting-started/configuration.md`: "OpenVoiceUI needs at least one LLM provider to power conversations."
- **Components:** _no linked components_

### Rule 65

Without Clerk keys, the app runs open with no login required; setting a Clerk publishable key enables Clerk login.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/getting-started/configuration.md`: "`CLERK_PUBLISHABLE_KEY` | Enables Clerk login. Leave unset for open access (single-user installs)."
  - `repository/docs/getting-started/configuration.md`: "Without Clerk keys, the app runs open -- no login required."
- **Components:** _no linked components_

### Rule 66

Canvas pages require login only when CANVAS_REQUIRE_AUTH is set to true.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/getting-started/configuration.md`: "`CANVAS_REQUIRE_AUTH` | Set to `true` to require login for canvas pages."
- **Not in the sources:** The quote says setting the variable to true requires login, but does not say this is the only condition that can require login.
- **Components:** _no linked components_

### Rule 67

When CANVAS_REQUIRE_AUTH=true, configured UPLOADS_PRIVATE_PREFIXES are enforced in every UPLOADS_AUTH_MODE; the built-in field-dock/ and sms/ prefixes cannot be removed.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/getting-started/configuration.md`: "`UPLOADS_PRIVATE_PREFIXES` | Extra always-private `uploads/` subfolders, comma-separated (e.g. `receipts/,leads/`). Enforced in every `UPLOADS_AUTH_MODE` when `CANVAS_REQUIRE_AUTH=true`, matched on the resolved path. The built-in `field-dock/` and `sms/` cannot be removed."
- **Components:**
  - `tests/test_uploads_private_areas::test_private_enforced_in_every_mode`, matched on name "enforc" in test_private_enforced_in_every_mode; name "mode" in test_private_enforced_in_every_mode; name "private" in test_private_enforced_in_every_mode; +1 more

### Rule 68

HTTPS is required in production; HTTP localhost works for local development.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/getting-started/configuration.md`: "HTTPS is required in production; HTTP localhost works for local development."
- **Components:** _no linked components_

### Rule 69

Chrome or Edge is recommended; Firefox has limited Web Speech API support.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/getting-started/configuration.md`: "Chrome or Edge is recommended -- Firefox has limited Web Speech API support."
- **Components:** _no linked components_

### Rule 70

Users must have Docker installed and running for any installation method.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/getting-started/installation.md`: "OpenVoiceUI runs as a set of Docker containers. **[Docker](https://docs.docker.com/get-docker/) must be installed and running for all install methods."
- **Components:** _no linked components_

### Rule 71

Orpheus TTS requires a Groq API key.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/getting-started/installation.md`: "**Groq API key** (required) -- for Orpheus TTS."
- **Components:** _no linked components_

### Rule 72

Deepgram is optional for streaming STT; if it is skipped, the product falls back to browser-native Web Speech.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/getting-started/installation.md`: "**Deepgram API key** (optional) -- for streaming STT."
  - `repository/docs/getting-started/installation.md`: "Falls back to browser-native Web Speech if skipped."
- **Components:** _no linked components_

### Rule 73

Users must configure at least one AI provider key: Z.AI, Anthropic, or OpenAI.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/getting-started/installation.md`: "**AI provider key** -- at least one of: Z.AI, Anthropic, or OpenAI."
- **Components:** _no linked components_

### Rule 74

OpenVoiceUI uses OpenClaw as its AI gateway.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/getting-started/openclaw-requirements.md`: "OpenVoiceUI uses [OpenClaw](https://openclaw.ai) as its AI gateway."
- **Components:**
  - `services/gateways/openclaw::OpenClawGateway.abort_active_run`, matched on name "claw" in OpenClawGateway.abort_active_run; name "gateway" in OpenClawGateway.abort_active_run; name "run" in OpenClawGateway.abort_active_run; +4 more

### Rule 75

For an existing OpenClaw installation, the stated minimum version is openclaw@2026.3.1; openclaw@2026.3.13 is the tested version.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/getting-started/openclaw-requirements.md`: "This doc is for users who want to connect OpenVoiceUI to an **existing** OpenClaw installation."
  - `repository/docs/getting-started/openclaw-requirements.md`: "**Tested** | `openclaw@2026.3.13`"
  - `repository/docs/getting-started/openclaw-requirements.md`: "**Minimum** | `openclaw@2026.3.1`"
- **Components:** _no linked components_

### Rule 76

Docker Compose users do not need to follow the separate OpenClaw requirements document because the included Docker image is preconfigured with the correct version and settings.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/getting-started/openclaw-requirements.md`: "**If you're using Docker (`docker compose up`), you don't need this doc** -- the included Docker image is pre-configured with the correct version and settings."
- **Components:** _no linked components_

### Rule 77

Voice TTS requires the complete response for speech synthesis; streaming partial chunks can result in choppy or repeated audio.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/getting-started/openclaw-requirements.md`: "`blockStreamingDefault: "on"` | Voice TTS needs the complete response to synthesize speech. Streaming partial chunks causes choppy/repeated audio."
- **Components:**
  - `tts_providers/base_provider::CloneCapableTTSProvider.synthesize`, matched on name "synthesize" in CloneCapableTTSProvider.synthesize; name "tts" in CloneCapableTTSProvider.synthesize; module "result" in module tts_providers; +4 more

### Rule 78

Planned: Canvas-portal employees would only be able to access pages assigned to them; requests for unassigned pages would be denied.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/jambot/canvas-employee-portal-spec.md`: "**Status:** PLANNED — ready for development **Origin:** Mike SMS 2026-07-30 — tenants want to give employees access to specific canvas pages without exposing the full OVU voice agent dashboard."
- **Not in the sources:** The quotes do not say that requests for unassigned pages would be denied.
- **Components:** _no linked components_

### Rule 79

Planned: The portal would not show employees the voice agent, admin panel, other tenants’ pages, or unassigned pages, including pages marked public.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/jambot/canvas-employee-portal-spec.md`: "**Status:** PLANNED — ready for development **Origin:** Mike SMS 2026-07-30 — tenants want to give employees access to specific canvas pages without exposing the full OVU voice agent dashboard."
- **Not in the sources:** The quotes do not specify that the portal excludes the admin panel, other tenants’ pages, or unassigned pages, including public ones.
- **Components:** _no linked components_

### Rule 80

Planned: An employee’s effective page access would be the union of their individually assigned pages and the pages assigned to groups they belong to.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/jambot/canvas-employee-portal-spec.md`: "**Status:** PLANNED — ready for development **Origin:** Mike SMS 2026-07-30 — tenants want to give employees access to specific canvas pages without exposing the full OVU voice agent dashboard."
  - `repository/docs/jambot/canvas-employee-portal-spec.md`: "Effective pages for an employee = their own `page_ids` UNION any group `page_ids` they belong to."
- **Components:** _no linked components_

### Rule 81

A tenant’s browsing context is isolated from other tenants’ cookies and storage.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/jambot/co-browsing-system-overview.md`: "Per-tenant isolation is by Playwright `BrowserContext` (separate cookies/storage), not separate containers."
- **Components:** _no linked components_

### Rule 82

The viewer does not allow closing the last tab.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/jambot/co-browsing-system-overview.md`: "Never closes the last tab."
- **Components:** _no linked components_

### Rule 83

A tool not included in a profile’s capability allowlist is not sent to the model.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "Every tool carries a `capability` tag."
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "Every profile carries an allowlist."
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "A tool not in the profile's allowlist is **not sent** to the model at all — it never learns the tool exists."
- **Components:** _no linked components_

### Rule 84

A server_async tool that shells out, such as code_task, requires both dangerous: true in the catalog and an explicit profile opt-in.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "`server_async` tools that shell out (`code_task`) additionally require an explicit `dangerous: true` in the catalog and an explicit profile opt-in."
- **Components:**
  - `services/tool_catalog::ToolDef`, matched on name "server_async" in the code of services/tool_catalog.py
  - `routes/tools::_profile_tool_grants`, matched on name "code_task" in the code of routes/tools.py

### Rule 85

Every tool invocation is logged with the profile, tool, parameters, and user ID.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "Every invocation is logged with `{profile, tool, params, user_id}` — the surface must be auditable after the fact, not just gated before it."
- **Components:**
  - `routes/tools::_log_invocation`, matched on name "invocation" in _log_invocation; path "tool" in routes/tools; module "logg" in module routes; +11 more

### Rule 86

Grok Voice is limited to one tenant while its API key is available only in the test-dev environment.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "`XAI_API_KEY` exists only in `test-dev`'s compose `.env` — **not** in `/mnt/system/base/.platform-keys.env`."
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "Grok Voice is one-tenant until that moves."
- **Components:** _no linked components_

### Rule 87

Grok Voice’s voice and model are not profile-configurable.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/jambot/voice-agent-tool-bus.md`: "Grok voice (`Celeste`) and model (`grok-voice-think-fast-1.0`, hardcoded in the `server.py` proxy URL) are not profile-configurable."
- **Components:** _no linked components_

### Rule 88

When an agent response contains bracket tags, the frontend strips the tags from the displayed response and executes the corresponding action.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/agent-tags.md`: "OpenVoiceUI uses bracket tags (`[TAG:value]`) in agent responses to trigger actions in the UI. The agent includes these tags in its text output, and the frontend strips them before displaying the response and executes the corresponding action."
- **Components:**
  - `src/app::extractBracketJsonTags`, matched on name "bracket" in extractBracketJsonTags; name "tag" in extractBracketJsonTags; module "strip" in module src; +3 more

### Rule 89

Canvas tags can open a page by ID, open the page picker, or load an external URL in the canvas iframe.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/agent-tags.md`: "`[CANVAS:page-id]` | Open a canvas page by ID in the iframe"
  - `repository/docs/reference/agent-tags.md`: "`[CANVAS_MENU]` | Open the page picker / canvas menu"
  - `repository/docs/reference/agent-tags.md`: "`[CANVAS_URL:https://...]` | Load an external URL in the canvas iframe"
- **Components:**
  - `src/app::resolveCanvasUrl`, matched on name "CANVAS_URL" in the code of src/app.js
  - `src/app::openCanvasUrlTag`, matched on name "CANVAS_URL" in the code of src/app.js

### Rule 90

Music tags can play a random or named library track, stop playback, skip to the next track, and minimize or expand the player.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/agent-tags.md`: "`[MUSIC_PLAY]` | Play a random track from the library"
  - `repository/docs/reference/agent-tags.md`: "`[MUSIC_PLAY:track name]` | Play a specific track by name"
  - `repository/docs/reference/agent-tags.md`: "`[MUSIC_STOP]` | Stop music playback"
  - `repository/docs/reference/agent-tags.md`: "`[MUSIC_NEXT]` | Skip to the next track"
  - `repository/docs/reference/agent-tags.md`: "`[MUSIC_MINIMIZE]` | Shrink the music player to the mini bar"
  - `repository/docs/reference/agent-tags.md`: "`[MUSIC_EXPAND]` | Restore the full music player"
- **Components:**
  - `src/app::VoiceConversation`, matched on name "MUSIC_MINIMIZE" in the code of src/app.js
  - `routes/airadio_bridge::queue_random`, matched on name "random" in queue_random; module "next" in module routes; endpoint "play" in route:/api/airadio/play; +12 more

### Rule 91

A Suno tag generates an AI song from a description; Spotify tags play a song, optionally filtered by artist; SOUND plays a DJ soundboard effect.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/agent-tags.md`: "`[SUNO_GENERATE:description]` | Generate an AI song via Suno (~45 seconds)"
  - `repository/docs/reference/agent-tags.md`: "`[SPOTIFY:song name]` | Play from Spotify"
  - `repository/docs/reference/agent-tags.md`: "`[SPOTIFY:song name\|artist]` | Play from Spotify with artist filter"
  - `repository/docs/reference/agent-tags.md`: "`[SOUND:name]` | Play a DJ soundboard effect"
- **Components:**
  - `routes/airadio_bridge::queue_artist`, matched on name "artist" in queue_artist; module "optionally" in module routes; endpoint "play" in route:/api/airadio/play; +15 more

### Rule 92

MOOD tags set the face to the specified expression.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/agent-tags.md`: "`[MOOD:neutral]` | Set face to neutral expression"
  - `repository/docs/reference/agent-tags.md`: "`[MOOD:happy]` | Set face to happy expression"
  - `repository/docs/reference/agent-tags.md`: "`[MOOD:sad]` | Set face to sad expression"
  - `repository/docs/reference/agent-tags.md`: "`[MOOD:angry]` | Set face to angry expression"
  - `repository/docs/reference/agent-tags.md`: "`[MOOD:thinking]` | Set face to thinking expression"
  - `repository/docs/reference/agent-tags.md`: "`[MOOD:surprised]` | Set face to surprised expression"
  - `repository/docs/reference/agent-tags.md`: "`[MOOD:listening]` | Set face to listening expression"
- **Not in the sources:** The quotes list specific expressions but do not say that arbitrary specified expressions are supported.
- **Components:** _no linked components_

### Rule 93

SLEEP ends the conversation and returns to wake-word mode; SESSION_RESET clears conversation history and restarts the session; REGISTER_FACE captures and saves a named face from the camera.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/agent-tags.md`: "`[SLEEP]` | End the conversation and return to wake-word mode"
  - `repository/docs/reference/agent-tags.md`: "`[SESSION_RESET]` | Clear conversation history and restart the session"
  - `repository/docs/reference/agent-tags.md`: "`[REGISTER_FACE:name]` | Capture a face from the camera and save it with a name"
- **Components:**
  - `src/core/VoiceSession::VoiceSession`, matched on name "SESSION_RESET" in the code of src/core/VoiceSession.js

### Rule 94

Canvas page-interaction tags can scroll to, click, fill, or highlight an element; navigate to or open a URL; read page content; wait; and start or complete a tracked task.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/agent-tags.md`: "These tags enable the agent to interact with web pages loaded in the canvas iframe:"
  - `repository/docs/reference/agent-tags.md`: "`[SCROLL:[selector]]` | Scroll to an element"
  - `repository/docs/reference/agent-tags.md`: "`[CLICK:[selector]]` | Click an element"
  - `repository/docs/reference/agent-tags.md`: "`[FILL:[selector]]` | Fill an input field"
  - `repository/docs/reference/agent-tags.md`: "`[HIGHLIGHT:[selector]]` | Highlight an element"
  - `repository/docs/reference/agent-tags.md`: "`[NAVIGATE:[url]]` | Navigate to a URL"
  - `repository/docs/reference/agent-tags.md`: "`[OPEN_TAB:[url]]` | Open a URL in a new tab"
  - `repository/docs/reference/agent-tags.md`: "`[READ_PAGE]` | Read the current page content"
  - `repository/docs/reference/agent-tags.md`: "`[WAIT:seconds]` | Wait for a specified duration"
  - `repository/docs/reference/agent-tags.md`: "`[START_TASK:[selector]]` | Begin a tracked task"
  - `repository/docs/reference/agent-tags.md`: "`[TASK_COMPLETE:[selector]]` | Mark a task as complete"
- **Components:**
  - `deploy/browse-service/server::BrowseService._navigate`, matched on name "navigate" in BrowseService._navigate; module "interact" in module deploy/browse-service; description "url" in its description; +3 more

### Rule 95

All endpoints accept and return JSON unless otherwise noted.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "All endpoints accept and return JSON unless otherwise noted."
- **Components:** _no linked components_

### Rule 96

Injected user messages are limited to 4,000 characters.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "`message` | string | yes | User text to inject (max 4000 chars)"
- **Components:** _no linked components_

### Rule 97

TTS text input is limited to 2,000 characters; the documented speech speeds range from 0.5 to 2.0, and supported language codes are en, ko, es, pt, fr, zh, ja, and de.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "`text` | string | yes | Text to synthesize (max 2000 chars)"
  - `repository/docs/reference/api.md`: "`lang` | string | no | Language code: `en`, `ko`, `es`, `pt`, `fr`, `zh`, `ja`, `de`"
  - `repository/docs/reference/api.md`: "`speed` | float | no | Speech speed (0.5 - 2.0)"
- **Components:**
  - `tts_providers/base_provider::CloneCapableTTSProvider.synthesize`, matched on name "synthesize" in CloneCapableTTSProvider.synthesize; name "tts" in CloneCapableTTSProvider.synthesize; module "lang" in module tts_providers; +5 more

### Rule 98

The protected system pages desktop.html and file-explorer.html cannot be overwritten through the canvas page endpoint.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Protected system pages (`desktop.html`, `file-explorer.html`) cannot be overwritten via this endpoint (returns 403)."
- **Components:** _no linked components_

### Rule 99

Only cloned voices with the clone_ prefix can be retired; retiring one renames its directory rather than deleting it.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Only voices with the `clone_` prefix can be retired."
  - `repository/docs/reference/api.md`: "The voice directory is renamed (not deleted)."
- **Not in the sources:** The quotes do not say that voices with the clone_ prefix are cloned voices.
- **Components:**
  - `tests/test_voice_clone_seam::TestRetiredClonesLeaveTheList.test_qwen3_delete_route_then_list`, matched on name "retir" in TestRetiredClonesLeaveTheList.test_qwen3_delete_route_then_list; name "clon" in TestRetiredClonesLeaveTheList.test_qwen3_delete_route_then_list; path "clone" in tests/test_voice_clone_seam
  - `tests/test_voice_clone_seam::TestRetiredClonesLeaveTheList.test_qwen3_local_disable_then_list`, matched on name "retir" in TestRetiredClonesLeaveTheList.test_qwen3_local_disable_then_list; name "clon" in TestRetiredClonesLeaveTheList.test_qwen3_local_disable_then_list; path "clone" in tests/test_voice_clone_seam

### Rule 100

Use /api/tts/generate instead of the deprecated legacy Supertonic TTS endpoint.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "**Deprecated** -- use `/api/tts/generate` instead."
  - `repository/docs/reference/api.md`: "Legacy endpoint for Supertonic TTS generation."
- **Components:**
  - `routes/conversation::supertonic_tts_endpoint`, matched on name "supertonic" in supertonic_tts_endpoint; name "endpoint" in supertonic_tts_endpoint; name "tts" in supertonic_tts_endpoint; +3 more

### Rule 101

Only a tenant agent can self-publish an unlocked page.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Publishing (`is_public: true`) is self-service for the tenant agent on an unlocked page."
- **Not in the sources:** The quote says tenant-agent publishing is self-service but does not say only a tenant agent can self-publish.
- **Components:**
  - `tests/test_canvas_publish_self_service::TestAgentPublish.test_agent_can_publish_an_unlocked_page`, matched on name "unlock" in TestAgentPublish.test_agent_can_publish_an_unlocked_page; name "publish" in TestAgentPublish.test_agent_can_publish_an_unlocked_page; path "service" in tests/test_canvas_publish_self_service

### Rule 102

Form submissions must use JSON or URL-encoded form data; multipart submissions are rejected.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "**Public.** `application/json` or `application/x-www-form-urlencoded` (send `new URLSearchParams(new FormData(form))`; multipart → 415)."
- **Components:**
  - `routes/forms::validate_submission`, matched on name "submission" in validate_submission; path "form" in routes/forms; module "search" in module routes; +2 more

### Rule 103

A public form submission is rejected if its Origin—or, when absent, its Referer—is not the current host.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "403 | `origin_mismatch` — Origin (or, without one, Referer) is not this host"
- **Components:**
  - `routes/forms::submit_form`, matched on name "origin_mismatch" in the code of routes/forms.py

### Rule 104

Card numbers are refused by the form submission route.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "422 | `card_number_refused`"
- **Components:**
  - `routes/forms::validate_submission`, matched on name "submission" in validate_submission; path "form" in routes/forms; module "card" in module routes; +1 more

### Rule 105

Form submissions are subject to per-IP and per-form daily limits.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "429 | Per-IP per-minute / per-day, or the per-form daily ceiling"
- **Components:**
  - `tests/test_forms_capture::test_rate_limit_per_day_and_form_ceiling`, matched on name "ceil" in test_rate_limit_per_day_and_form_ceiling; name "day" in test_rate_limit_per_day_and_form_ceiling; name "limit" in test_rate_limit_per_day_and_form_ceiling; +1 more
  - `tests/test_forms_capture::test_rate_limit_per_ip_per_minute`, matched on name "minute" in test_rate_limit_per_ip_per_minute; name "limit" in test_rate_limit_per_ip_per_minute; path "form" in tests/test_forms_capture

### Rule 106

Personal data must not be collected by posting a JSON file to /api/upload; use the form-capture route instead.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "One common form-capture route (`routes/forms.py`) so a canvas page can collect a sign-up from an anonymous visitor without the data ever touching `/uploads/` (which is served without a login on most installs)."
  - `repository/docs/reference/api.md`: "Never collect personal data by POSTing a JSON file to `/api/upload`."
- **Components:** _no linked components_

### Rule 107

When login is required, only list, list_jingles, jingle_styles, status, and credits are public GET actions; other actions require a signed-in session or agent key.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "When login is required (Clerk configured), only the read actions `list`, `list_jingles`, `jingle_styles`, `status` and `credits` are public on GET."
  - `repository/docs/reference/api.md`: "Every other action spends Suno credits or changes state, and needs a signed-in session or the agent key (`X-Agent-Key`) on GET and POST alike."
- **Components:**
  - `routes/suno::handle_suno`, matched on name "list_jingles" in the code of routes/suno.py

### Rule 108

Queued greetings take priority over random greetings.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Queued greetings (set via `/api/greetings/add`) take priority."
- **Not in the sources:** The quotes do not specify that queued greetings take priority over random greetings.
- **Components:**
  - `routes/greetings::random_greeting`, matched on name "random" in random_greeting; route "greeting" in /api/greetings/random; endpoint "add" in route:/api/greetings/add; +1 more

### Rule 109

Keep at most the last 20 contextual greetings.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Keeps the last 20 contextual greetings."
- **Components:** _no linked components_

### Rule 110

Theme colors must use the hex `#rrggbb` format.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "**Request body:** `{ "primary": "#0088ff", "accent": "#00ffff" }` (hex `#rrggbb` format required)"
- **Components:**
  - `tests/test_theme::test_set_theme_invalid_color`, matched on name "color" in test_set_theme_invalid_color; name "theme" in test_set_theme_invalid_color; description "hex" in its description

### Rule 111

Workspace writes and archives are limited to writable areas; the documented writable top-level areas are Agent, Uploads, Canvas, Music, AI-Music, Transcripts, Voice-Clones, and Icons.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Write content to a file in a writable workspace area."
  - `repository/docs/reference/api.md`: "Archive a file in a writable workspace area (renames to `.deleted`)."
  - `repository/docs/reference/api.md`: "Check if a workspace path is in a writable area."
  - `repository/docs/reference/api.md`: "Returns the list of writable top-level areas: `Agent`, `Uploads`, `Canvas`, `Music`, `AI-Music`, `Transcripts`, `Voice-Clones`, `Icons`."
- **Components:** _no linked components_

### Rule 112

Workspace text-file reads are limited to 500 KB.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Read a text file's content (max 500 KB)."
- **Components:** _no linked components_

### Rule 113

ChatGPT export uploads must be ZIP files and are limited to 500 MB.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Upload and parse a ChatGPT export ZIP file."
  - `repository/docs/reference/api.md`: "**Request:** Multipart form with a `file` field (ZIP only, max 500 MB)."
- **Components:** _no linked components_

### Rule 114

Gateway RPC proxying is restricted to the documented allowlist of methods.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Proxy an RPC call to the OpenClaw Gateway."
  - `repository/docs/reference/api.md`: "Restricted to an allowlist of methods: `sessions.list`, `sessions.history`, `sessions.abort`, `chat.abort`, `chat.send`, `ping`, `status`, `agent.status`."
- **Components:**
  - `routes/admin::gateway_rpc_proxy`, matched on name "rpc" in gateway_rpc_proxy; name "proxy" in gateway_rpc_proxy; name "gateway" in gateway_rpc_proxy; +8 more

### Rule 115

The allowed-user check distinguishes users who are not signed in from signed-in users who are not on the allowlist.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Check if the current Clerk session is on the allowed user list."
  - `repository/docs/reference/api.md`: "**Response (200):** `{ "allowed": true, "user_id": "user_abc" }` **Response (401):** `{ "allowed": false, "user_id": null, "reason": "not_signed_in" }` **Response (403):** `{ "allowed": false, "user_id": null, "reason": "not_on_allowlist" }`"
- **Components:**
  - `routes/admin::auth_check`, matched on name "not_signed_in" in the code of routes/admin.py

### Rule 116

Feedback report descriptions are required and limited to 2,000 characters; issue type is optional, defaults to `other`, and is limited to 50 characters.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "`type` | string | no | Issue type (max 50 chars, default: `other`)"
  - `repository/docs/reference/api.md`: "`description` | string | yes | Description (max 2000 chars)"
- **Components:**
  - `routes/report_issue::submit_issue`, matched on name "issue" in submit_issue; route "report" in /api/report-issue; module "feedback" in module routes; +3 more

### Rule 117

Song generation accepts a prompt, style, title, lyrics, instrumental setting, and vocal gender; clients can poll job status, list generated songs, and check remaining API credits.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "`generate` | Submit a song generation job"
  - `repository/docs/reference/api.md`: "`status` | Poll job status (auto-downloads when ready)"
  - `repository/docs/reference/api.md`: "`list` | List all generated songs"
  - `repository/docs/reference/api.md`: "`credits` | Check remaining API credits"
  - `repository/docs/reference/api.md`: "**Generate request body:**"
  - `repository/docs/reference/api.md`: "`prompt` | string | Song description or lyrics"
  - `repository/docs/reference/api.md`: "`style` | string | Musical style"
  - `repository/docs/reference/api.md`: "`title` | string | Song title"
  - `repository/docs/reference/api.md`: "`lyrics` | string | Explicit lyrics (enables custom mode)"
  - `repository/docs/reference/api.md`: "`instrumental` | bool | Instrumental only (default: false)"
  - `repository/docs/reference/api.md`: "`vocal_gender` | string | `m` or `f`"
- **Components:**
  - `routes/suno::_action_generate`, matched on name "vocal_gender" in the code of routes/suno.py
  - `default-pages/audio-clip-creator.html::DefaultPagesAudioClipCreatorPage`, matched on named by the model while reading the business documents

### Rule 118

Image generation accepts a text prompt and may include reference images, a model, quality, and aspect ratio.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Generate an image from a text prompt, optionally with reference images."
  - `repository/docs/reference/api.md`: "`prompt` | string | yes | Image description"
  - `repository/docs/reference/api.md`: "`images` | array | no | Reference images `[{mime_type, data (base64)}]`"
  - `repository/docs/reference/api.md`: "`model` | string | no | Model name (default: `nano-banana-pro-preview`). Prefix `hf:` for HuggingFace models."
  - `repository/docs/reference/api.md`: "`quality` | string | no | `standard`, `high`, or `ultra`"
  - `repository/docs/reference/api.md`: "`aspect` | string | no | `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2`, `2:3`"
- **Components:**
  - `routes/image_gen::_generate_imagen`, matched on name "imag" in _generate_imagen; name "generate" in _generate_imagen; description "aspect" in its description; +11 more
  - `default-pages/ai-image-creator.html::DefaultPagesAiImageCreatorPage`, matched on named by the model while reading the business documents

### Rule 119

An image-generation request carrying the tenant agent's X-Agent-Key is refused with 403 on the documented image-generation endpoints; images are made on the Mac lane.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Calls carrying `X-Agent-Key` (the tenant agent) to `/api/image-gen`, `/api/image-gen/enhance` and `/api/fal/image` get `403 agent_image_gen_refused`; images are made on the Mac lane."
- **Components:**
  - `services/agent_image_gate::agent_image_refusal`, matched on name "agent_image_gen_refused" in the code of services/agent_image_gate.py
  - `default-pages/ai-image-creator.html::DefaultPagesAiImageCreatorPage`, matched on named by the model while reading the business documents

### Rule 120

Generated images are saved to the server immediately.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Every generated image is saved to the server immediately."
- **Components:**
  - `routes/image_gen::_generate_imagen`, matched on name "imag" in _generate_imagen; endpoint "saved" in route:/api/image-gen/saved; path "image" in routes/image_gen; +4 more
  - `default-pages/ai-image-creator.html::DefaultPagesAiImageCreatorPage`, matched on named by the model while reading the business documents

### Rule 121

A rough idea can be enhanced into a detailed image-generation prompt using Gemini.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Enhance a rough idea into a detailed image generation prompt using Gemini."
  - `repository/docs/reference/api.md`: "**Request body:** `{ "idea": "spray foam mascot", "quality": "high", "style": "vintage" }`"
  - `repository/docs/reference/api.md`: "**Response:** `{ "prompt": "Detailed enhanced prompt text..." }`"
- **Components:**
  - `routes/image_gen::_enhance_prompt`, matched on name "enhance" in _enhance_prompt; name "prompt" in _enhance_prompt; description "idea" in its description; +10 more
  - `default-pages/ai-image-creator.html::DefaultPagesAiImageCreatorPage`, matched on named by the model while reading the business documents

### Rule 122

Custom icons can be generated via Gemini, and their background is automatically removed.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Static icon library (Lucide SVGs) and AI-generated icon creation via Gemini."
  - `repository/docs/reference/api.md`: "Generate a custom icon via Gemini image generation."
  - `repository/docs/reference/api.md`: "Background is automatically removed."
  - `repository/docs/reference/api.md`: "`prompt` | string | yes | Description of the icon"
- **Components:**
  - `routes/icons::generate_icon_image`, matched on name "icon" in generate_icon_image; name "image" in generate_icon_image; name "generate" in generate_icon_image; +17 more
  - `default-pages/icon-library.html::DefaultPagesIconLibraryPage`, matched on named by the model while reading the business documents

### Rule 123

Camera frames can be analyzed with a vision LLM; a person can also be identified from a frame using local DeepFace without API calls.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Camera analysis and facial recognition."
  - `repository/docs/reference/api.md`: "Analyze a camera frame with a vision LLM (Groq Llama 4 Scout)."
  - `repository/docs/reference/api.md`: "`image` | string | yes | Base64 image or data URI"
  - `repository/docs/reference/api.md`: "`prompt` | string | no | Analysis prompt (default: "Describe what you see")"
  - `repository/docs/reference/api.md`: "`model` | string | no | Model override"
  - `repository/docs/reference/api.md`: "Identify a person from a camera frame using DeepFace (local, no API calls)."
  - `repository/docs/reference/api.md`: "**Request body:** `{ "image": "base64-or-data-uri" }` (uses latest frame if omitted)"
  - `repository/docs/reference/api.md`: "**Response:** `{ "name": "Mike", "confidence": 87.5 }`"
- **Components:**
  - `routes/vision::vision_analyze`, matched on name "analyze" in vision_analyze; name "vision" in vision_analyze; endpoint "identify" in route:/api/identify; +17 more
  - `routes/vision::identify_face`, matched on name "identify" in identify_face; name "face" in identify_face; endpoint "frame" in route:/api/frame; +16 more
  - `default-pages/camera-capture.html::DefaultPagesCameraCapturePage`, matched on named by the model while reading the business documents

### Rule 124

Archiving a generated song renames its file to `.deleted`; it does not truly remove the file.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Archive a generated song file (renames to `.deleted`, never truly removes)."
- **Components:** _no linked components_

### Rule 125

The default agent profile cannot be deleted.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "The `default` profile is protected and cannot be deleted."
- **Components:** _no linked components_

### Rule 126

Activating a profile persists across service restarts.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Activate a profile by ID."
  - `repository/docs/reference/api.md`: "Persists across service restarts."
  - `repository/docs/reference/api.md`: "**Request body:** `{ "profile_id": "default" }`"
- **Components:** _no linked components_

### Rule 127

Profile updates change only supplied fields; nested objects are merged one level deep.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Partial update of an existing profile."
  - `repository/docs/reference/api.md`: "Only supplied fields are changed."
  - `repository/docs/reference/api.md`: "Sub-objects (`llm`, `voice`, etc.) are merged one level deep."
- **Components:**
  - `tests/test_profile_manager::TestProfileManagerCRUD.test_partial_update_merges_sub_dict`, matched on name "merg" in TestProfileManagerCRUD.test_partial_update_merges_sub_dict; name "partial" in TestProfileManagerCRUD.test_partial_update_merges_sub_dict; name "update" in TestProfileManagerCRUD.test_partial_update_merges_sub_dict

### Rule 128

Installed plugins can be listed and installed from the catalog; installing an already-installed plugin returns 409.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "List all installed plugins with status."
  - `repository/docs/reference/api.md`: "List catalog plugins that are not yet installed."
  - `repository/docs/reference/api.md`: "Install a plugin from the catalog."
  - `repository/docs/reference/api.md`: "Returns 201 on success, 404 if not found, 409 if already installed."
- **Components:** _no linked components_

### Rule 129

Canvas pages can request lightweight text completion using Groq; this is text completion, not voice conversation.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "Lightweight text completion for canvas pages using Groq."
  - `repository/docs/reference/api.md`: "Simple text completion (not voice conversation)."
  - `repository/docs/reference/api.md`: "Uses Groq `llama-3.3-70b-versatile`."
  - `repository/docs/reference/api.md`: "**Request body:** `{ "message": "Rewrite this text: ..." }`"
  - `repository/docs/reference/api.md`: "**Response:** `{ "response": "Rewritten text..." }`"
- **Components:** _no linked components_

### Rule 130

File uploads accept a multipart form with a `file` field, are saved with UUID filenames, and support text extraction from PDF, DOCX, XLSX, and PPTX files.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/reference/api.md`: "File upload and serving."
  - `repository/docs/reference/api.md`: "Accepts multipart form with a `file` field."
  - `repository/docs/reference/api.md`: "Files are saved with UUID filenames."
  - `repository/docs/reference/api.md`: "Supports text extraction from PDF, DOCX, XLSX, and PPTX files."
- **Components:**
  - `routes/static_files::_extract_docx`, matched on name "docx" in _extract_docx; module "saved" in module routes; endpoint "upload" in route:/api/upload; +5 more
  - `routes/static_files::_extract_pptx`, matched on name "pptx" in _extract_pptx; module "saved" in module routes; endpoint "upload" in route:/api/upload; +5 more
  - `routes/static_files::_extract_xlsx`, matched on name "xlsx" in _extract_xlsx; module "saved" in module routes; endpoint "upload" in route:/api/upload; +5 more

### Rule 131

Making a canvas page public or private again is allowed only on an explicit request and is subject to cooldowns and admin locks.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/SKILLS.md`: "`canvas-page-visibility` | Making a page public or private again through the canvas manifest API, and the rules around it (only on an explicit request, cooldown, admin locks)."
- **Components:** _no linked components_

### Rule 132

When installing bundled skills, keep user-edited files and warn; with --force, replace them and save a copy of the original.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/SKILLS.md`: "New files are added; files unchanged since the last install are updated; files you edited are **kept** with a warning (`--force` replaces them and saves your copy as `<file>.local-<timestamp>`)."
- **Components:**
  - `tests/test_bundled_skills::test_installer_updates_but_never_clobbers_or_deletes`, matched on name "install" in test_installer_updates_but_never_clobbers_or_deletes; name "updat" in test_installer_updates_but_never_clobbers_or_deletes; path "bundl" in tests/test_bundled_skills; +1 more
  - `tests/test_bundled_skills::test_installer_updates_unedited_files`, matched on name "install" in test_installer_updates_unedited_files; name "updat" in test_installer_updates_unedited_files; path "bundl" in tests/test_bundled_skills; +1 more

### Rule 133

Do not delete skills that are no longer in the bundle; they remain installed until removed separately.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/SKILLS.md`: "Nothing is ever deleted: a skill dropped from the bundle stays in place until you remove it."
- **Components:**
  - `tests/test_bundled_skills::test_installer_updates_but_never_clobbers_or_deletes`, matched on name "delet" in test_installer_updates_but_never_clobbers_or_deletes; name "install" in test_installer_updates_but_never_clobbers_or_deletes; path "skill" in tests/test_bundled_skills

### Rule 134

To override a bundled skill, copy it into the workspace skills folder under the same name and edit the copy there; workspace skills take precedence, and bundle updates do not change that copy.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/SKILLS.md`: "Copy the bundled skill into your **workspace** skills folder under the same name and edit it there."
  - `repository/docs/SKILLS.md`: "Workspace skills outrank managed ones, so your copy wins and updates to the bundled copy never touch it."
- **Components:** _no linked components_

### Rule 135

Control which skills an agent sees through OpenClaw’s agent allowlists.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/SKILLS.md`: "Skill visibility is separate from location."
  - `repository/docs/SKILLS.md`: "Use OpenClaw's agent allowlists (`agents.defaults.skills` or `agents.list[].skills`) to control which skills an agent sees."
- **Components:** _no linked components_

### Rule 136

A gateway plugin must declare a unique `id` and set `provides` to `gateway`. `gateway_class` is optional and defaults to `Gateway`; if any declared `requires_env` variables are missing, the plugin is skipped.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/plugins/README.md`: "`id` | yes | Unique slug used as the routing key"
  - `repository/plugins/README.md`: "`provides` | yes | Must be `"gateway"` for gateway plugins"
  - `repository/plugins/README.md`: "`gateway_class` | no | Class name in gateway.py (default: `"Gateway"`)"
  - `repository/plugins/README.md`: "`requires_env` | no | Env vars that must be set; plugin skipped if any are missing"
- **Components:**
  - `services/gateway_manager::GatewayManager._load_plugins`, matched on name "gateway_class" in the code of services/gateway_manager.py

### Rule 137

Gateway plugins are discovered by scanning `plugins/*/plugin.json` when the server starts.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/plugins/README.md`: "Restart the server — it scans `plugins/*/plugin.json` on startup."
- **Components:** _no linked components_

### Rule 138

A gateway's `stream_to_queue()` must put its events on the queue in order. It may send an optional `handshake` before the first delta and optional `action` events on tool calls; it must send one or more `delta` events during streaming, then a required `text_done` at the end. On failure, it sends `error` instead of `text_done`.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/plugins/README.md`: "`stream_to_queue()` must put these events onto the queue in order:"
  - `repository/plugins/README.md`: "`handshake` | optional, before first delta | `ms: int` (connection latency)"
  - `repository/plugins/README.md`: "`delta` | one or more, during streaming | `text: str`"
  - `repository/plugins/README.md`: "`action` | optional, on tool calls | `action: dict`"
  - `repository/plugins/README.md`: "`text_done` | **required**, once at the end | `response: str\|None`, `actions: list`"
  - `repository/plugins/README.md`: "`error` | instead of text_done on failure | `error: str`"
- **Components:**
  - `services/gateways/openclaw::GatewayConnection.stream_to_queue`, matched on name "connection" in GatewayConnection.stream_to_queue; name "queue" in GatewayConnection.stream_to_queue; name "stream" in GatewayConnection.stream_to_queue; +17 more

### Rule 139

A gateway may mark an intentionally empty turn as `deferred`; OpenVoiceUI then ends the turn silently, without empty-response recovery or TTS, and re-enables the browser mic. Do not use `deferred` to report failure; it is ignored when the response is non-empty or an error is set.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/plugins/README.md`: "**`deferred` (optional, on `text_done`).** Send `{'type': 'text_done', 'response': '', 'deferred': True, 'actions': [...]}` when your gateway ends the turn **on purpose** with nothing to say yet — the agent still has the words and will deliver them later through its own proactive push channel."
  - `repository/plugins/README.md`: "OpenVoiceUI then ends the turn silently: no empty-response retry, no fallback LLM call, no substituted filler line, no TTS, and no empty assistant turn saved; the browser gets `{'type': 'no_audio', 'deferred': True}` and re-enables the mic."
  - `repository/plugins/README.md`: "Do **not** use it to report a failure — an empty `text_done` *without* `deferred` still runs the empty-response recovery path, which is what a failure should get."
  - `repository/plugins/README.md`: "`deferred` is ignored when `response` is non-empty or `error` is set."
- **Components:**
  - `tests/test_deferred_text_done::TestDeferredStreaming.test_deferred_turn_ends_silently`, matched on name "silently" in TestDeferredStreaming.test_deferred_turn_ends_silently; name "deferr" in TestDeferredStreaming.test_deferred_turn_ends_silently; name "end" in TestDeferredStreaming.test_deferred_turn_ends_silently; +2 more

### Rule 140

A gateway can be selected by setting `gateway_id` in a profile's `adapter_config` or in the API request body. One gateway can call another using `gateway_manager.ask()`.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/plugins/README.md`: "To use your gateway, add `gateway_id` to a profile's `adapter_config`:"
  - `repository/plugins/README.md`: "Or pass `gateway_id` directly in the API request body:"
  - `repository/plugins/README.md`: "One gateway can call another using `gateway_manager.ask()`:"
- **Components:**
  - `services/gateway_manager::GatewayManager.ask`, matched on name "ask" in GatewayManager.ask; name "manag" in GatewayManager.ask; name "gateway" in GatewayManager.ask; +14 more

### Rule 141

With authentication enabled, canvas pages are private by default; the admin dashboard provides public/private and lock controls.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "Each canvas page has public/private and lock controls in the admin dashboard; with authentication enabled, pages are private by default."
- **Components:** _no linked components_

### Rule 142

Docker must be installed and running for install paths other than the native Linux server install.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "All install paths need [Docker](https://docs.docker.com/get-docker/) installed and running, except the native Linux server install."
- **Components:** _no linked components_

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
