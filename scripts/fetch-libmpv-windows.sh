#!/usr/bin/env bash
# Downloads a pinned libmpv (Windows x64, LGPL build) into src-tauri/lib/windows, to bundle it into the app.
# Runs in Git Bash; requirement: 7z. The build comes from https://github.com/zhongfly/mpv-winbuild, which only keeps
# about a month of releases: to update, change the three values below (GitHub shows each file's sha256).
set -euo pipefail
cd "$(dirname "$0")/.."
TAG=2026-12-20-ec87451370
FILE=mpv-dev-lgpl-x86_64-20261220-git-ec87451370.7z
SHA256=6b21e1873a82c0957cb10b94226cf5854122330ade171d3bffc82da6ec5688f8
OUT=src-tauri/lib/windows
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
curl -fsSL --retry 3 -o "$TMP/$FILE" "https://github.com/zhongfly/mpv-winbuild/releases/download/$TAG/$FILE"
echo "$SHA256 *$TMP/$FILE" | sha256sum -c - >/dev/null || { echo "Unexpected checksum for $FILE" >&2; exit 1; }
rm -rf "$OUT" && mkdir -p "$OUT"
7z e -y -o"$OUT" "$TMP/$FILE" libmpv-2.dll >/dev/null
[ -f "$OUT/libmpv-2.dll" ] || { echo "libmpv-2.dll not found in $FILE" >&2; 7z l "$TMP/$FILE" >&2; exit 1; }
echo "libmpv ready: $(du -h "$OUT/libmpv-2.dll" | cut -f1)"
