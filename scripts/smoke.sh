#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export DISPLAY=""
export REMOTION_BROWSER_EXECUTABLE="$PWD/browser/chrome-headless-shell"
mkdir -p out
test -x "$REMOTION_BROWSER_EXECUTABLE"
node -e "for(const p of ['three','react','@react-three/fiber','remotion','@remotion/three']) console.log(p,require.resolve(p))"
./node_modules/.bin/remotion render src/index.tsx Smoke3D out/smoke.mp4 --gl=swangle --browser-executable="$REMOTION_BROWSER_EXECUTABLE" --concurrency=2 --codec=h264
if command -v ffprobe >/dev/null; then
 ffprobe -v error -show_streams -show_format -of json out/smoke.mp4 > out/ffprobe.json
 ffmpeg -v error -i out/smoke.mp4 -f null -
 ffmpeg -v error -y -ss 0.8 -i out/smoke.mp4 -frames:v 1 out/preview.png
fi
