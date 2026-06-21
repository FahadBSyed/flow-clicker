#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TSC_SHIM="$(command -v tsc || true)"

if command -v wslpath >/dev/null 2>&1 && [ -n "$TSC_SHIM" ]; then
  TSC_BASEDIR="$(cd "$(dirname "$TSC_SHIM")" && pwd)"
  NODE_EXE="$TSC_BASEDIR/node.exe"
  TSC_JS="$TSC_BASEDIR/node_modules/typescript/bin/tsc"

  if [ -x "$NODE_EXE" ] && [ -f "$TSC_JS" ]; then
    exec "$NODE_EXE" "$(wslpath -w "$TSC_JS")" -p "$(wslpath -w "$ROOT_DIR/tsconfig.json")" "$@"
  fi
fi

exec tsc -p "$ROOT_DIR/tsconfig.json" "$@"
