#!/usr/bin/env bash
# Noir shell showcase
set -euo pipefail

THEME_NAME="${1:-noir}"
BUILD_DIR="./dist"
TARGETS=("src" "themes" "assets")

log() {
  printf '[%s] %s\n' "$(date +%H:%M:%S)" "$*"
}

if [[ ! -d "$BUILD_DIR" ]]; then
  mkdir -p "$BUILD_DIR"
fi

for target in "${TARGETS[@]}"; do
  case "$target" in
    src) log "checking ${target}..." ;;
    themes|assets) log "copying ${target}" ;;
    *) echo "skip: ${target}" >&2 ;;
  esac
done

count=$(find "$BUILD_DIR" -type f -name "*.json" | wc -l)
log "Found ${count} JSON files for ${THEME_NAME}"
echo "Done in $((SECONDS))s" | tee -a "${BUILD_DIR}/deploy.log"
