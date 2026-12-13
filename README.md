# LingkunganChatgpt — Offline 3D Runtime

Build a Linux x86_64 runtime for Oddly Curious: Three.js + React Three Fiber + Remotion, using the pinned Remotion Chrome Headless Shell with SwANGLE. No VTK.

## GitHub Actions
Open **Actions → Build offline 3D runtime → Run workflow**. A push to the workflow or runtime source also starts a build.

The job installs pinned core packages, generates a lockfile, downloads the official browser, renders a 2-second 3D smoke test, packages the runtime as a tar.gz (preserving symlinks and permissions), and tests the extracted runtime in a separate directory with external networking disabled if the runner supports network namespaces.

Download the `runtime-linux-x64` artifact ZIP, then send it to ChatGPT. The inner archive contains the runtime. The separate `render-smoke-test` artifact contains the MP4, stills and diagnostic reports. No private project files or secrets are included.

## Offline Linux x86_64
Requires a compatible Linux glibc system, Node.js 22 (tested target: 22.16.0), and Chrome's system shared libraries. FFmpeg/ffprobe are used for independent validation when available. Browser and node_modules are included; no npm install is needed.

```bash
tar -xzf runtime-linux-x64.tar.gz
cd runtime-linux-x64
bash scripts/smoke.sh
```

If system libraries are missing, inspect `browser-ldd.txt` and install the appropriate OS packages through the host's supported mechanism. A successful CI run does not establish that the target sandbox allows Chromium/WebGL. Run the same smoke test there before production.

The sample is a technical rendering check, not a finished Oddly Curious short. Runtime builds are for personal project use; follow included dependency licenses and Remotion's applicable license terms.
