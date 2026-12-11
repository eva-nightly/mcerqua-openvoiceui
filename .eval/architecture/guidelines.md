# Guidelines

Conventions backed by **≥2** real, verbatim code examples. Anything with fewer is omitted below.

## For Node.js setup and lifecycle utilities, prefer built-in modules for process execution and related system tasks rather than adding a dependency for those basic operations.

- `auto-approve-devices.js`:

  ```
  const { execSync } = require("child_process");
  ```

- `check-docker.js`:

  ```
  const { execSync } = require("child_process");
  ```

- `diagnose.js`:

  ```
  const { execSync } = require("child_process");
  ```

- `inject-device-identity.js`:

  ```
  const { execSync } = require("child_process");
  ```

## Use Node's built-in filesystem module for filesystem work in installation and configuration utilities.

- `diagnose.js`:

  ```
  const fs = require("fs");
  ```

- `inject-device-identity.js`:

  ```
  const fs = require("fs");
  ```

- `install-skills.js`:

  ```
  const fs = require("fs");
  ```

- `setup-config.js`:

  ```
  const fs = require("fs");
  ```

- `cli/index.js`:

  ```
  const fs = require("fs");
  ```

## In browser UI code that requests JSON data, use fetch for the request and parse the response as JSON.

- `index.html`:

  ```
  const r = await fetch('/api/plugins/assets');
  ```

- `index.html`:

  ```
  const d = await r.json();
  ```

## In standalone canvas pages with repeated element lookups, use a small shared DOM lookup helper to keep access consistent.

- `default-pages/audio-clip-creator.html`:

  ```
  const $ = id => document.getElementById(id);
  ```

- `default-pages/bulk-image-uploader.html`:

  ```
  const $=id=>document.getElementById(id);
  ```

- `default-pages/chatgpt-import.html`:

  ```
  const $ = id => document.getElementById(id);
  ```

## Keep related mutable UI state grouped in a clearly named state object.

- `default-faces/template.html`:

  ```
  const state = {
  ```

- `default-pages/camera-capture.html`:

  ```
  const CAM = { stream: null, track: null, facing: 'environment', flash: false, gridOn: false, timerSec: 0, recording: false, holdTimer: null };
  ```
